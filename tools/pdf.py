"""રોજના કરંટની તૈયાર PDF બનાવે: pdf/Current-Affairs-DD-MM-YYYY.pdf વગેરે, અને app/data/pdf.json
python3 tools/pdf.py [YYYY-MM-DD ...]   (તારીખ ન આપો તો જેની PDF નથી તે બધી). છેલ્લી 30 તારીખ રાખે."""
import base64,json,os,subprocess,sys,time
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));P=R+'/pdf';J=R+'/app/data/pdf.json';os.makedirs(P,exist_ok=True)
info=json.load(open(R+'/app/data/info.json',encoding='utf8'));have=json.load(open(J)) if os.path.exists(J) else {}
todo=sys.argv[1:] or [d for d in info['news'][:30] if d not in have]
s=subprocess.Popen(['python3','-m','http.server','8199','-d',R+'/app'],stdout=-3,stderr=-3);time.sleep(1)
try:
    with sync_playwright() as p:
        b=p.chromium.launch();q=b.new_context(service_workers='block').new_page();q.goto('http://localhost:8199/index.html#pdf');q.wait_for_selector('[data-k=full]',timeout=60000)
        for d in todo:
            have[d]={}
            for k in('full','line','mcq'):
                n,x=q.evaluate("""async([k,d])=>{let z;pdfTo=V=>z=V;try{await pdfMake({dataset:{k,d}})}finally{pdfTo=null}return[z[1],await b64(z[0])]}""",[k,d])
                x=base64.b64decode(x);assert x[:5]==b'%PDF-' and len(x)>3e5;open(f'{P}/{n}','wb').write(x);have[d][k]=n;print(n,round(len(x)/1048576,1),'MB')
finally:s.kill()
have={d:have[d] for d in sorted(have,reverse=True)[:30]};keep={n for v in have.values() for n in v.values()}
for f in os.listdir(P):
    if f not in keep:os.remove(P+'/'+f)
json.dump(have,open(J,'w'),separators=(',',':'))
