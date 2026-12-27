"""ફોટાવાળી રીલ. python3 tools/reel/photo_reel.py 2026-12-27 OUTDIR PHOTODIR [voice=DIR] [stills]   (DIR: <id>q.wav, <id>a.wav, intro.wav, outro.wav. PHOTODIR: photos.py pick નું પરિણામ)"""
import sys,os,json,shutil,glob,subprocess,time,wave
from multiprocessing import Process
H=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[H,H+'/../insta']
import numpy as np,reel,cover
from playwright.sync_api import sync_playwright
d,o,ph=sys.argv[1],os.path.abspath(sys.argv[2]),sys.argv[3];os.makedirs(o,exist_ok=True)
reel.PORT=8153;reel.U=f'http://localhost:8153/tools/reel/photo.html?d={d}';FPS=30
VD=next((a[6:] for a in sys.argv if a.startswith('voice=')),None)
def clip(k):
 r=subprocess.run(['ffmpeg','-v','error','-i',f'{VD}/{k}.wav','-af','silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse,highpass=f=80,acompressor=threshold=-18dB:ratio=3:attack=5:release=80,loudnorm=I=-15:TP=-1.5:LRA=7','-ac','1','-ar','44100','-f','f32le','-'],capture_output=True,check=True).stdout
 return np.frombuffer(r,np.float32)
VO={os.path.basename(f)[:-4]:clip(os.path.basename(f)[:-4]) for f in glob.glob(VD+'/*.wav')} if VD else {}
def sound(m,f):
 cover.music(f);r=cover.SR
 with wave.open(f) as w:x=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768
 n=int(m['dur']*r);y=np.tile(x,(n//len(x)+1,1))[:n]*(.62 if not VO else .17);env=np.ones(n)
 for k in range(m['n']):
  s=m['AT'][k]+m['HT'][k]
  i=int(s*r);L=int(.9*r) if not VO else 1;env[i:i+L]*=.6+.4*np.linspace(0,1,L)
  for t,fr in((s,1174.7),(s+.09,1480),(s+.18,1760)):
   j=int(t*r);w=np.arange(int(1.*r))/r;v=(.2 if not VO else .09)*np.exp(-5*w)*(np.sin(2*np.pi*fr*w)+.3*np.sin(4*np.pi*fr*w));v=v[:max(0,n-j)];y[j:j+len(v)]+=v[:,None]
 y*=env[:,None]
 if VO:
  P=[(.3,'intro'),(m['END']+.3,'outro')]+[(m['AT'][k]+.35,q[0]+'q') for k,q in enumerate(m['q'])]+[(m['AT'][k]+m['HT'][k]+.12,q[0]+'a') for k,q in enumerate(m['q'])]
  for t,k in P:
   if k in VO:j=int(t*r);v=VO[k][:n-j];y[j:j+len(v)]+=v[:,None]*.95
 e=int(1.6*r);y[-e:]*=np.linspace(1,0,e)[:,None];y*=.85/abs(y).max()
 with wave.open(f,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(r);w.writeframes((y*32767).astype('<i2').tobytes())
T=H+'/tmp';shutil.rmtree(T,ignore_errors=True);os.makedirs(T)
for k,v in json.load(open(ph+'/photos.json')).items():shutil.copy(f"{ph}/{v['file']}",T)
shutil.copy(ph+'/photos.json',T)
if VO:json.dump({k:len(v)/44100 for k,v in VO.items()},open(T+'/voice.json','w'))
s=subprocess.Popen([sys.executable,'-m','http.server','8153','-d',reel.R],stdout=-3,stderr=-3);time.sleep(1)
try:
 with sync_playwright() as p:
  q=reel.page(p);m=json.loads(q.title()[3:]);print(json.dumps(m,ensure_ascii=False))
  if m['bad']:sys.exit(f"ERROR {m['bad']}")
  if 'stills' in sys.argv:
   L=[0]+[m['AT'][k]+m['LT'][k]-.6 for k in range(m['n'])]+[m['CV']+2,m['dur']-.1]
   for i,t in enumerate(L):q.evaluate(f'seek({t})');q.screenshot(path=f'{o}/{d}-pstill{i:02d}.jpg',type='jpeg',quality=90)
   sys.exit()
 N=round(m['dur']*FPS);W=os.cpu_count() or 2;c=[N*i//W for i in range(W+1)];P=[Process(target=reel.seg,args=(i,c[i],c[i+1])) for i in range(W)];[x.start() for x in P];[x.join() for x in P]
 if any(x.exitcode for x in P):sys.exit('ERROR frames')
finally:s.kill();shutil.rmtree(T,ignore_errors=True)
B=f'{o}/{d}';sound(m,B+'.wav');open(B+'.txt','w').write(''.join(f"file '{d}-seg{i}.mp4'\n" for i in range(W)))
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',B+'.txt','-i',B+'.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',B+'-tmp.mp4'],check=True);os.replace(B+'-tmp.mp4',B+'-reel.mp4')
for x in [f'{B}-seg{i}.mp4' for i in range(W)]+[B+'.wav',B+'.txt']:os.remove(x)
M='જાન્યુઆરી ફેબ્રુઆરી માર્ચ એપ્રિલ મે જૂન જુલાઈ ઑગસ્ટ સપ્ટેમ્બર ઑક્ટોબર નવેમ્બર ડિસેમ્બર'.split();Y,mo,k=d.split('-')
open(B+'-reel-caption.txt','w').write(f"{int(k)} {M[int(mo)-1]} {Y}: કરંટ અફેર્સના {m['n']} મહત્વના સવાલ\n\nજવાબ ખૂલે તે પહેલાં વિચારો અને તમારો સ્કોર કોમેન્ટમાં લખો.\n\nપરીક્ષાની તૈયારી કરતા તમારા મિત્રો સુધી આ રીલ પહોંચાડો.\n\nટેસ્ટ, PDF મટીરિયલ અને રોજનું કરંટ અફેર્સ: Play Store માં Sarthi Digital Classroom એપ.\nવધુ માહિતી: 7202906858\n\n#CurrentAffairsGujarati #GSSSB #GPSC #GujaratPolice #SarthiDigitalClassroom")
print('done',os.path.getsize(B+'-reel.mp4'))
