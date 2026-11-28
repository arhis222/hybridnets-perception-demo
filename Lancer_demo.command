#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/demo"
url='http://127.0.0.1:8765'
command -v python3 >/dev/null 2>&1 || { echo 'Python 3 est requis.' >&2; exit 1; }

health_ready() {
  python3 - "$url/api/health" <<'PY'
import json, sys, urllib.request
try:
    with urllib.request.urlopen(sys.argv[1], timeout=1) as response:
        data = json.load(response)
    sys.exit(0 if data.get('mode') == 'live' else 1)
except Exception:
    sys.exit(1)
PY
}

open_browser() {
  if command -v open >/dev/null 2>&1; then open "$url"
  elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$url" >/dev/null 2>&1 || true
  else printf 'Ouvrez %s dans votre navigateur.\n' "$url"; fi
}

if health_ready; then
  open_browser
  exit 0
fi

if [ ! -f model/hybridnets.pth ]; then
  echo 'Poids manquants : demo/model/hybridnets.pth. Copiez le dossier complet avant de lancer la démo.' >&2
  exit 1
fi

# A copied virtual environment may contain paths from another machine.
if [ -x .venv/bin/python ] && ! .venv/bin/python -c 'import sys; assert sys.prefix != sys.base_prefix' >/dev/null 2>&1; then
  rm -rf .venv
fi
if [ ! -x .venv/bin/python ]; then
  if [ -d .venv ]; then rm -rf .venv; fi
  python3 -m venv .venv
fi

if ! .venv/bin/python -c 'import torch, torchvision, cv2, numpy, yaml, timm, albumentations' >/dev/null 2>&1; then
  echo 'Installation des dépendances dans demo/.venv (connexion Internet requise pour cette étape)…'
  .venv/bin/python -m pip install --upgrade pip
  if [ "$(uname -s)" = Linux ]; then
    # Use CPU-only wheels; the default PyPI Linux wheels may pull CUDA packages.
    .venv/bin/python -m pip install --index-url https://download.pytorch.org/whl/cpu 'torch==2.15.0' 'torchvision==0.29.2'
  fi
  .venv/bin/python -m pip install -r requirements.txt
fi

( for _ in $(seq 1 120); do
    if health_ready; then open_browser; exit 0; fi
    sleep 1
  done ) &
browser_waiter=$!
trap 'kill "$browser_waiter" 2>/dev/null || true' EXIT
.venv/bin/python server.py
