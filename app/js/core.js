// સામાન્ય સાધનો: સંગ્રહ, તારીખ, આઇકન, પ્રશ્ન બનાવનાર
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>/^https:\/\//.test(u)?esc(u):'#home';
const KEY='sarthi-current-v1';
const blank=()=>({act:{},tests:[],right:{},wrong:{},saved:[],cards:{},plan:{subs:[],week:{},done:{}},exam:{name:'',date:''},set:{fest:'on',theme:'auto',fs:16,timer:true,neg:true},stars:{},qual:'',focus:{},yatra:{at:0,log:{}},seen:{},syl:{},prep:'',run:null});
let S=blank();
const merge=o=>{const b=blank();for(const k in b)if(o&&o[k]!=null&&typeof o[k]===typeof b[k]||k==='run'&&o?.run)b[k]=(k==='set'||k==='plan'||k==='exam'||k==='yatra')?{...b[k],...o[k]}:o[k];return b};
try{S=merge(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const p2=n=>String(n).padStart(2,'0');
const iso=(d=new Date())=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const day=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const MON='જાન્યુઆરી ફેબ્રુઆરી માર્ચ એપ્રિલ મે જૂન જુલાઈ ઓગસ્ટ સપ્ટેમ્બર ઓક્ટોબર નવેમ્બર ડિસેમ્બર'.split(' '), DAY='રવિ સોમ મંગળ બુધ ગુરુ શુક્ર શનિ'.split(' ');
const gd=(s,y=1)=>{const d=day(s);return d.getDate()+' '+MON[d.getMonth()]+(y?' '+d.getFullYear():'')};
const left=s=>Math.round((day(s)-day(iso()))/864e5);
const add=(d,n)=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);return x};
const act=k=>{const t=iso();(S.act[t]??={})[k]=1;save()};
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)];
function rng(seed){let h=2166136261;for(const c of String(seed)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h|=0;h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const mix=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)};
const copy=async t=>{try{await navigator.clipboard.writeText(t);toast('કૉપી થયું')}catch(e){ask('આ લખાણ પસંદ કરીને કૉપી કરો',`<textarea readonly rows="5" style="width:100%">${esc(t)}</textarea>`,[['બંધ કરો']])}};
function ask(title,html,btns){const d=$('#dlg');d.innerHTML=`<h3>${esc(title)}</h3><div class="mt">${html}</div><div class="row mt">${btns.map((b,i)=>`<button class="btn ${i?'o':''}" data-i="${i}">${esc(b[0])}</button>`).join('')}</div>`;d.onclick=e=>{const b=e.target.closest('[data-i]');if(b){d.close();btns[b.dataset.i][1]?.()}};d.open||d.showModal()}
const IC={fest:'M4 4c4 4 12 4 16 0M8 6.500v6M16 6.500v6M12 7.500V12M12 12c3 4 4 6 0 9-4-3-3-5 0-9M7 12.500h2v3H7zM15 12.500h2v3h-2z',home:'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',news:'M4 4h13v16H6a2 2 0 0 1-2-2zM17 9h3v9a2 2 0 0 1-2 2M7 8h7M7 12h7M7 16h4',jobs:'M3 8h18v12H3zM9 8V4h6v4M3 13h18',mcq:'M8 6h12M8 12h12M8 18h12M3.5 6h1M3.5 12h1M3.5 18h1',pdf:'M6 2h9l4 4v16H6zM15 2v5h4M12 10v7M9 14l3 3 3-3',find:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5',prefs:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',result:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',games:'M7 8h10a5 5 0 0 1 0 10l-3-3h-4l-3 3A5 5 0 0 1 7 8M8 11v3M6.500 12.500h3M16 12.500h.1',mock:'M12 6a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 10v4l3 2M9 2h6',plan:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M8 15l2 2 5-4',cards:'M3 7h13v13H3zM8 7V3h13v13h-5',fix:'M4 12a8 8 0 1 0 3-6.200M4 4v5h5',stats:'M4 20V11M10 20V4M16 20v-7M21 20H2',focus:'M7 3h10M7 21h10M8 3c0 6 8 6 8 18M16 3c0 6-8 6-8 18',links:'M4 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0M15 5a3 3 0 1 0 6 0 3 3 0 0 0-6 0M15 19a3 3 0 1 0 6 0 3 3 0 0 0-6 0M9.500 10.500l6-4M9.500 13.500l6 4',exams:'M5 3v18M5 4h13l-3 4 3 4H5',video:'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM10 8.500l6 3.500-6 3.500z',story:'M5 3h14v18H5zM9 8h6M9 12h6M2 6v12M22 6v12',yatra:'M4 17a3.500 3.500 0 1 0 7 0 3.500 3.500 0 0 0-7 0M2 12h12l3-5M4 12V6h7v6M7.500 6V2l4 1.500-4 1.500M14 12l6 6',sound:'M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
// ડેટા
const VER='3.2';const D={news:{},daily:[],pdf:{}};
// વચન t મિલિસેકન્ડમાં પૂરું ન થાય કે તૂટે તો d આપે, જેથી કંઈ અટકે નહીં
const soft=(p,t,d)=>Promise.race([Promise.resolve(p).catch(()=>d),new Promise(r=>setTimeout(()=>r(d),t))]);
const nap=t=>new Promise(r=>setTimeout(r,t));
const get=async(u,n=3)=>{for(let i=1;;i++){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),7000+i*4000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw Error(r.status+' '+u);return await r.json()}finally{clearTimeout(t)}}catch(e){if(i>=n||/^404/.test(e.message))throw e;await nap(500*i)}}};
function toQ(line,id,sub,r){const[q,a,b,c,d,e]=line.split('|');const o=mix([a,b,c,d],r||rng(id));return{id,sub,q,o,a:o.indexOf(a),e}}
// રોજના નવા પ્રશ્ન: data/daily.json, નવી તારીખ પહેલાં
const SUBN=id=>id==='ganit'?'ગણિત':id==='reasoning'?'રીઝનિંગ':D.mcq.find(x=>x.id===id)?.name||id;
const dq=(id,x)=>(x.q[id]||[]).map((l,i)=>toQ(l,id+'@'+x.d+'.'+i,SUBN(id)));
const dqAll=id=>D.daily.flatMap(x=>dq(id,x));
const genQ=(id,n)=>{const f=id==='ganit'?mathQ:reasonQ,L=mix(dqAll(id).slice(0,40)).slice(0,Math.ceil(n/2)),s=new Set(L.map(x=>x.id));for(let t=0;L.length<n&&t<2000;t++){const q=f();if(!s.has(q.id)){s.add(q.id);L.push(q)}}return mix(L)};
const bank=id=>{if(id==='ganit'||id==='reasoning')return genQ(id,25);const s=D.mcq.find(x=>x.id===id);return[...s.q.map((l,i)=>toQ(l,id+i,s.name)),...dqAll(id)]};
// x: એક જ પરીક્ષાના ટેકનિકલ વિષય, સામાન્ય રમત અને મોકમાં ન આવે
const allQ=t=>D.mcq.filter(s=>t||!s.x).flatMap(s=>bank(s.id));
const subjects=()=>[...D.mcq.map(s=>({id:s.id,name:s.name,n:s.q.length+D.daily.reduce((a,d)=>a+(d.q[s.id]||[]).length,0),x:s.x})),{id:'ganit',name:'ગણિત',n:25,gen:1},{id:'reasoning',name:'રીઝનિંગ',n:25,gen:1}];
// ગણિત અને રીઝનિંગ: દર વખતે નવી રકમ
const num=(q,a,e,sub,step,suf='',pre='')=>{const s=new Set([a]);const k=[step,-step,2*step,-2*step,3*step,4*step];mix(k).forEach(x=>{if(s.size<4&&a+x>0)s.add(+(a+x).toFixed(2))});let z=5;while(s.size<4)s.add(a+step*z++);const o=mix([...s]);return{id:'g'+q,sub,q,o:o.map(x=>pre+x.toLocaleString('en-IN')+suf),a:o.indexOf(a),e}};
const R=(a,b,s=1)=>a+s*rnd(Math.floor((b-a)/s)+1), gcd=(a,b)=>b?gcd(b,a%b):a;
function mathQ(){const G='ગણિત',f=[
()=>{const p=pick([5,10,12,15,20,25,30,40]),n=R(200,1200,100);return num(`${n} ના ${p}% કેટલા થાય?`,n*p/100,`${n} × ${p} ÷ 100 = ${n*p/100}`,G,n/100)},
()=>{const c=R(200,900,50),p=pick([10,20,30,40]);return num(`એક વસ્તુ ₹${c} માં ખરીદી ${p}% નફાથી વેચવામાં આવે, તો વેચાણ કિંમત કેટલી?`,c*(100+p)/100,`${c} × ${100+p} ÷ 100 = ₹${c*(100+p)/100}`,G,c/10,'','₹')},
()=>{const P=R(1000,9000,500),r=pick([4,5,6,8,10]),t=R(2,5),a=P*r*t/100;return num(`₹${P} નું ${r}% લેખે ${t} વર્ષનું સાદું વ્યાજ કેટલું?`,a,`P × R × N ÷ 100 = ${P} × ${r} × ${t} ÷ 100 = ₹${a}`,G,P*r/200,'','₹')},
()=>{const g=R(2,9),a=g*pick([2,3,5]),b=g*pick([4,7,9]),l=a*b/gcd(a,b);return num(`${a} અને ${b} નો લ.સા.અ. કેટલો?`,l,`ગુ.સા.અ. ${gcd(a,b)} છે. લ.સા.અ. = ${a} × ${b} ÷ ${gcd(a,b)} = ${l}`,G,g)},
()=>{const v=R(36,90,18),m=v*5/18;return num(`${v} કિમી/કલાકની ઝડપ એટલે કેટલા મીટર/સેકન્ડ?`,m,`${v} × 5 ÷ 18 = ${m}`,G,5)},
()=>{const v=R(40,80,5),t=R(2,6);return num(`એક કાર ${v} કિમી/કલાકની ઝડપે ${t} કલાકમાં કેટલું અંતર કાપે?`,v*t,`અંતર = ઝડપ × સમય = ${v} × ${t} = ${v*t} કિમી`,G,v/5*2,' કિમી')},
()=>{const a=pick([[10,15,6],[12,6,4],[20,30,12],[12,24,8],[15,30,10],[20,5,4],[30,45,18]]);return num(`A એક કામ ${a[0]} દિવસમાં અને B ${a[1]} દિવસમાં કરે છે. બંને ભેગા મળી કેટલા દિવસમાં કરશે?`,a[2],`(${a[0]} × ${a[1]}) ÷ (${a[0]} + ${a[1]}) = ${a[2]}`,G,1,' દિવસ')},
()=>{const m=R(20,60),d=pick([2,4,6]),x=[m-2*d,m-d,m,m+d,m+2*d];return num(`${mix(x).join(', ')} ની સરેરાશ કેટલી?`,m,`સરવાળો ${m*5} ÷ 5 = ${m}`,G,d)},
()=>{const x=R(2,5),y=x+R(1,4),k=R(20,90,10),t=k*(x+y);return num(`₹${t} ને ${x}:${y} ના પ્રમાણમાં વહેંચતાં મોટો ભાગ કેટલો?`,k*y,`એક ભાગ = ${t} ÷ ${x+y} = ${k}. મોટો ભાગ = ${k} × ${y} = ₹${k*y}`,G,k,'','₹')},
()=>{const a=R(12,30),b=R(5,11);return num(`લંબચોરસની લંબાઈ ${a} મીટર અને પહોળાઈ ${b} મીટર હોય તો પરિમિતિ કેટલી?`,2*(a+b),`2 × (${a} + ${b}) = ${2*(a+b)} મીટર`,G,2,' મીટર')}];return pick(f)()}
function reasonQ(){const G='રીઝનિંગ',f=[
()=>{const a=R(3,15),d=R(3,12),s=[0,1,2,3,4].map(i=>a+i*d);return num(`શ્રેણી પૂરી કરો: ${s.join(', ')}, ?`,a+5*d,`દરેક વખતે ${d} ઉમેરાય છે.`,G,Math.max(1,Math.round(d/2)))},
()=>{const a=R(1,4),r=pick([2,3]),s=[0,1,2,3].map(i=>a*r**i);return num(`શ્રેણી પૂરી કરો: ${s.join(', ')}, ?`,a*r**4,`દરેક સંખ્યાને ${r} વડે ગુણવામાં આવે છે.`,G,a*r)},
()=>{const n=R(2,8),s=[0,1,2,3,4].map(i=>(n+i)**2);return num(`શ્રેણી પૂરી કરો: ${s.join(', ')}, ?`,(n+5)**2,`${n} થી શરૂ થતી સંખ્યાઓના વર્ગ છે: ${n+5}² = ${(n+5)**2}`,G,n+3)},
()=>{const w=pick(['CAT','PEN','SUN','MAP','BOX','DIG','TOP']),k=R(1,4),sh=(t,n)=>[...t].map(c=>String.fromCharCode((c.charCodeAt(0)-65+n+26)%26+65)).join(''),e=pick(['BAG','FAN','HIT','LOG','RUM']),a=sh(e,k),o=mix([a,sh(e,k+1),sh(e,-k),sh(e,k+2)]);return{id:'g'+w+e+k,sub:G,q:`સાંકેતિક ભાષામાં ${w} = ${sh(w,k)} લખાય, તો ${e} કેવી રીતે લખાય?`,o,a:o.indexOf(a),e:`દરેક અક્ષર ${k} સ્થાન આગળ જાય છે.`}},
()=>{const N=R(30,60),a=R(8,20);return num(`${N} વિદ્યાર્થીની હારમાં રવિ ડાબેથી ${a}મો છે. તે જમણેથી કેટલામો હશે?`,N-a+1,`${N} − ${a} + 1 = ${N-a+1}`,G,1)},
()=>{const t=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]),d=pick(['જમણી','ડાબી']);return num(`મીના ઉત્તર દિશામાં ${t[0]} કિમી ચાલી, પછી ${d} બાજુ વળી ${t[1]} કિમી ચાલી. તે મૂળ સ્થાનથી સીધા કેટલા અંતરે છે?`,t[2],`√(${t[0]}² + ${t[1]}²) = ${t[2]} કિમી`,G,1,' કિમી')},
()=>{const D4=['ઉત્તર','પૂર્વ','દક્ષિણ','પશ્ચિમ'];let k=rnd(4);const s=D4[k],m=[1,2,3].map(()=>{const r=rnd(2);k=(k+(r?1:3))%4;return r?'જમણે':'ડાબે'});return{id:'gd'+s+m,sub:G,q:`એક વ્યક્તિનું મોં ${s} તરફ છે. તે ${m.join(', પછી ')} વળે, તો હવે મોં કઈ દિશામાં છે?`,o:D4,a:k,e:`${s} થી ગણતાં અંતે ${D4[k]} દિશા આવે.`}},
()=>{const a=R(6,14),b=R(3,5);return num(`પિતાની ઉંમર પુત્રની ઉંમર કરતાં ${b} ગણી છે. પુત્ર ${a} વર્ષનો હોય તો બંનેની ઉંમરનો સરવાળો કેટલો?`,a*(b+1),`${a} + ${a*b} = ${a*(b+1)} વર્ષ`,G,a/2%1?2:a/2,' વર્ષ')},
()=>{const h=R(1,11),m=pick([0,30]);let g=Math.abs(30*h-5.5*m);if(g>180)g=360-g;if(!g)return reasonQ();return num(`ઘડિયાળમાં ${h}:${p2(m)} વાગે ત્યારે બે કાંટા વચ્ચે કેટલા અંશનો ખૂણો બને?`,g,`|30 × ${h} − 5.5 × ${m}| પરથી ${g}°`,G,15,'°')}];return pick(f)()}
// શેર: એપમાં ફોનનું શેર મેનુ, વેબસાઇટમાં બ્રાઉઝરનું, બંને ન હોય તો WhatsApp, Telegram અને લિંક કૉપી
const APPURL='https://pkpradipkapadiya-source.github.io/sarthi-current/app/index.html',SIGN='સારથિ કરંટ, Sarthi Digital Classroom';
const SI='<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 2.5 2.8 9.6l7.3 3.3 3.4 7.5zM10.1 12.9 21.500 2.500"/></svg>';
const shb=(k,t='શેર કરો',c='btn o sm')=>`<button class="${c}" data-a="sh" data-k="${esc(k)}">${SI}${t}</button>`;
const goOut=u=>{const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()};
function shareAsk(text,link){ask('મિત્રોને શેર કરો','<p>ક્યાં મોકલવું છે?</p>',[['WhatsApp',()=>goOut('https://wa.me/?text='+encodeURIComponent(text+'\n'+link))],['Telegram',()=>goOut(`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`)],['લિંક કૉપી કરો',()=>copy(link)],['બંધ કરો']])}
async function share(text,hash='',link=APPURL+(hash?'#'+hash:'')){if(self.AndroidApp?.shareText){AndroidApp.shareText(text+'\n'+link);return}
  if(navigator.share&&!self.claude?.use)try{await navigator.share({text:text+'\n'+link});return}catch(e){if(e.name==='AbortError')return}
  shareAsk(text,link)}
