'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const defaults = () => ({ scene: '1', brightness: 1, blur: 0, confidence: .25 });
const scenes = { '1': 'Rue résidentielle', '2': 'Rue de nuit', '3': 'Circulation au crépuscule' };
const presets = {
  original: { brightness: 1, blur: 0, confidence: .25 },
  sombre: { brightness: .35, blur: 0, confidence: .25 },
  flou: { brightness: 1, blur: 10, confidence: .25 }
};
const steps = [
  { name: 'Identifier les trois sorties', description: 'Partir de l’originale. Masquer et afficher chaque couche pour expliquer son rôle.', preset: 'original' },
  { name: 'Observer l’effet du flou', description: 'Comparer les petits objets et la région des arbres. Quelles prédictions changent ?', preset: 'flou' },
  { name: 'Comprendre le seuil du détecteur', description: 'Passer à 0,70. Certaines boîtes disparaissent, les masques restent identiques.', preset: 'flou', confidence: .7 },
  { name: 'Interroger une image assombrie', description: 'Revenir à 0,25. Observer ce qui reste détecté, sans généraliser à toutes les scènes de nuit.', preset: 'sombre' },
  { name: 'Distinguer sensibilité et précision', description: 'Un changement de prédiction ne prouve pas une erreur. Il manque des annotations pour mesurer la précision.', preset: 'original' }
];
const state = {
  live: false, busy: true, current: null, currentMode: null, draft: defaults(), attempt: 0,
  history: [], selected: null, view: 'split', guide: 0, presenting: false,
  zoom: 1, cx: .5, cy: .5, wipe: .5,
  renderVersion: 0, requestVersion: 0, drag: null, suppressClickUntil: 0,
  timer: { running: false, elapsed: 0, started: 0 }
};
const bitmapCache = new Map();
let renderFrame = 0;
let toastTimeout;

const decimal = (n, digits = 2) => Number(n).toFixed(digits).replace('.', ',');
const number = n => String(n).padStart(2, '0');
const keyOf = p => JSON.stringify([p.scene, p.brightness, p.blur, p.confidence]);
function appliedParams(data = state.current) {
  return data ? { scene: data.variant.scene, brightness: data.variant.brightness, blur: data.variant.blur, confidence: data.confidence } : null;
}
function isDirty() {
  return !state.current || keyOf(state.draft) !== keyOf(appliedParams());
}
function toast(message) {
  clearTimeout(toastTimeout);
  $('#toast').textContent = message;
  $('#toast').hidden = false;
  toastTimeout = setTimeout(() => $('#toast').hidden = true, 3500);
}
function setStatus(message, error = false) {
  $('#status').textContent = message;
  $('.result-status').dataset.state = error ? 'error' : 'ready';
}
function updateConnection(error = false) {
  $('#connection').dataset.mode = error ? 'saved' : state.live ? 'live' : 'saved';
  $('#mode').textContent = error ? 'Calcul indisponible' : state.live ? 'Modèle local connecté' : 'Essais enregistrés';
  $('#offline-banner').hidden = state.live;
}
function setBusy(busy, message = 'Calcul de la comparaison…') {
  state.busy = busy;
  $('#workbench').setAttribute('aria-busy', String(busy));
  $('#loading-overlay').hidden = !busy;
  $('#loading-label').textContent = message;
  $('#run').classList.toggle('is-busy', busy);
  $('#run-label').textContent = busy ? 'Calcul en cours…' : 'Appliquer les réglages';
  $('#run').disabled = busy || !state.live;
  ['brightness', 'blur', 'confidence'].forEach(id => $('#' + id).disabled = busy || !state.live);
  $('#reset').disabled = busy;
  $$('[data-preset]').forEach(button => button.disabled = busy);
  $$('[data-scene]').forEach(button => {
    button.disabled = busy || (!state.live && button.dataset.scene !== '1');
    button.title = !state.live && button.dataset.scene !== '1' ? 'Le serveur local est nécessaire pour cette scène.' : scenes[button.dataset.scene];
  });
  $$('[data-step]').forEach(button => button.disabled = busy);
  $('#step-prev').disabled = busy || state.guide === 0;
  $('#step-next').disabled = busy || state.guide === steps.length - 1;
  $('#export').disabled = busy || !state.current;
  $('#retry').disabled = busy;
  syncDraftIndicator();
}
function syncDraftIndicator() {
  const dirty = isDirty();
  $('#draft-status').textContent = state.busy ? 'Mise à jour…' : dirty ? 'Réglages non appliqués' : 'Réglages appliqués';
  $('#draft-status').classList.toggle('is-dirty', dirty && !state.busy);
  $('#stale-indicator').hidden = !state.current || !dirty || state.busy;
}
function rangeFill(input) {
  const progress = (Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min)) * 100;
  input.style.setProperty('--fill', progress + '%');
}
function syncControls() {
  $('#brightness').value = Math.round(state.draft.brightness * 100);
  $('#blur').value = state.draft.blur;
  $('#confidence').value = Math.round(state.draft.confidence * 100);
  $('#brightness-value').textContent = Math.round(state.draft.brightness * 100) + ' %';
  $('#blur-value').textContent = state.draft.blur ? `${2 * state.draft.blur + 1} × ${2 * state.draft.blur + 1}` : 'Désactivé';
  $('#confidence-value').textContent = decimal(state.draft.confidence);
  $$('input[type=range]').forEach(rangeFill);
  $('#scene-name').replaceChildren(document.createTextNode(scenes[state.draft.scene]));
  const detail = document.createElement('span');
  detail.textContent = `Scène ${number(state.draft.scene)} / 03`;
  $('#scene-name').append(detail);
  $$('[data-scene]').forEach(button => {
    const active = button.dataset.scene === state.draft.scene;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  $$('[data-preset]').forEach(button => {
    const p = presets[button.dataset.preset];
    button.classList.toggle('is-active', p.brightness === state.draft.brightness && p.blur === state.draft.blur);
  });
  syncDraftIndicator();
}
function loadBitmap(source) {
  if (!bitmapCache.has(source)) {
    const promise = new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => { bitmapCache.delete(source); reject(new Error('Une image du résultat est illisible.')); };
      image.src = source;
    });
    bitmapCache.set(source, promise);
    while (bitmapCache.size > 30) bitmapCache.delete(bitmapCache.keys().next().value);
  }
  return bitmapCache.get(source);
}
async function prepareImages(data) {
  const imagesFor = async item => ({
    input: await loadBitmap(item.input),
    road: await loadBitmap(item.layers.road),
    lane: await loadBitmap(item.layers.lane)
  });
  const [baseline, variant] = await Promise.all([imagesFor(data.baseline), imagesFor(data.variant)]);
  return { baseline, variant };
}
function clampView() {
  const half = .5 / state.zoom;
  state.cx = Math.max(half, Math.min(1 - half, state.cx));
  state.cy = Math.max(half, Math.min(1 - half, state.cy));
}
function paintWorld(ctx, item, images, side, layers, view) {
  const sx = (view.cx - .5 / view.zoom) * item.width;
  const sy = (view.cy - .5 / view.zoom) * item.height;
  ctx.setTransform(view.zoom, 0, 0, view.zoom, -sx * view.zoom, -sy * view.zoom);
  ctx.drawImage(images.input, 0, 0);
  if (layers.road) ctx.drawImage(images.road, 0, 0);
  if (layers.lane) ctx.drawImage(images.lane, 0, 0);
  if (!layers.objects) return;
  const scale = item.width / 1280;
  ctx.font = `500 ${17 * scale}px ui-monospace, monospace`;
  item.boxes.forEach((box, index) => {
    const selected = state.selected?.side === side && state.selected?.index === index;
    const [x1, y1, x2, y2] = box.xyxy;
    ctx.strokeStyle = selected ? '#7fa5ff' : '#f3f1b7';
    ctx.lineWidth = (selected ? 3 : 1.7) * scale;
    ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
    const label = Math.round(box.score * 100) + ' %';
    const labelWidth = ctx.measureText(label).width + 10 * scale;
    const labelY = Math.max(22 * scale, y1);
    ctx.fillStyle = selected ? '#375dcc' : '#132433e6';
    ctx.fillRect(x1, labelY - 22 * scale, labelWidth, 22 * scale);
    ctx.fillStyle = selected ? '#fff' : '#f3f1b7';
    ctx.fillText(label, x1 + 5 * scale, labelY - 6 * scale);
  });
}
function canvasContext(canvas, width, height) {
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.resetTransform();
  ctx.clearRect(0, 0, width, height);
  return ctx;
}
async function render() {
  if (!state.current) return;
  const version = ++state.renderVersion;
  const data = state.current;
  const bitmaps = await prepareImages(data);
  if (version !== state.renderVersion || data !== state.current) return;
  clampView();
  const view = { zoom: state.zoom, cx: state.cx, cy: state.cy };
  const layers = { objects: $('#objects').checked, road: $('#road').checked, lane: $('#lane').checked };
  for (const side of ['baseline', 'variant']) {
    const item = data[side];
    const ctx = canvasContext($('#' + side), item.width, item.height);
    paintWorld(ctx, item, bitmaps[side], side, layers, view);
  }
  const width = data.variant.width, height = data.variant.height;
  const ctx = canvasContext($('#wipe'), width, height);
  for (const side of ['baseline', 'variant']) {
    ctx.resetTransform(); ctx.save(); ctx.beginPath();
    if (side === 'baseline') ctx.rect(0, 0, width * state.wipe, height);
    else ctx.rect(width * state.wipe, 0, width * (1 - state.wipe), height);
    ctx.clip();
    paintWorld(ctx, data[side], bitmaps[side], side, layers, view);
    ctx.restore();
  }
}
function scheduleRender() {
  if (renderFrame) return;
  renderFrame = requestAnimationFrame(() => {
    renderFrame = 0;
    render().catch(() => toast('L’affichage n’a pas pu être actualisé.'));
  });
}
function updateResults() {
  const data = state.current;
  for (const [prefix, item] of [['base', data.baseline], ['var', data.variant]]) {
    $('#' + prefix + '-count').textContent = item.count;
    $('#' + prefix + '-road').textContent = decimal(item.road_percent, 1) + ' %';
    $('#' + prefix + '-lane').textContent = decimal(item.lane_percent, 1) + ' %';
  }
  $('#changed').textContent = decimal(data.changed_pixels_percent, 2) + ' %';
  const delta = data.variant.count - data.baseline.count;
  $('#count-delta').textContent = (delta > 0 ? '+' : '') + delta;
  const p = data.variant;
  $('#baseline-label').textContent = `Scène ${number(p.scene)} · seuil ${decimal(data.confidence)}`;
  $('#variant-label').textContent = `${Math.round(p.brightness * 100)} % · ${p.blur ? 'flou ' + p.kernel + ' × ' + p.kernel : 'sans flou'} · seuil ${decimal(data.confidence)}`;
  $('#experiment-id').textContent = 'ESSAI ' + number(state.attempt);
  $('#timing-detail').textContent = `Dernier essai affiché : durée réseau observée ${Math.round(p.network_ms)} ms sur CPU, hors préparation et affichage. ${p.cached ? 'Cette sortie a été réutilisée en mémoire.' : 'Cette sortie provient d’une nouvelle inférence.'} Cette observation ponctuelle ne constitue pas un benchmark de débit.`;
}
async function fetchJSON(url, options = {}, timeout = 45000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    let data;
    try { data = await response.json(); } catch { throw new Error('Le serveur n’a pas renvoyé un résultat exploitable.'); }
    if (!response.ok) throw new Error(data.error || 'Le serveur ne peut pas traiter cet essai.');
    return data;
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('Le calcul a dépassé le délai prévu. Vous pouvez réessayer.');
    if (error instanceof TypeError) throw new Error('Le serveur local est inaccessible. Vérifiez qu’il est lancé.');
    throw error;
  } finally { clearTimeout(timer); }
}
async function run(savedPreset = 'original') {
  if (state.busy) return false;
  const requested = { ...state.draft };
  const request = ++state.requestVersion;
  setBusy(true, state.current ? 'Mise à jour de l’expérience…' : 'Préparation de la comparaison…');
  $('#retry').hidden = true;
  $('#use-saved').hidden = true;
  setStatus(state.live ? 'Le modèle calcule les sorties de cet essai…' : 'Ouverture de l’essai enregistré…');
  try {
    const data = state.live
      ? await fetchJSON('/api/infer', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(requested) })
      : window.PRECOMPUTED?.[savedPreset];
    if (!data) throw new Error('Les résultats enregistrés ne sont pas disponibles. Lancez le serveur local.');
    if (!Number.isFinite(data.changed_pixels_percent)) throw new Error('La mesure de comparaison est absente de ce résultat.');
    await prepareImages(data);
    if (request !== state.requestVersion) return false;
    state.current = data;
    state.currentMode = state.live ? 'serveur local' : 'résultat enregistré';
    state.draft = appliedParams(data);
    state.attempt++;
    state.selected = null;
    syncControls();
    await render();
    updateResults();
    remember(data);
    clearSelection(false);
    updateConnection();
    setStatus(state.live ? `Essai ${number(state.attempt)} actualisé · ${data.variant.cached ? 'sortie réutilisée en mémoire.' : 'nouvelle inférence locale.'}` : `Essai ${number(state.attempt)} affiché · résultat enregistré, sans calcul dans le navigateur.`);
    return true;
  } catch (error) {
    if (request !== state.requestVersion) return false;
    updateConnection(true);
    setStatus(error.message + (state.current ? ' Le dernier résultat reste affiché.' : ''), true);
    $('#retry').hidden = false;
    $('#use-saved').hidden = !state.live;
    return false;
  } finally { if (request === state.requestVersion) setBusy(false); }
}
function clearSelection(redraw = true) {
  state.selected = null;
  $('#inspect-title').textContent = 'Examiner une prédiction';
  $('#inspect').textContent = 'Cliquer sur une boîte pour lire son score. Après un zoom, faire glisser une image déplace les deux vues.';
  $('#inspect-score').hidden = true;
  $('#clear-selection').hidden = true;
  if (redraw) scheduleRender();
}
function inspectAt(event, side) {
  if (!state.current || state.busy || performance.now() < state.suppressClickUntil) return;
  if (!$('#objects').checked) { toast('Activer la couche véhicules pour examiner les boîtes.'); return; }
  const item = state.current[side], rect = event.currentTarget.getBoundingClientRect();
  const x = ((state.cx - .5 / state.zoom) + (event.clientX - rect.left) / rect.width / state.zoom) * item.width;
  const y = ((state.cy - .5 / state.zoom) + (event.clientY - rect.top) / rect.height / state.zoom) * item.height;
  const boxes = item.boxes.map((box, index) => ({ ...box, index })).filter(box => x >= box.xyxy[0] && x <= box.xyxy[2] && y >= box.xyxy[1] && y <= box.xyxy[3]);
  boxes.sort((a, b) => (a.xyxy[2] - a.xyxy[0]) * (a.xyxy[3] - a.xyxy[1]) - (b.xyxy[2] - b.xyxy[0]) * (b.xyxy[3] - b.xyxy[1]));
  if (!boxes.length) {
    clearSelection();
    $('#inspect-title').textContent = side === 'baseline' ? 'Référence · aucune boîte à ce point' : 'Expérience · aucune boîte à ce point';
    $('#inspect').textContent = 'Aucune boîte affichée au seuil de cet essai. Cela ne prouve pas l’absence d’objet.';
    return;
  }
  const box = boxes[0]; state.selected = { side, index: box.index };
  $('#inspect-title').textContent = `${side === 'baseline' ? 'Référence' : 'Expérience'} · véhicule sélectionné`;
  $('#inspect').textContent = 'Score du détecteur. Il ne garantit ni la justesse de la boîte, ni la sûreté du véhicule.';
  $('#inspect-score').textContent = decimal(box.score * 100, 1) + ' %';
  $('#inspect-score').hidden = false;
  $('#clear-selection').hidden = false;
  scheduleRender();
}
function resetView() {
  state.zoom = 1; state.cx = .5; state.cy = .5;
  $('#zoom').value = 1; $('#zoom-value').textContent = '×1,0';
  rangeFill($('#zoom')); scheduleRender();
}
function switchView(view) {
  state.view = view;
  $('#comparison').hidden = view !== 'split';
  $('#wipe-panel').hidden = view !== 'wipe';
  for (const name of ['split', 'wipe']) {
    $('#view-' + name).classList.toggle('is-active', name === view);
    $('#view-' + name).setAttribute('aria-pressed', String(name === view));
  }
  scheduleRender();
}
function remember(data) {
  const p = appliedParams(data);
  const existing = state.history.findIndex(entry => keyOf(entry.params) === keyOf(p));
  if (existing !== -1) state.history.splice(existing, 1);
  state.history.unshift({ params: p, count: data.variant.count, preview: data.variant.input });
  state.history.length = Math.min(6, state.history.length);
  const list = $('#history-list'); list.replaceChildren();
  state.history.forEach(entry => {
    const button = document.createElement('button'); button.className = 'history-entry';
    const image = document.createElement('img'); image.src = entry.preview; image.alt = '';
    const copy = document.createElement('span'), title = document.createElement('strong'), detail = document.createElement('small');
    title.textContent = `Scène ${number(entry.params.scene)} · ${entry.count} boîtes`;
    detail.textContent = `${Math.round(entry.params.brightness * 100)} % · flou ${entry.params.blur ? 2 * entry.params.blur + 1 : 0} · seuil ${decimal(entry.params.confidence)}`;
    copy.append(title, detail); button.append(image, copy);
    button.onclick = () => {
      if (state.busy) return;
      state.draft = { ...entry.params }; syncControls();
      run(entry.params.blur ? 'flou' : entry.params.brightness < 1 ? 'sombre' : 'original');
    };
    list.append(button);
  });
  $('#history').hidden = !state.history.length;
}
function updateGuide() {
  const step = steps[state.guide];
  $('#step-title').textContent = step.name;
  $('#step-description').textContent = !state.live && state.guide === 2
    ? 'Le seuil libre nécessite le serveur local. Dans ce mode, examiner les couches du résultat flou enregistré.'
    : step.description;
  $('#step-counter').textContent = `${number(state.guide + 1)} / ${number(steps.length)}`;
  $$('[data-step]').forEach(button => {
    if (Number(button.dataset.step) === state.guide) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  $('#step-prev').disabled = state.busy || state.guide === 0;
  $('#step-next').disabled = state.busy || state.guide === steps.length - 1;
}
async function showStep(index) {
  if (state.busy || index < 0 || index >= steps.length) return;
  const step = steps[index];
  state.draft = { scene: '1', ...presets[step.preset] };
  if (state.live && step.confidence) state.draft.confidence = step.confidence;
  syncControls(); resetView();
  const success = await run(step.preset);
  if (success) { state.guide = index; updateGuide(); }
}
function timerElapsed() {
  return state.timer.elapsed + (state.timer.running ? performance.now() - state.timer.started : 0);
}
function updateTimer() {
  const elapsed = Math.floor(timerElapsed() / 1000);
  $('#timer-value').textContent = number(Math.floor(elapsed / 60)) + ':' + number(elapsed % 60);
  $('#timer-state').textContent = state.timer.running ? 'Pause' : elapsed ? 'Reprendre' : 'Démarrer';
  $('#timer-value').style.color = elapsed >= 300 ? '#a76a31' : '';
}
function pauseTimer() {
  if (state.timer.running) { state.timer.elapsed = timerElapsed(); state.timer.running = false; updateTimer(); }
}
function togglePresentation(force) {
  state.presenting = force ?? !state.presenting;
  document.body.classList.toggle('is-presenting', state.presenting);
  $('#presentation-bar').hidden = !state.presenting;
  $('#present span').textContent = state.presenting ? 'Quitter la présentation' : 'Mode présentation';
  if (state.presenting) { window.scrollTo({ top: 0 }); showStep(0); }
  else {
    pauseTimer();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }
  scheduleRender();
}
function openProtocol() { $('#protocol-dialog').showModal(); }
function exportRecord() {
  if (!state.current) return;
  const data = state.current;
  const metrics = item => ({ count: item.count, boxes: item.boxes, road_percent: item.road_percent, lane_percent: item.lane_percent });
  const report = {
    date_consultation: new Date().toISOString(), essai: state.attempt,
    mode: state.currentMode,
    modele: data.checkpoint, ...appliedParams(), nms_iou: data.nms_iou,
    device: data.device, precision: data.precision,
    baseline: metrics(data.baseline), variant: metrics(data.variant),
    changed_pixels_percent: data.changed_pixels_percent,
    duree_reseau_observee_ms: data.variant.network_ms,
    sortie_reutilisee: data.variant.cached,
    affichage: { vue: state.view, zoom: state.zoom, couches: { vehicules: $('#objects').checked, route: $('#road').checked, lignes: $('#lane').checked } },
    limite: data.interpretation,
    sources: ['https://github.com/datvuthanh/HybridNets', 'https://arxiv.org/abs/2203.09035']
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }));
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'essai-hybridnets-' + number(state.attempt) + '.json'; anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`Relevé de l’essai ${number(state.attempt)} exporté.`);
}
async function connect() {
  if (location.protocol === 'file:') return false;
  try { const result = await fetchJSON('/api/health', {}, 4000); return result.ready === true; } catch { return false; }
}
async function init() {
  syncControls();
  state.live = await connect();
  updateConnection(); updateGuide(); setBusy(false);
  await run('original');
}

// Sliders change a draft. The labels above the images always describe applied values.
for (const id of ['brightness', 'blur', 'confidence']) {
  $('#' + id).addEventListener('input', () => {
    const value = Number($('#' + id).value);
    state.draft[id] = id === 'blur' ? value : value / 100;
    syncControls();
  });
}
$$('[data-scene]').forEach(button => button.onclick = () => {
  if (state.busy) return;
  state.draft.scene = button.dataset.scene; resetView(); syncControls(); run();
});
$$('[data-preset]').forEach(button => button.onclick = () => {
  if (state.busy) return;
  state.draft = { ...state.draft, ...presets[button.dataset.preset] };
  if (!state.live) state.draft.scene = '1';
  syncControls(); run(button.dataset.preset);
});
$('#run').onclick = () => run();
$('#reset').onclick = () => {
  if (state.busy) return;
  state.draft = defaults(); state.guide = 0;
  ['objects', 'road', 'lane'].forEach(id => $('#' + id).checked = true);
  resetView(); syncControls(); updateGuide(); run('original');
};
for (const id of ['objects', 'road', 'lane']) $('#' + id).onchange = () => {
  if (id === 'objects' && !$('#objects').checked) clearSelection(false);
  scheduleRender();
};
$('#zoom').oninput = () => {
  state.zoom = Number($('#zoom').value);
  $('#zoom-value').textContent = '×' + decimal(state.zoom, state.zoom % 1 ? 2 : 1);
  rangeFill($('#zoom')); scheduleRender();
};
$('#view-reset').onclick = resetView;
$('#view-split').onclick = () => switchView('split');
$('#view-wipe').onclick = () => switchView('wipe');
$('#wipe-position').oninput = () => {
  state.wipe = Number($('#wipe-position').value) / 100;
  $('#wipe-line').style.left = state.wipe * 100 + '%';
  scheduleRender();
};
for (const side of ['baseline', 'variant']) {
  const canvas = $('#' + side);
  canvas.onclick = event => inspectAt(event, side);
  canvas.onpointerdown = event => {
    if (state.zoom === 1 || state.busy) return;
    state.drag = { pointer: event.pointerId, x: event.clientX, y: event.clientY, cx: state.cx, cy: state.cy, moved: false };
    canvas.setPointerCapture(event.pointerId);
  };
  canvas.onpointermove = event => {
    const drag = state.drag;
    if (!drag || drag.pointer !== event.pointerId) return;
    const rect = canvas.getBoundingClientRect(), dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    state.cx = drag.cx - dx / rect.width / state.zoom; state.cy = drag.cy - dy / rect.height / state.zoom;
    clampView(); scheduleRender();
  };
  canvas.onpointerup = () => { if (state.drag?.moved) state.suppressClickUntil = performance.now() + 300; state.drag = null; };
  canvas.onpointercancel = () => state.drag = null;
}
$('#clear-selection').onclick = () => clearSelection();
$('#step-prev').onclick = () => showStep(state.guide - 1);
$('#step-next').onclick = () => showStep(state.guide + 1);
$$('[data-step]').forEach(button => button.onclick = () => showStep(Number(button.dataset.step)));
$('#protocol').onclick = openProtocol;
$('#sources').onclick = openProtocol;
$('#indicators-info').onclick = openProtocol;
$('#close-protocol').onclick = () => $('#protocol-dialog').close();
$('#protocol-dialog').onclick = event => { if (event.target === $('#protocol-dialog')) { const r = event.target.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) event.target.close(); } };
$('#export').onclick = exportRecord;
$('#present').onclick = () => togglePresentation();
$('#exit-presentation').onclick = () => togglePresentation(false);
$('#timer').onclick = () => {
  if (state.timer.running) pauseTimer();
  else { state.timer.started = performance.now(); state.timer.running = true; updateTimer(); }
};
$('#timer-reset').onclick = () => {
  state.timer.running = false; state.timer.elapsed = 0; state.timer.started = 0; updateTimer();
};
setInterval(updateTimer, 250);
$('#fullscreen').onclick = async () => {
  try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
  catch { toast('Le plein écran n’est pas disponible dans ce navigateur.'); }
};
$('#retry').onclick = () => run();
$('#use-saved').onclick = () => {
  if (state.busy) return;
  state.live = false; state.history = []; state.draft = defaults(); resetView(); syncControls(); updateConnection(); updateGuide(); run('original');
};
$('#reconnect').onclick = async () => {
  if (state.busy) return;
  setBusy(true, 'Connexion au modèle local…');
  $('#reconnect').disabled = true;
  const connected = await connect();
  $('#reconnect').disabled = false;
  if (!connected) { setBusy(false); toast('Serveur indisponible. Lancez Lancer_demo.command, puis réessayez.'); return; }
  state.live = true; updateConnection(); updateGuide(); setBusy(false); await run();
};
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && state.presenting && !$('#protocol-dialog').open) { event.preventDefault(); togglePresentation(false); return; }
  if ($('#protocol-dialog').open || event.ctrlKey || event.metaKey || event.altKey || ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)) return;
  if (event.key.toLowerCase() === 'p') { event.preventDefault(); togglePresentation(); }
  if (state.presenting && event.key === 'ArrowRight') { event.preventDefault(); showStep(state.guide + 1); }
  if (state.presenting && event.key === 'ArrowLeft') { event.preventDefault(); showStep(state.guide - 1); }
});
init();
