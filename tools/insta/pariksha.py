"""જાહેર થયેલી પરીક્ષા તારીખનું Instagram ચિત્ર, 16 સેકન્ડનો વિડિયો (સંગીત સાથે) અને લખાણ.
python3 tools/insta/pariksha.py વિગત.json OUTDIR [stills]
વિગત.json: {"org","title" (એકથી વધુ પરીક્ષા હોય ત્યારે),"url","exams":[{"name","adv","from":"YYYY-MM-DD","to" (છેલ્લો દિવસ, વૈકલ્પિક),"time"}],
 "mode","call","note","changed":1 અને "old":"જૂની તારીખ" (તારીખ બદલાઈ હોય ત્યારે)}. stills = ફક્ત ચિત્ર અને લખાણ."""
import sys,os,json,subprocess,time,re,datetime
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import cover
from urllib.parse import urlencode
from playwright.sync_api import sync_playwright
j=json.load(open(sys.argv[1],encoding='utf-8'));o=os.path.abspath(sys.argv[2]);ST='stills' in sys.argv[3:];R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));os.makedirs(o,exist_ok=True)
E=j['exams'];assert E and j['org'] and j['url'].startswith('https://'),'org, url, exams'
assert 1<=len(E)<=6 and (len(E)==1 or j.get('title')),'1 to 6 exams; title needed for more than one'
if j.get('changed'):assert j.get('old'),'old date needed'
for e in E:
 a=datetime.date.fromisoformat(e['from']);b=datetime.date.fromisoformat(e.get('to') or e['from']);assert b>=a and b>=datetime.date.today()-datetime.timedelta(1),'date is past: '+e['name']
assert not re.search('[*<>]',json.dumps(j,ensure_ascii=False)),'markup in text'
M='જાન્યુઆરી ફેબ્રુઆરી માર્ચ એપ્રિલ મે જૂન જુલાઈ ઑગસ્ટ સપ્ટેમ્બર ઑક્ટોબર નવેમ્બર ડિસેમ્બર'.split();W='સોમવાર મંગળવાર બુધવાર ગુરુવાર શુક્રવાર શનિવાર રવિવાર'.split()
D=lambda x:(lambda y,m,d:f'{int(d)} {M[int(m)-1]} {y}')(*x.split('-'))
def dd(e):
 a,b=e['from'],e.get('to')
 if not b:return f"{D(a)}, {W[datetime.date.fromisoformat(a).weekday()]}"
 return f"{int(a[8:])} {'અને' if int(b[8:])-int(a[8:])==1 else 'થી'} {D(b)}" if a[:7]==b[:7] else f'{D(a)} થી {D(b)}'
f=f'{o}/pariksha-'+re.sub(r'[^A-Za-z0-9]+','-',f"{j['org']}-{E[0].get('adv','')}-{E[0]['from']}").strip('-')
s=subprocess.Popen([sys.executable,'-m','http.server','8153','-d',R],stdout=-3,stderr=-3);time.sleep(1)
try:
 with sync_playwright() as p:
  q=p.chromium.launch().new_page(viewport={'width':1080,'height':1350});u='http://localhost:8153/tools/insta/pariksha.html?'+urlencode({'x':json.dumps(j,ensure_ascii=False)})
  def go(u):
   q.goto(u);q.wait_for_function("/^(ok|overflow)/.test(document.title)",timeout=30000)
   if not q.title().startswith('ok'):sys.exit('ERROR text does not fit')
  go(u);q.query_selector('.s').screenshot(path=f+'.jpg',type='jpeg',quality=93)
  if not ST:
   q.set_viewport_size({'width':1080,'height':1920});go(u+'&v=1')
   cover.music(f+'.wav');x=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-i',f+'.wav','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-af','afade=t=out:st=15.2:d=0.8','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-t','16','-movflags','+faststart',f+'.tmp.mp4'],stdin=subprocess.PIPE)
   for k in range(480):q.evaluate(f'seek({k/30},16)');x.stdin.write(q.screenshot(type='jpeg',quality=93))
   x.stdin.close()
   if x.wait():sys.exit('ERROR ffmpeg')
   os.replace(f+'.tmp.mp4',f+'.mp4');os.remove(f+'.wav')
finally:s.kill()
L=[f"{e['name']}{' (જાહેરાત '+e['adv']+')' if e.get('adv') else ''}\nતારીખ: {dd(e)}"+(f"\nસમય: {e['time']}" if e.get('time') else '') for e in E]
X=[f'{k}: {j[v]}' for k,v in (('જૂની તારીખ','old'),('પદ્ધતિ','mode'),('કોલ લેટર','call'),('નોંધ','note')) if j.get(v)]
c=f"{'પરીક્ષા તારીખ બદલાઈ' if j.get('changed') else 'પરીક્ષા તારીખ જાહેર'}: {j['org']}"+(f", {j['title']}" if len(E)>1 else '')+'\n\n'+'\n\n'.join(L)+('\n\n'+'\n'.join(X) if X else '')+f"\nસત્તાવાર વેબસાઇટ: {re.sub('^https?://','',j['url']).rstrip('/')}\n\nપરીક્ષા પહેલાં સત્તાવાર વેબસાઇટ અને કોલ લેટરમાં તારીખ અને સમય ફરી જોઈ લેવાં.\n\nઆ પરીક્ષાની તૈયારી કરતા તમારા મિત્રોને પોસ્ટ શેર કરો.\n\nટેસ્ટ, PDF મટીરિયલ અને રોજનું કરંટ અફેર્સ: Play Store માં Sarthi Digital Classroom એપ.\nવધુ માહિતી: 7202906858\n\n#ExamDate #GujaratBharti #{re.sub('[^A-Za-z0-9]','',j['org']) or 'Exam'} #SarthiDigitalClassroom"
open(f+'-caption.txt','w',encoding='utf-8').write(c);print(f);print(c)
