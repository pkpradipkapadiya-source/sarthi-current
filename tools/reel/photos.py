"""ફ્રી લાઇસન્સવાળા સાચા ફોટા (Wikimedia Commons).
શોધ:   python3 tools/reel/photos.py search OUTDIR n1="Gujarat Vidhan Sabha building" n2="..."   -> OUTDIR/cand.json, OUTDIR/sheet-*.jpg (નંબર સાથે)
પસંદગી: python3 tools/reel/photos.py pick OUTDIR n1=2:"ગ્વાલિયરનો કિલ્લો|જવાબ નીચે આવતી એક લીટીની સમજૂતી (વૈકલ્પિક)" ...                              -> OUTDIR/n1.jpg ..., OUTDIR/photos.json"""
import sys,os,json,re,time,html,urllib.request,urllib.parse
import cv2,numpy as np
UA={'User-Agent':'SarthiCurrentReel/1.0 (https://pkpradipkapadiya-source.github.io/sarthi-current/)'}
def pic(u):
 for z in(u,u.replace('/1280px-','/960px-'),u.replace('/1280px-','/1920px-')):
  try:return get(z,3)
  except Exception as e:x=e;time.sleep(1)
 raise x
def get(u,n=25):
 for i in range(n):
  try:return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40).read()
  except urllib.error.HTTPError as e:
   w=int(e.headers.get('retry-after') or 2)
   if e.code not in(429,503) or i==n-1 or w>60:raise
   time.sleep(w+1+i*.3)
OK=re.compile(r'^(cc0|public domain|pd|cc by(-sa)? \d)',re.I)
def search(q):
 # "Category:..." હોય તો Commons ની તે શ્રેણીમાંથી, "Wiki:..." હોય તો અંગ્રેજી Wikipedia ના તે લેખમાંથી, નહીં તો શોધ
 g=dict(generator='categorymembers',gcmtitle=q,gcmtype='file',gcmlimit=60) if q.startswith('Category:') else dict(generator='images',titles=q[5:],gimlimit=60) if q.startswith('Wiki:') else dict(generator='search',gsrsearch=q+' filetype:bitmap',gsrnamespace=6,gsrlimit=20)
 host='en.wikipedia.org' if q.startswith('Wiki:') else 'commons.wikimedia.org';o=[]
 for t in range(5):
  d=json.loads(get(f'https://{host}/w/api.php?'+urllib.parse.urlencode(dict(action='query',format='json',prop='imageinfo',iiprop='url|size|mime|extmetadata',iiurlwidth=1280,**g))))
  if 'error' not in d:break
  time.sleep(4+3*t)
 else:print('busy',q);return o
 for g in sorted(d.get('query',{}).get('pages',{}).values(),key=lambda g:g.get('index',0)):
  i=(g.get('imageinfo') or [None])[0]
  if not i:continue
  m=i.get('extmetadata',{});L=m.get('LicenseShortName',{}).get('value','');a=re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',m.get('Artist',{}).get('value','')))).strip()
  if i['mime']=='image/jpeg' and i['width']>=900 and 1.1<i['width']/i['height']<2.4 and OK.match(L):o.append(dict(title=g['title'][5:],lic=L,by=a[:40],src='Wikimedia Commons',url=i.get('thumburl') or i['url'],page=i['descriptionurl']))
 return o[:12]
if __name__=='__main__':
 mode,o=sys.argv[1:3];os.makedirs(o,exist_ok=True);A=dict(z.split('=',1) for z in sys.argv[3:]);C=f'{o}/cand.json';D=json.load(open(C)) if os.path.exists(C) else {}
 if mode=='search':
  rows=[]
  for k,q in A.items():
   D[k]=search(q);T=[]
   for j,c in enumerate(D[k]):
    f=f'{o}/{k}-c{j}.jpg'
    try:open(f,'wb').write(pic(c['url']));im=cv2.imread(f)
    except Exception as e:print(k,j,'no',str(e)[:30]);im=None
    time.sleep(.5)
    if im is None:T.append(np.zeros((200,300,3),np.uint8));continue
    im=cv2.resize(im,(300,int(300*im.shape[0]/im.shape[1])))[:200];t=np.full((200,300,3),40,np.uint8);t[:im.shape[0]]=im;cv2.putText(t,f'{k}={j}',(6,28),0,.9,(0,0,0),5);cv2.putText(t,f'{k}={j}',(6,28),0,.9,(0,255,255),2);T.append(t);print(k,j,c['title'],'|',c['lic'],'|',c['by'])
   T+=[np.zeros((200,300,3),np.uint8)]*(12-len(T));rows.append(np.hstack(T))
  json.dump(D,open(C,'w'),ensure_ascii=False)
  for i in range(0,len(rows),5):cv2.imwrite(f'{o}/sheet-{int(time.time())%10000}-{i//5}.jpg',np.vstack(rows[i:i+5]))
 else:
  R=json.load(open(f'{o}/photos.json')) if os.path.exists(f'{o}/photos.json') else {}
  for k,j in A.items():
   j,_,cap=j.partition(':');cap,_,note=cap.partition('|');c=D[k][int(j)];im=cv2.imread(f'{o}/{k}-c{j}.jpg');cv2.imwrite(f'{o}/{k}.jpg',im,[1,90]);by=c['by'] or c['src'];R[k]=dict(file=k+'.jpg',cap=cap,note=note,credit=f"{by}, {c['lic']}",page=c['page'])
  json.dump(R,open(f'{o}/photos.json','w'),ensure_ascii=False,indent=1);print(json.dumps(R,ensure_ascii=False))
