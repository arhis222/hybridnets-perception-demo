#!/usr/bin/env python3
"""Local educational HybridNets inference. No remote service or telemetry."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from collections import OrderedDict
import argparse,base64,json,os,sys,time,threading,traceback,math
from urllib.parse import urlsplit, unquote
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/'model/HybridNets'))
import cv2,numpy as np,torch,yaml
from backbone import HybridNetsBackbone
from utils.utils import letterbox,postprocess,BBoxTransform,ClipBoxes,scale_coords
LOCK=threading.Lock();CACHE=OrderedDict();MODEL=None

def encoded(im,ext='.png'):
 ok,buf=cv2.imencode(ext,im)
 if not ok:raise RuntimeError('Encodage de l’image impossible')
 return 'data:image/'+('jpeg' if ext=='.jpg' else 'png')+';base64,'+base64.b64encode(buf).decode()

def load_model():
 global MODEL,PARAMS
 PARAMS=yaml.safe_load((ROOT/'model/HybridNets/projects/bdd100k.yml').read_text())
 # Anchor constants taken from the distributed project configuration.
 ratios=[(.62,1.58),(1.,1.),(1.58,.62)];scales=[2**0,2**.70,2**1.32]
 MODEL=HybridNetsBackbone(compound_coef=3,num_classes=1,ratios=ratios,scales=scales,seg_classes=2,seg_mode='multiclass')
 state=torch.load(ROOT/'model/hybridnets.pth',map_location='cpu',weights_only=True)
 MODEL.load_state_dict(state,strict=True);MODEL.requires_grad_(False);MODEL.eval()
 torch.set_num_threads(min(4,os.cpu_count()or 1))

@torch.inference_mode()
def compute(scene,brightness,blur):
 key=(scene,brightness,blur)
 if key in CACHE:
  CACHE.move_to_end(key);return CACHE[key],True
 raw=cv2.imread(str(ROOT/'scenes'/f'{scene}.jpg'))
 if raw is None:raise ValueError('Scène indisponible')
 frame=np.clip(raw.astype(np.float32)*brightness,0,255).astype(np.uint8)
 if blur:frame=cv2.GaussianBlur(frame,(2*blur+1,2*blur+1),blur/2)
 rgb=cv2.cvtColor(frame,cv2.COLOR_BGR2RGB);h0,w0=frame.shape[:2];r=640/max(h0,w0)
 small=cv2.resize(rgb,(int(w0*r),int(h0*r)),interpolation=cv2.INTER_AREA)
 (padded,_),_,pad=letterbox((small,None),640,auto=True,scaleup=False)
 x=torch.from_numpy(np.ascontiguousarray(padded.transpose(2,0,1))).float()/255
 x=(x-torch.tensor(PARAMS['mean'])[:,None,None])/torch.tensor(PARAMS['std'])[:,None,None];x=x.unsqueeze(0)
 start=time.perf_counter();_,reg,cls,anchors,seg=MODEL(x);network_ms=(time.perf_counter()-start)*1000
 pred=postprocess(x,anchors,reg,cls,BBoxTransform(),ClipBoxes(),.05,.3)[0]
 boxes=pred['rois'];scale_coords(x.shape[2:],boxes,(h0,w0),((small.shape[0]/h0,small.shape[1]/w0),pad))
 mask=seg.argmax(1)[0].cpu().numpy().astype(np.uint8)
 ph,pw=int(round(pad[1]-.1)),int(round(pad[0]-.1));bh,bw=int(round(pad[1]+.1)),int(round(pad[0]+.1))
 mask=mask[ph:mask.shape[0]-bh if bh else None,pw:mask.shape[1]-bw if bw else None]
 mask=cv2.resize(mask,(w0,h0),interpolation=cv2.INTER_NEAREST)
 layers={}
 for n,ix,color in [('road',1,(194,224,77,125)),('lane',2,(106,159,255,220))]:
  layer=np.zeros((h0,w0,4),np.uint8);layer[mask==ix]=color;layers[n]=encoded(layer)
 result={'input':encoded(frame,'.jpg'),'layers':layers,'width':w0,'height':h0,'boxes':[{'xyxy':[round(float(v),2)for v in box],'score':round(float(score),5),'label':'véhicule'}for box,score in zip(boxes,pred['scores'])], 'road_percent':round(float((mask==1).mean()*100),2),'lane_percent':round(float((mask==2).mean()*100),2),'network_ms':round(network_ms,1),'tensor_shape':list(x.shape),'scene':scene,'brightness':brightness,'blur':blur,'kernel':2*blur+1 if blur else 0}
 result['_mask']=mask
 CACHE[key]=result
 while len(CACHE)>12:CACHE.popitem(last=False)
 return result,False

def request_result(payload):
 if not isinstance(payload,dict):raise ValueError('Objet JSON attendu')
 scene=str(payload.get('scene','1'))
 if scene not in ['1','2','3']:raise ValueError('Scène inconnue')
 brightness=float(payload.get('brightness',1));blur=int(payload.get('blur',0));confidence=float(payload.get('confidence',.25))
 if not math.isfinite(brightness)or not .15<=brightness<=1.5 or not 0<=blur<=10 or not math.isfinite(confidence)or not .1<=confidence<=.9:raise ValueError('Paramètres hors limites')
 with LOCK:
  baseline,bc=compute(scene,1.,0);variant,vc=compute(scene,round(brightness,2),blur)
  def filtered(x,cached):
   y={k:v for k,v in x.items() if not k.startswith('_')};y['boxes']=[b for b in x['boxes']if b['score']>confidence];y['count']=len(y['boxes']);y['cached']=cached;return y
  return {'baseline':filtered(baseline,bc),'variant':filtered(variant,vc),'changed_pixels_percent':round(float((baseline['_mask']!=variant['_mask']).mean()*100),2),'confidence':confidence,'nms_iou':.3,'device':'CPU','precision':'FP32','checkpoint':'HybridNets v1.0 public','interpretation':'Nombre de prédictions et surfaces prédites. Aucune précision mesurée sans vérité terrain.'}

class Handler(SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path=='/api/health':return self.send_json({'ready':MODEL is not None,'mode':'live','device':'CPU'})
  path=unquote(urlsplit(self.path).path)
  allowed={'/','/index.html','/style.css','/app.js','/precomputed.js','/Provenance.json'} | {f'/scenes/{i}.jpg' for i in (1,2,3)}
  if path not in allowed:return self.send_error(404)
  super().do_GET()
 def send_json(self,obj,status=200):
  data=json.dumps(obj,ensure_ascii=False).encode();self.send_response(status);self.send_header('Content-Type','application/json; charset=utf-8');self.send_header('Content-Length',str(len(data)));self.send_header('Cache-Control','no-store');self.end_headers();self.wfile.write(data)
 def do_POST(self):
  if self.path!='/api/infer':return self.send_error(404)
  origin=self.headers.get('Origin');host=self.headers.get('Host')
  if origin and origin!=f'http://{host}':return self.send_json({'error':'Origine non autorisée'},403)
  try:
   length=int(self.headers.get('Content-Length','0'))
   if not 0<length<8192:return self.send_json({'error':'Requête trop volumineuse'},400)
   payload=json.loads(self.rfile.read(length));self.send_json(request_result(payload))
  except (ValueError,TypeError,KeyError)as e:self.send_json({'error':str(e)},400)
  except Exception:
   traceback.print_exc();self.send_json({'error':'Le calcul a échoué. Vérifiez le terminal puis réessayez.'},500)

if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--port',type=int,default=8765);parser.add_argument('--precompute',action='store_true');args=parser.parse_args()
 print('Chargement des poids HybridNets…',flush=True);load_model()
 if args.precompute:
  for name,b,k in [('original',1.,0),('sombre',.35,0),('flou',1.,10)]:
   (ROOT/f'precomputed-{name}.json').write_text(json.dumps(request_result({'scene':'1','brightness':b,'blur':k,'confidence':.25}),ensure_ascii=False))
  print('Résultats de secours enregistrés.',flush=True)
 else:request_result({'scene':'1'})
 print(f'Démonstration prête : http://127.0.0.1:{args.port}',flush=True)
 try:
  ThreadingHTTPServer(('127.0.0.1',args.port),partial(Handler,directory=str(ROOT))).serve_forever()
 except KeyboardInterrupt:
  print('\nDémonstration arrêtée.',flush=True)
