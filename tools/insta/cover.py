"""સવારની પોસ્ટનું પહેલું ચિત્ર: સંગીત સાથેનું 16 સેકન્ડનું કવર. python3 tools/insta/cover.py 2026-12-27 OUTDIR  ->  OUTDIR/<તારીખ>-01.mp4"""
import sys,os,subprocess,time,wave
import numpy as np
from playwright.sync_api import sync_playwright
SR=44100;T=16.;B=.5  # 120 BPM, 8 માપ, છેડો શરૂઆત સાથે જોડાય
def music(f):
 n=int(T*SR);L=np.zeros(n);Rr=np.zeros(n);g=np.random.default_rng(5)
 def put(t,v,l=.7,r=.7):
  i=(int(t*SR)+np.arange(len(v)))%n;np.add.at(L,i,v*l);np.add.at(Rr,i,v*r)
 tt=lambda s:np.arange(int(s*SR))/SR
 hz=lambda m:440*2**((m-69)/12)
 def piano(t,m,a,s=2.2,l=.7,r=.7):
  w=tt(s);f0=hz(m);v=sum(c*np.sin(2*np.pi*f0*k*(1+.0004*k*k)*w)*np.exp(-(1.6+.9*k)*w) for k,c in((1,1),(2,.5),(3,.28),(4,.14),(5,.07)));v[:80]*=np.linspace(0,1,80);v*=np.minimum(1,(s-w)/.2);put(t,a*v,l,r)
 def pad(t,m,a,s):
  w=tt(s+.8);e=np.minimum(1,w/.6)*np.minimum(1,(s+.8-w)/.8);v=0
  for d in(-.06,.05,.0):
   f0=hz(m+d);v=v+sum(np.sin(2*np.pi*f0*k*w+k+d*40)/k**1.7 for k in range(1,7))
  put(t,a*e*v*(1+.1*np.sin(2*np.pi*4.6*w)),.75,.65)
 def bass(t,m,a,s):w=tt(s);f0=hz(m);put(t,a*(np.sin(2*np.pi*f0*w)+.35*np.sin(4*np.pi*f0*w))*np.minimum(1,w/.01)*np.minimum(1,(s-w)/.05)*np.exp(-1.2*w))
 def kick(t,a):w=tt(.32);put(t,a*np.sin(2*np.pi*(48*w+9*(1-np.exp(-28*w))))*np.exp(-11*w))
 def noise(t,a,s,k,hp):
  x=g.normal(0,1,int(s*SR));X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);X*=1/(1+(hp/np.maximum(q,1))**4);x=np.fft.irfft(X,len(x));put(t,a*x*np.exp(-k*tt(s)))
 # D  A  Bm  G , બે વાર
 C=[(38,[62,66,69]),(45,[61,64,69]),(47,[62,66,71]),(43,[62,67,71])]
 mel=[[(0,74,1),(1.5,76,.5),(2,78,1.5)],[(0,76,1.5),(2,73,1),(3,69,1)],[(0,74,1),(1.5,76,.5),(2,78,1),(3,81,1)],[(0,79,1.5),(2,78,1),(3,76,1)],[(0,78,1),(1,81,1),(2,86,2)],[(0,85,1),(1.5,83,.5),(2,81,2)],[(0,83,1),(1,81,1),(2,78,2)],[(0,79,1),(1,78,1),(2,76,1),(3,73,1)]]
 for b in range(8):
  t=b*4*B;ro,ch=C[b%4];hi=b>=4
  for m in ch:pad(t,m,.018+.008*hi,4*B);pad(t,m-12,.014,4*B)
  for i in range(8):
   m=[ch[0]-12,ch[1]-12,ch[2]-12,ch[0],ch[1],ch[0],ch[2]-12,ch[1]-12][i];piano(t+i*B/2+(b%1),m,.085,1.4,.85-.05*i,.5+.05*i)
   if i>=0:piano(t+i*B/2,m+12,.03,1.,.5,.8)
  piano(t,ro,.15,2.4);piano(t,ro+12,.08,2.4)
  for i in range(8):bass(t+i*B/2,ro if ro>=40 else ro,.13 if i%2==0 else .08,.24)
  for q,m,d in mel[b]:piano(t+q*B,m,.15,1.2+d*.5,.6,.8);(piano(t+q*B,m-12,.05,1.2) if hi else None)
  for i in range(4):
   kick(t+i*B,.42 if i%2==0 else .30)
   if i%2:noise(t+i*B,.075,.18,24,900)
  for i in range(8):noise(t+i*B/2,.018 if i%2==0 else .030,.05,75,6000)
 for i in range(8):noise(T-2*B+i*B/4,.012+.006*i,.09,40,1200)
 noise(0,.055,1.6,2.6,3500);noise(8,.075,1.8,2.4,3500)
 y=np.stack([L,Rr],1);y-=y.mean(0);y=np.tanh(y*1.25);y*=.8/abs(y).max()
 with wave.open(f,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype('<i2').tobytes())
if __name__=='__main__':
 d,o=sys.argv[1],os.path.abspath(sys.argv[2]);R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));os.makedirs(o,exist_ok=True);b=f'{o}/{d}-01'
 music(b+'.wav');s=subprocess.Popen([sys.executable,'-m','http.server','8152','-d',R],stdout=-3,stderr=-3);time.sleep(1)
 try:
  with sync_playwright() as p:
   q=p.chromium.launch().new_page(viewport={'width':1080,'height':1350});q.goto(f'http://localhost:8152/tools/insta/insta.html?d={d}');q.wait_for_function("document.title.startsWith('ok')",timeout=30000)
   x=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-i',b+'.wav','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-t',str(T),'-movflags','+faststart',b+'.tmp.mp4'],stdin=subprocess.PIPE)
   for k in range(int(T*30)):q.evaluate(f'seek({k/30},{T})');x.stdin.write(q.screenshot(type='jpeg',quality=93))
   x.stdin.close()
   if x.wait():sys.exit('ERROR ffmpeg')
 finally:s.kill()
 os.replace(b+'.tmp.mp4',b+'.mp4');os.remove(b+'.wav');print('done',os.path.getsize(b+'.mp4'))
