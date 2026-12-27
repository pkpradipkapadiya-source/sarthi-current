"""રોજના કરંટની રીલ. python3 tools/reel/reel.py 2026-12-27 OUTDIR [stills]  ->  OUTDIR/<તારીખ>-reel.mp4, <તારીખ>-reel-caption.txt"""
import sys,os,json,subprocess,time,wave
from multiprocessing import Process
import numpy as np
from playwright.sync_api import sync_playwright
d,o=sys.argv[1],os.path.abspath(sys.argv[2]);R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));os.makedirs(o,exist_ok=True)
FPS=30;PORT=8151;U=f'http://localhost:{PORT}/tools/reel/reel.html?d={d}'
def page(p):
 q=p.chromium.launch().new_page(viewport={'width':1080,'height':1920});q.goto(U);q.wait_for_function("/^(ok|bad)/.test(document.title)",timeout=30000);assert q.title().startswith('ok'),q.title();return q
def seg(i,a,b):
 with sync_playwright() as p:
  q=page(p);f=f'{o}/{d}-seg{i}'
  x=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',str(FPS),'-i','-','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','19','-preset','veryfast',f+'.tmp.mp4'],stdin=subprocess.PIPE)
  for k in range(a,b):q.evaluate(f'seek({k/FPS})');x.stdin.write(q.screenshot(type='jpeg',quality=92))
  x.stdin.close()
  if x.wait():sys.exit(1)
  os.replace(f+'.tmp.mp4',f+'.mp4')
def sound(m,f):
 # motivational સંગીત (tools/insta/cover.py વાળું જ), ઉપર ટિક અને જવાબનો રણકાર
 sys.path.insert(0,R+'/tools/insta');import cover
 cover.music(f);r=44100;n=int(m['dur']*r);T=lambda s:np.arange(int(s*r))/r
 with wave.open(f) as w:x=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768
 y=np.zeros((n+r*3,2));y[:n]=np.tile(x,(n//len(x)+1,1))[:n]*.6
 for k in range(m['n']):i=int((m['CV']+k*m['QD']+m['TH'])*r);L=int(1.1*r);y[i:i+L]*=(.55+.45*np.linspace(0,1,L))[:,None]
 def note(t,fr,g,s=1.1,k=4.):
  i=int(t*r);w=T(s);v=g*np.exp(-k*w)*(np.sin(2*np.pi*fr*w)+.35*np.sin(4*np.pi*fr*w)*np.exp(-5*w)+.12*np.sin(8*np.pi*fr*w)*np.exp(-12*w));v[:60]*=np.linspace(0,1,60);y[i:i+len(v)]+=v[:max(0,len(y)-i),None]
 for k in range(m['n']):
  s=m['CV']+k*m['QD']
  for j in range(m['SEC']):note(s+m['TH']-m['SEC']+j,1320,.09,.12,30)
  a=s+m['TH']+.05;note(a,880,.17,.9,4);note(a+.09,1108.7,.16,.9,4);note(a+.18,1318.5,.18,1.3,3)
 y=y[:n];e=int(.8*r);y[-e:]*=np.linspace(1,0,e)[:,None];y=np.tanh(y*1.2);y*=.8/abs(y).max()
 with wave.open(f,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(r);w.writeframes((y*32767).astype('<i2').tobytes())
if __name__=='__main__':
 s=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'-d',R],stdout=-3,stderr=-3);time.sleep(1)
 try:
  with sync_playwright() as p:
   q=page(p);m=json.loads(q.title()[3:]);print(json.dumps(m,ensure_ascii=False))
   if m['bad']:sys.exit(f"ERROR text does not fit in question {m['bad']}")
   if 'stills' in sys.argv:
    L=[0]+[m['CV']+k*m['QD']+x for k in range(m['n']) for x in (3.2,8.9)]+[m['dur']-.1]
    for i,t in enumerate(L):q.evaluate(f'seek({t})');q.screenshot(path=f'{o}/{d}-still{i:02d}.jpg',type='jpeg',quality=90)
    sys.exit()
  N=round(m['dur']*FPS);W=2;c=[N*i//W for i in range(W+1)];P=[Process(target=seg,args=(i,c[i],c[i+1])) for i in range(W)];[x.start() for x in P];[x.join() for x in P]
  if any(x.exitcode for x in P):sys.exit('ERROR frames')
 finally:s.kill()
 B=f'{o}/{d}';sound(m,B+'.wav');open(B+'.txt','w').write(''.join(f"file '{d}-seg{i}.mp4'\n" for i in range(W)))
 subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',B+'.txt','-i',B+'.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',B+'-tmp.mp4'],check=True);os.replace(B+'-tmp.mp4',B+'-reel.mp4')
 for x in [f'{B}-seg{i}.mp4' for i in range(W)]+[B+'.wav',B+'.txt']:os.remove(x)
 M='જાન્યુઆરી ફેબ્રુઆરી માર્ચ એપ્રિલ મે જૂન જુલાઈ ઑગસ્ટ સપ્ટેમ્બર ઑક્ટોબર નવેમ્બર ડિસેમ્બર'.split();Y,mo,k=d.split('-')
 open(B+'-reel-caption.txt','w').write(f"{int(k)} {M[int(mo)-1]} {Y}: કરંટ અફેર્સના {m['n']} MCQ\n\nA, B, C કે D? જવાબ ખૂલે તે પહેલાં વિચારો અને તમારો સ્કોર કોમેન્ટમાં લખો.\n\nપરીક્ષાની તૈયારી કરતા તમારા મિત્રો સુધી આ રીલ પહોંચાડો.\n\nટેસ્ટ, PDF મટીરિયલ અને રોજનું કરંટ અફેર્સ: Play Store માં Sarthi Digital Classroom એપ.\nવધુ માહિતી: 7202906858\n\n#CurrentAffairsGujarati #GSSSB #GPSC #GujaratPolice #SarthiDigitalClassroom")
 print('done',os.path.getsize(B+'-reel.mp4'))
