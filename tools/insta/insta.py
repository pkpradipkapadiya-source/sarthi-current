"""રોજના કરંટનાં Instagram ચિત્રો અને લખાણ બનાવે છે.
python3 tools/insta/insta.py 2026-12-27 OUTDIR  ->  OUTDIR/<તારીખ>-01.jpg ... અને OUTDIR/<તારીખ>-caption.txt
ભૂલ હોય તો exit code 1."""
import sys,os,json,subprocess,time,glob
from playwright.sync_api import sync_playwright
d,o=sys.argv[1],sys.argv[2];R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));os.makedirs(o,exist_ok=True)
N=json.load(open(f'{R}/app/data/news/{d}.json',encoding='utf-8'));I=N['items'];assert N.get('date',d)==d and len(I)>=5,'news file is not right'
for f in glob.glob(f'{o}/{d}-*'):os.remove(f)
s=subprocess.Popen([sys.executable,'-m','http.server','8150','-d',R],stdout=-3,stderr=-3);time.sleep(1);err=[]
try:
 with sync_playwright() as p:
  q=p.chromium.launch().new_page(viewport={'width':1080,'height':1350});q.on('pageerror',lambda e:err.append(str(e)));q.goto(f'http://localhost:8150/tools/insta/insta.html?d={d}');q.wait_for_function("document.title.startsWith('ok')",timeout=30000);fit=json.loads(q.title()[3:])
  err+=[f'slide {a} text does not fit' for a,_,ok in fit if not ok]
  S=q.query_selector_all('.s');assert 3<=len(S)<=10,len(S)
  for i,e in enumerate(S):e.screenshot(path=f'{o}/{d}-{i+1:02d}.jpg',type='jpeg',quality=92)
finally:s.kill()
if err:sys.exit('ERROR '+'; '.join(err))
M='જાન્યુઆરી ફેબ્રુઆરી માર્ચ એપ્રિલ મે જૂન જુલાઈ ઑગસ્ટ સપ્ટેમ્બર ઑક્ટોબર નવેમ્બર ડિસેમ્બર'.split();y,m,k=d.split('-')
Q=[l[:l.rfind('?')+1] for t in sorted(I,key=lambda t:-(t.get('top') or 0)) for l in t.get('line',[]) if '?' in l]
Q=min(Q[:6],key=len) if Q else ''
c=f'{int(k)} {M[int(m)-1]} {y}નું કરંટ અફેર્સ\n\nઆજના {len(I)} મુદ્દા, દરેક સાથે પરીક્ષામાં પૂછાય તેવો એક પ્રશ્ન અને જવાબ. સ્વાઇપ કરીને વાંચો અને રિવિઝન માટે સેવ કરી રાખો.\n\nઆ માહિતી પરીક્ષાની તૈયારી કરતા તમારા મિત્રો સુધી પણ પહોંચાડો, પોસ્ટ શેર કરો.\n\n'+(f'આજનો સવાલ: {Q} જવાબ કોમેન્ટમાં લખો.\n\n' if Q else '')+'ટેસ્ટ, PDF મટીરિયલ અને રોજનું કરંટ અફેર્સ: Play Store માં Sarthi Digital Classroom એપ.\nવધુ માહિતી: 7202906858\n\n#CurrentAffairsGujarati #GSSSB #GPSC #GujaratPolice #SarthiDigitalClassroom'
open(f'{o}/{d}-caption.txt','w',encoding='utf-8').write(c);print(len(S),'slides',fit);print(c)
