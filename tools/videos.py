#!/usr/bin/env python3
"""YouTube ચેનલના વિડિયો પરીક્ષા અને વિષય પ્રમાણે ગોઠવી app/data/videos.json બનાવે છે.
વાપરવું: pip install yt-dlp; python3 tools/videos.py app/data/videos.json
જૂની ફાઇલ હોય તો playlist ની માહિતી અને હાથે કરેલા સુધારા (tools/fix.json) સાચવે છે."""
import json, re, subprocess, sys, os
CH = 'https://www.youtube.com/@sarthiacademy/'
EX = [ # નામ, શીર્ષકમાં શું હોય, કઈ playlist
 ('CCE', r'\bCCE\b|\bCCC FREE', r'^CCE'),
 ('પોલીસ (PSI, કોન્સ્ટેબલ)', r'\bPSI\b|\bASI\b|constable|કોન્સ્ટેબલ|પોલીસ|police|\bLRD\b|ખાખી', r'PSI / Const|Police|પોલીસ'),
 ('વાયરલેસ PSI, ટેકનિકલ ઓપરેટર', r'wireless|technical operator', r'wireless'),
 ('પંચાયત (GPSSB)', r'GPSSB|GPSB|પંચાયત|panchayat|junior ?clerk|juniorclerk|જુ ?\. ?ક', r'GPSSB|પંચાયત'),
 ('તલાટી', r'talati|તલાટી', r'^Talati'),
 ('રેવન્યુ તલાટી', r'revenue ?talati|રેવન્યુ તલાટી', r'Revenue|PYQ Marathon'),
 ('ગ્રામ સેવક', r'gram ?sevak|ગ્રામ ?સેવ|ગ્રામા સેવક', r'ગ્રામ સેવક'),
 ('મુખ્ય સેવિકા', r'મુખ્ય ?સેવિકા|mukhya ?sevika', r'સેવિકા'),
 ('FHW, MPHW, SI', r'\bFHW\b|MPHW|sanitary insp', r'FHW'),
 ('સ્ટાફ નર્સ', r'staff ?nurse|સ્ટાફ નર્સ|nursing|નર્સિંગ|GMERS', r'Staff Nurse'),
 ('જુનિયર ફાર્માસિસ્ટ', r'pharmacist|pharmacy|pharmaceu|ફાર્માસિસ્ટ|RRB PHARMA|biphasic', r'pharmacist'),
 ('લેબ ટેકનિશિયન', r'lab(oratory)? ?tech|લેબોરેટરી', r'Lab Tech'),
 ('ફૂડ સેફ્ટી ઓફિસર', r'\bFSO\b|food safety', r'$^'),
 ('TET, TAT', r'\bTET\b|\bTAT\b', r'TET|Pedagogy'),
 ('GPSC, DYSO, STI', r'GPSC|DY\.?SO|\bSTI\b|class 1-2|\bATDO\b|CDPO|Dy\.So', r'DYSO'),
 ('ફોરેસ્ટ', r'forest|ફોરેસ્ટ|વન ?રક્ષક|vanrak|vanpal|વનપાલ|RFO', r'Forest'),
 ('મહાનગરપાલિકા (AMC, SMC, VMC, RMC)', r'\b(AMC|SMC|VMC|RMC|BMC)\b|ahmedabad city', r'^(AMC|SMC|VMC|RMC|Ahmed)'),
 ('હાઈકોર્ટ', r'high ?court|HC assistant|બેલીફ', r'High Court'),
 ('કંડક્ટર (GSRTC)', r'કંડ(ક|ક્)ટર|conductor|GSRTC', r'GSRTC'),
 ('સચિવાલય, સિનિયર ક્લાર્ક, PGVCL', r'sachivalay|સચિવાલય|senior ?clerk|head ?clerk|[PUMD]GVCL', r'$^'),
]
SU = [ # ક્રમ મહત્વનો છે: ચોક્કસ વિષય પહેલાં
 ('નર્સિંગ', r'\bMSN\b|nursing|નર્સિંગ|obstetric|OBG|\bCHN\b|p(a)?ediatric', ''),
 ('ફાર્મસી', r'pharmaceu|pharma juris|pharmacology|pharmacy exam|suspension|microbiolog|pathophysiology|GSSSB PYQ Session|PYQ Most Important Questions.*pharm|pharm.*PYQ Most', ''),
 ('એનાટોમી અને ફિઝિયોલોજી', r'physiology|anatomy|cardiovascular|blood phys', ''),
 ('વાયરલેસ ટેકનિકલ', r'web technology|network security|wireless.*(PYQ|MCQ)|(PYQ|MCQ).*wireless|IMP PYQ', ''),
 ('ખેતી', r'agricultur|કૃષિ|પાક(ના|ો)|બાગાયત|ખાતર|gram ?sevak.*(PYQ|question|પ્રશ્ન|paper|મેગા)|ગ્રામ ?સેવ.*(PYQ|પ્રશ્ન|મેગા|પેપર)', ''),
 ('જાહેર આરોગ્ય', r'આરોગ્ય|ચેપી રોગ|રસી|મચ્છર|મલેરી|\bHIV\b|(MPHW|FHW).*(PYQ|પ્રશ્ન|ફરજો)|પોષણ|સેવિકા.*પ્રશ્ન', ''),
 ('English', r'english|grammar|\btenses?\b|pronoun|idioms?|preposition|article|narration|voices? ?\||vocabulary|para.?jumble|homophone|modal|verbs?\b|અંગ્રેજી|each vs|good +vs|little|error|one word|animal|question tag|degree|noun|conditional|PGVCL', r'English|Pedagogy|Golden'),
 ('ગણિત અને રીઝનિંગ', r'maths? ?(&|and) ?reasoning', ''),
 ('રીઝનિંગ', r'reasoning|રિઝનીંગ|blood relation|દિશા|કેલેન્ડર|\bclock\b|calendar  ?\|', r'^Reasoning'),
 ('ગણિત', r'maths?\b|mathemat|ગણિત|number system|વર્ગ ?|ટકાવારી|percentage|J\.?P\.? Sir', r'ગણિત|Maths'),
 ('પર્યાવરણ', r'environment|પર્યાવરણ|પરિસ્થિતિકીય|જૈવ વિવિ|વન્યજીવ|જંગલ|અભ્યારણ|એસિડ વર્ષા|NGT|forestexam|વનરક્ષક મેગા|ફોરેસ્ટગાર્ડ સ્પેશિયલ', ''),
 ('સામાજિક વિજ્ઞાન', r'સામાજિક વિજ્ઞાન|social science', ''),
 ('બાળ મનોવિજ્ઞાન અને પદ્ધતિશાસ્ત્ર', r'મનોવિજ્ઞાન|growth &|પદ્ધતિશાસ્ત્ર', ''),
 ('કરંટ અફેર્સ', r'current ?(affairs?|news)|કરંટ|વર્તમાન પ્રવાહ|ગુજરાત પાક્ષિક|pakshik|awards and|census|nobel|G-20|FATF|BIMSTEC|relations|UPI|hydrogen|MISHTI|operation dost|hunger index|surajkund|FIFA|શ્રીલંકા|sindhuja|pangolin|mizo|મિઝો|north eastern|bangladesh|necklace|રાષ્ટ્રપતિ|whatsapp username|black soil|સ્વચ્છ સર્વે|ભારત રત્ન|રથયાત્રા', r'^Current|પાક્ષિક'),
 ('બંધારણ', r'બંધારણ|બધારણ|constitution|polity|લોકસભા|નાગરિકત્વ|GPMC|motor vehicle', r'બંધારણ'),
 ('સાંસ્કૃતિક વારસો', r'વારસો|culture|કઠપૂતળી|સ્થાપત્ય|સાંસ્કુતિક|સાંસ્કૃતિક', r'Culture'),
 ('ઇતિહાસ', r'ઇતિહાસ|ઈતિહાસ|history|gandhi|\bINC\b|ઉપનામ', ''),
 ('ભૂગોળ', r'ભૂગોળ|geograph|અક્ષાંશ|ધોરીમાર્ગ', r'Geography'),
 ('અર્થશાસ્ત્ર', r'econom|અર્થશાસ્ત્ર|પંચવર્ષીય', ''),
 ('કમ્પ્યૂટર', r'computer|\bCCC\b(?! FREE)|મેમરી', r'^Computer'),
 ('વિજ્ઞાન', r'વિજ્ઞાન|science|biology|\bcell\b|heart|physics|ન્યૂટન|chemistry|prokary|આવર્ત', ''),
 ('ગુજરાતી', r'ગુજરાતી (ભાષા|વ્યાકરણ|સાહિત્ય|વિષય|વર્ણ|ગદ્યા|100|મેગા|Live|।|by)|ગુજરાતી(ના|માં|ની)|gujarati\s+(by|પત્ર)|^ગુજરાતી|\| *ગુજરાતી *[|।-]|staff nurse \| ગુજરાતી|ગુજરાતી- |ગઘાર્થ|ચર્ચાપત્ર|vaghela sir|વાધેલા|શબ્દભંડોળ|ગુજરાતી \|', ''),
 ('સામાન્ય જ્ઞાન', r'\bGK\b|general knowledge|સામાન્ય જ્ઞાન', ''),
 ('સંસ્કૃત', r'sanskrit', ''),
]
INFO = r'vacanc|જગ્યા|merit|મેરિટ|મેરીટ|syllabus|સિલેબસ|અભ્યાસક્રમ|exam date|તારીખ|document|\bDV\b|result|cut ?off|admit card|call letter|strategy|રણનીતિ|planning|પ્લાનિંગ|guid(e|ance)|માહિતી|test series|ટેસ્ટ સિરીઝ|launch|recruitment|નવી (ભરતી|પોલીસ|બેચ)|batch|બેચ|course|revision plan|update|exam calendar|how to crack|કોણ ફોર્મ|પાસ કરવી|શું તૈયાર|surprise|ભેટ|pattern|new rule|mentorship|તૈયારી|નિયમો|syllbus|exam 20|સપનું|decoded|seminar|સેમિનાર|ખાસ ચર્ચા|ભરતી ક્યારે|અવસર|સારા સમાચાર|new syllabus|offer|registration'
LECT = r'\bMCQs?\b|PYQ|lecture|લેકચર|લેક્ચર|part ?-?|class ?-? ?0?\d|demo|ડેમો|question|પ્રશ્ન|paper|episode|day ?-?\d|lec-|concept|one shot|marathon|mock|final attack|session|revision'
PAPER = r'paper.{0,14}solution|પેપર સોલ્યુશન|exam solution|mock +(test|\d)|મોક ટેસ્ટ|test discussion|talati +2023 practice'
STORY = r'podcast|poadcast|struggle|પ્રેરણાદાયક કહાની|સંઘર્ષ'
def has(p, t): return bool(p) and re.search(p, t, re.I) is not None
def classify(t, pls):
    ex = [n for n, a, b in EX if has(a, t)] or [n for n, a, b in EX if any(has(b, p) for p in pls)]
    if 'રેવન્યુ તલાટી' in ex and 'તલાટી' in ex: ex.remove('તલાટી')
    if 'વાયરલેસ PSI, ટેકનિકલ ઓપરેટર' in ex: ex = ['વાયરલેસ PSI, ટેકનિકલ ઓપરેટર']
    if has(r'nurse|નર્સ', t) and 'પંચાયત (GPSSB)' in ex and not has('GPSSB', t): ex.remove('પંચાયત (GPSSB)')
    if has(r'\b(AMC|SMC|VMC|RMC)\b', t) and not has('GPSSB|પંચાયત', t) and 'પંચાયત (GPSSB)' in ex: ex.remove('પંચાયત (GPSSB)')
    ttl = next((n for n, a, b in SU if has(a, t)), None)
    su = ttl or next((n for n, a, b in SU if any(has(b, p) for p in pls)), None)
    lect, info = has(LECT, t), has(INFO, t)
    if has(STORY, t): su = 'સફળતાની વાત'
    elif has(PAPER, t) and su not in ('English', 'ગણિત', 'ગણિત અને રીઝનિંગ', 'રીઝનિંગ', 'ગુજરાતી', 'ખેતી', 'કમ્પ્યૂટર'): su = 'પેપર સોલ્યુશન'
    elif info and not lect and (not ttl or has(r'vacanc|જગ્યા|merit|મેરિટ|exam date|test series|launch|result|નવી બેચ|\bDV\b', t)): su = 'માર્ગદર્શન અને ભરતી'
    return ex or ['બધી પરીક્ષા માટે'], su or ('માર્ગદર્શન અને ભરતી' if info or has('ભરતી|batch|બેચ', t) else 'અન્ય')
def clean(t):
    t = re.sub(r'#\w+|@ ?Sarthi ?Academy\w*|[\U0001F000-\U0001FAFF\u2190-\u21FF\u2300-\u23FF\u2600-\u27BF\uFE0F\u20E3\u200b]|\bSarthi (Digital Classroom|Academy)\b|❗', ' ', t, flags=re.I)
    t = re.sub(r'["“”]', '', t); t = re.sub(r'\s*[|।]\s*(?=[|।]|$)', ' ', t); t = re.sub(r'\s*[|।]\s*', ' | ', t)
    return re.sub(r'\s+', ' ', t).strip(' |,-\u200d\u200c') or 'વિડિયો'
def ls(u):
    r = subprocess.run(['yt-dlp', '--flat-playlist', '-J', u], capture_output=True, text=True, timeout=400)
    return json.loads(r.stdout)
def build(vids, member, fix):
    out = []; seen = set()
    for e, k in vids:
        if not e or e['id'] in seen: continue
        seen.add(e['id']); t = e['title'] or ''
        if t in ('[Private video]', '[Deleted video]'): continue
        ex, su = classify(t, member.get(e['id'], []))
        f = fix.get(e['id'], {}); 
        if f.get('hide'): continue
        out.append({'id': e['id'], 't': f.get('t') or clean(t), 'e': f.get('e') or ex, 's': f.get('s') or su, **({'d': int(e['duration'])} if e.get('duration') else {}), **({'up': 1} if e.get('live_status') == 'is_upcoming' else {})})
    return out
def main(dst):
    here = os.path.dirname(os.path.abspath(__file__)); fx = os.path.join(here, 'fix.json')
    fix = json.load(open(fx)) if os.path.exists(fx) else {}
    st, vd = ls(CH + 'streams')['entries'], ls(CH + 'videos')['entries']
    member = {}
    for p in ls(CH + 'playlists')['entries']:
        try:
            for v in ls('https://www.youtube.com/playlist?list=' + p['id'])['entries']: member.setdefault(v['id'], []).append(p['title'])
        except Exception as x: print('playlist છૂટી:', p['title'], x, file=sys.stderr)
    save(build([(e, 's') for e in st] + [(e, 'v') for e in vd], member, fix), dst)
def save(L, dst):
    if os.path.exists(dst):
        old = len(json.load(open(dst))['v'])
        if len(L) < old * .9: sys.exit(f'અટકાવ્યું: {old} માંથી ફક્ત {len(L)} વિડિયો મળ્યા')
    if len(L) < 50: sys.exit('બહુ ઓછા વિડિયો મળ્યા')
    es = [n for n, *_ in EX] + ['બધી પરીક્ષા માટે']; ss = [n for n, *_ in SU] + ['પેપર સોલ્યુશન', 'માર્ગદર્શન અને ભરતી', 'સફળતાની વાત', 'અન્ય', 'જૂની માહિતી અને જૂનું કરંટ']
    with open(dst, 'w') as f:
        f.write('{"e":' + json.dumps(es, ensure_ascii=False) + ',\n"s":' + json.dumps(ss, ensure_ascii=False) + ',\n"v":[\n')
        f.write(',\n'.join(json.dumps({**v, 'e': [es.index(x) for x in v['e']], 's': ss.index(v['s'])}, ensure_ascii=False, separators=(',', ':')) for v in L) + '\n]}\n')
    print(len(L), 'વિડિયો ગોઠવ્યા')
if __name__ == '__main__': main(sys.argv[1])
