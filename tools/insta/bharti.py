"""નવી ભરતીનું Instagram ચિત્ર અને લખાણ. info.json ના jobs માંથી.
python3 tools/insta/bharti.py ORG ADV OUTDIR [વધારાની વિગત.json]
પરિણામ: .jpg (4:5 ચિત્ર), .mp4 (1080x1920, 16 સેકન્ડ, motivational સંગીત સાથે, રીલ અને YouTube Shorts માટે), -caption.txt
વધારાની વિગત: ages [[કેટેગરી, પુરુષ ઉંમર, મહિલા ઉંમર, ફી] અથવા [કેટેગરી, બંનેની ઉંમર, ફી]], agen (નોંધ), અથવા ql, fee વગેરે સુધારેલું."""
import sys,os,json,subprocess,time,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import cover
from urllib.parse import urlencode
from playwright.sync_api import sync_playwright
g,a,o=sys.argv[1:4];R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));os.makedirs(o,exist_ok=True)
j=[x for x in json.load(open(f'{R}/app/data/info.json',encoding='utf-8'))['jobs'] if x['org']==g and x['adv']==a];assert len(j)==1,'job not found';j=j[0]
X=json.load(open(sys.argv[4],encoding='utf-8')) if len(sys.argv)>4 else {};j={**j,**X}
T=j.get('ages');AG='\n'.join(['ઉંમર મર્યાદા (વધુમાં વધુ):']+[f'{v[0]}: પુરુષ {v[1]}, મહિલા {v[2]}' if len(v)>3 else f'{v[0]}: {v[1]}' for v in T]+([j['agen']] if j.get('agen') else [])+['','ફી:']+[f'{v[0]}: {v[-1]}' for v in T]) if T else 'ઉંમર: '+j['age']+'\nફી: '+j['fee']
f=f'{o}/bharti-'+re.sub(r'[^A-Za-z0-9]+','-',f'{g}-{a}');s=subprocess.Popen([sys.executable,'-m','http.server','8151','-d',R],stdout=-3,stderr=-3);time.sleep(1)
try:
 with sync_playwright() as p:
  q=p.chromium.launch().new_page(viewport={'width':1080,'height':1350});q.goto('http://localhost:8151/tools/insta/bharti.html?'+urlencode({'org':g,'adv':a,'x':json.dumps(X,ensure_ascii=False)}));q.wait_for_function("/^(ok|overflow)/.test(document.title)",timeout=30000);t=q.title()
  if not t.startswith('ok'):sys.exit('ERROR text does not fit')
  q.query_selector('.s').screenshot(path=f+'.jpg',type='jpeg',quality=93)
  q.set_viewport_size({'width':1080,'height':1920});q.goto(q.url+'&v=1');q.wait_for_function("/^(ok|overflow)/.test(document.title)",timeout=30000)
  if not q.title().startswith('ok'):sys.exit('ERROR text does not fit')
  cover.music(f+'.wav');x=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-i',f+'.wav','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-af','afade=t=out:st=15.2:d=0.8','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-t','16','-movflags','+faststart',f+'.tmp.mp4'],stdin=subprocess.PIPE)
  for k in range(480):q.evaluate(f'seek({k/30},16)');x.stdin.write(q.screenshot(type='jpeg',quality=93))
  x.stdin.close()
  if x.wait():sys.exit('ERROR ffmpeg')
  os.replace(f+'.tmp.mp4',f+'.mp4');os.remove(f+'.wav')
finally:s.kill()
M='જાન્યુઆરી ફેબ્રુઆરી માર્ચ એપ્રિલ મે જૂન જુલાઈ ઑગસ્ટ સપ્ટેમ્બર ઑક્ટોબર નવેમ્બર ડિસેમ્બર'.split()
D=lambda x:(lambda y,m,d:f'{int(d)} {M[int(m)-1]} {y}')(*x.split('-'))
c=f"નવી ભરતી: {g}, {j['title']}\nજાહેરાત ક્રમાંક {a}\n\nકુલ જગ્યા: {j['posts']}\nલાયકાત: {j['ql']}\n\n{AG}\n\nફોર્મ શરૂ તારીખ: {D(j['from'])}\nફોર્મ છેલ્લી તારીખ: {D(j['to'])}\nઓનલાઇન અરજી: {re.sub('^https?://','',j['url'])}\n\nઅરજી કરતાં પહેલાં સત્તાવાર જાહેરાત પૂરી વાંચી લેવી.\n\nઆ ભરતીની તૈયારી કરતા તમારા મિત્રોને પોસ્ટ શેર કરો.\n\nટેસ્ટ, PDF મટીરિયલ અને રોજનું કરંટ અફેર્સ: Play Store માં Sarthi Digital Classroom એપ.\nવધુ માહિતી: 7202906858\n\n#GujaratBharti #OJAS #{re.sub('[^A-Za-z0-9]','',g) or 'Bharti'} #SarthiDigitalClassroom"
open(f+'-caption.txt','w',encoding='utf-8').write(c);print(t,f);print(c)
