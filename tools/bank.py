"""પ્રશ્ન બેંક અને પરીક્ષાની માહિતી તપાસે, અને રોજના નવા પ્રશ્ન ઉમેરે.
python3 tools/bank.py check [data-folder]
python3 tools/bank.py add DATE FILE [data-folder]
FILE: "#subject-id" લીટી, પછી દરેક લીટી "પ્રશ્ન|સાચો|ખોટો|ખોટો|ખોટો|સમજૂતી"."""
import json,sys,re,os
def load(D,n,d=None):
    f=os.path.join(D,n+'.json');return json.load(open(f,encoding='utf8')) if os.path.exists(f) else d
def norm(q):return re.sub(r"[\W_]+",'',q)
def check(D):
    E=[];mcq,notes,ex,day=load(D,'mcq'),load(D,'notes'),load(D,'exams'),load(D,'daily',[])
    vids=load(D,'videos');ids={s['id'] for s in mcq};seen={}
    def line(l,w):
        p=l.split('|')
        if len(p)!=6 or not all(x.strip() for x in p):E.append(f'{w}: 6 ભાગ નથી: {l[:60]}');return
        if len(set(x.strip() for x in p[1:5]))!=4:E.append(f'{w}: વિકલ્પ સરખા: {l[:60]}')
        if '*' in l:E.append(f'{w}: * છે: {l[:60]}')
        k=norm(p[0])
        if k in seen:E.append(f'{w}: પ્રશ્ન ફરી આવે છે ({seen[k]}): {p[0][:60]}')
        seen[k]=w
    for s in mcq:
        for l in s['q']:line(l,s['id'])
    if len(ids)!=len(mcq):E.append('mcq: id ફરી આવે છે')
    ds=[x['d'] for x in day]
    if ds!=sorted(set(ds),reverse=True):E.append('daily: તારીખ નવી પહેલાં અને એક જ વાર હોવી જોઈએ')
    for x in day:
        for q,L in x['q'].items():
            if q not in ids|{'ganit','reasoning'}:E.append('daily: અજાણ્યો વિષય '+q)
            for l in L:line(l,x['d']+' '+q)
    nid={n['q'] for n in notes}
    for n in notes:
        if n['q'] not in ids|{'ganit','reasoning'}:E.append('notes: પ્રશ્ન વગરનો વિષય '+n['q'])
        if n['v'] and n['v'] not in vids['s']:E.append('notes: અજાણ્યો લેક્ચર વિષય '+n['v'])
        if not n['t'] or any(len(t)!=1 or not t[0] for t in n['t']):E.append('notes: ટોપિક ખોટા '+n['q'])
    if len({e['id'] for e in ex})!=len(ex):E.append('exams: id ફરી આવે છે')
    for e in ex:
        if not re.fullmatch(r'\w+',e['id']):E.append('exams: id ખોટો '+e['id'])
        if not e['u'].startswith('https://'):E.append('exams: લિંક '+e['id'])
        if e['v'] and e['v'] not in vids['e']:E.append(f"exams: અજાણ્યું લેક્ચર ફોલ્ડર {e['v']}")
        if e.get('nw') and not re.fullmatch(r'\d{4}-\d\d-\d\d',e['nw']):E.append('exams: nw '+e['id'])
        for p in e['p']:
            if sum(s[1] for s in p['s'])!=p['m']:E.append(f"exams: {e['id']} ગુણનો સરવાળો {sum(s[1] for s in p['s'])}, જોઈએ {p['m']}")
            for s in p['s']:
                for q in s[2]:
                    if q not in nid|{'ca'}:E.append(f"exams: {e['id']} અજાણ્યો વિષય {q}")
    return E,seen
def main():
    a=sys.argv[1:];D='app/data'
    if a[0]=='check':D=a[1] if len(a)>1 else D
    else:
        date,f=a[1],a[2];D=a[3] if len(a)>3 else D;day=load(D,'daily',[]);x=next((x for x in day if x['d']==date),None)
        if not x:x={'d':date,'q':{}};day.append(x)
        _,seen=check(D);g=None;n=0
        for l in open(f,encoding='utf8'):
            l=l.strip()
            if not l:continue
            if l[0]=='#':g=l[1:].strip();continue
            if norm(l.split('|')[0]) in seen:print('પહેલેથી છે, છોડ્યો:',l[:70]);continue
            x['q'].setdefault(g,[]).append(l);n+=1
        day.sort(key=lambda x:x['d'],reverse=True);json.dump(day,open(D+'/daily.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'));print('ઉમેર્યા',n)
    E,_=check(D);print('\n'.join(E) if E else 'બધું બરાબર');sys.exit(bool(E))
main()
