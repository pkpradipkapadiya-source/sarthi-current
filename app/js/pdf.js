// કેનવાસ પર પાનાં દોરી PDF બનાવે છે, તેથી ગુજરાતી જોડાક્ષર બરાબર છપાય છે
// દેખાવ: સારથિની નોટ્સ. લીલું લહેરિયું મથાળું, પીળી પટ્ટી, રંગીન બોક્સ, પાછળ લોગો
// doc: {title, date, type:'news'|'line'|'mcq', items}
async function makePDF(doc,name){
  const W=1240,H=1754,K=1.25,M=92,R=W-M,CW=R-M,TOP=122,BOT=H-112,B="'Hind Vadodara',sans-serif",T="'Baloo Bhai 2','Hind Vadodara',sans-serif";
  const C={g:'#1b5e20',n:'#0d2a6e',i:'#1a3a8f',p:'#ad1457',o:'#ef6c00',s:'#5d7190',l:'#a7c3dd'},f=(z,b)=>`${b?700:400} ${z}px ${B}`,ft=z=>`700 ${z}px ${T}`;
  await Promise.all([f(25),f(25,1),ft(30)].map(z=>document.fonts.load(z,'ગુજરાતી ક્ષ્મ ₹ Aa1')));
  const lg=new Image();lg.src='img/logo.png';await lg.decode().catch(()=>{});const LR=(lg.naturalWidth/lg.naturalHeight)||2,logo=(X,Y,h)=>{if(lg.naturalWidth)x.drawImage(lg,X,Y,h*LR,h)};
  const pages=[],links=[],PW=Math.round(W*K),PH=Math.round(H*K);let c,x,y,head='',lk;
  const start=()=>{c=document.createElement('canvas');c.width=Math.round(W*K);c.height=Math.round(H*K);x=c.getContext('2d');x.scale(K,K);x.fillStyle='#fffffd';x.fillRect(0,0,W,H);lk=[];
    x.globalAlpha=.09;const h=900/LR;logo(W/2-450,H/2-h/2-20,h);x.globalAlpha=1;
    logo(M,42,54);x.font=f(20);x.fillStyle=C.s;x.fillText(doc.title+' · '+doc.date,M+54*LR+22,80);y=TOP};
  const end=async()=>{x.textAlign='right';x.font=f(20,1);x.fillStyle=C.g;x.fillText(head,R,80);x.textAlign='left';x.fillStyle=C.l;x.fillRect(M,100,CW,1.6);
    x.font=f(18,1);x.letterSpacing='1px';x.fillStyle=C.g;x.fillText('SARTHI',M,H-78);const w=x.measureText('SARTHI ').width;x.fillStyle='#c62828';x.fillText('DIGITAL CLASSROOM',M+w,H-78);x.letterSpacing='0px';x.font=f(17,1);x.fillStyle=C.n;x.fillText('by P.K Sir · 7202906858',M,H-54);lk.push([M,H-98,300,52,'https://wa.me/917202906858']);
    x.font=f(18);x.fillStyle=C.s;x.textAlign='center';x.fillText('GPSC · GSSSB · GPSSB · પોલીસ · TET',W/2+20,H-66);x.beginPath();x.ellipse(R-38,H-72,38,21,0,0,7);x.fillStyle='#fff';x.fill();x.strokeStyle=C.i;x.lineWidth=1.5;x.stroke();x.fillStyle=C.n;x.font=f(20,1);x.fillText(pages.length+1,R-38,H-65);x.textAlign='left';
    links.push(lk);pages.push(new Uint8Array(await(await new Promise(r=>c.toBlob(r,'image/jpeg',.86))).arrayBuffer()));c.width=c.height=0};
  const np=async()=>{await end();start()},room=async h=>{if(y+h>BOT)await np()};
  // આકાર
  const box=(X,Y,w,h,fill,line,r=16,dash=0)=>{x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,r):x.rect(X,Y,w,h);x.fillStyle=fill;x.fill();if(line){x.setLineDash(dash?[8,5]:[]);x.strokeStyle=line;x.lineWidth=1.8;x.stroke();x.setLineDash([])}};
  const yellow=(Y,h)=>{box(M,Y,CW,h,'#fff9c4','#f0b429',12,1);x.save();x.beginPath();x.roundRect?x.roundRect(M,Y,CW,h,12):x.rect(M,Y,CW,h);x.clip();x.fillStyle='#fbc02d';x.fillRect(M,Y,13,h);x.restore()};
  const wavy=(X,Y,w)=>{x.beginPath();for(let k=0;k<=w;k+=2)x.lineTo(X+k,Y+Math.sin(k/3.6)*2.6);x.strokeStyle='#81c784';x.lineWidth=2;x.stroke()};
  const star=(X,Y,r=11)=>{x.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,q=k%2?r*.32:r;x.lineTo(X+Math.sin(a)*q,Y-Math.cos(a)*q)}x.fillStyle=C.o;x.fill()};
  const arrow=(X,Y,col='#e57373')=>{x.beginPath();x.moveTo(X,Y-8);x.lineTo(X+18,Y);x.lineTo(X,Y+8);x.lineTo(X+5,Y);x.fillStyle=col;x.fill()};
  const tape=(t,cx,Y,z=22)=>{x.save();x.font=f(z,1);const w=x.measureText(t).width+44;x.translate(cx,Y);x.rotate(-.022);x.fillStyle='#fff59d';x.fillRect(-w/2,-z,w,z*2);x.setLineDash([6,4]);x.strokeStyle='#f0b429';x.lineWidth=1.6;x.strokeRect(-w/2,-z,w,z*2);x.setLineDash([]);x.fillStyle=C.n;x.textAlign='center';x.fillText(t,0,z*.36);x.restore();return w};
  const tapeW=(t,z=22)=>{x.font=f(z,1);return x.measureText(t).width+44};
  // લખાણ: "શબ્દ:" અને આંકડા ઘાટા
  const NUM=s=>/[0-9₹%]/.test(s||'');
  const words=(t,all)=>{const m=String(t).match(/^[^:?.]{2,38}:(?=\s)/),n=m?m[0].split(' ').length:0;return String(t).split(/\s+/).filter(Boolean).map((s,i,A)=>[s,all||i<n||NUM(s)||NUM(A[i-1])&&NUM(A[i+1])&&s.length<11])};
  const lay=(ws,z,w)=>{const L=[];let l=[],W0=0;x.font=f(z);const sp=x.measureText(' ').width+.5;for(const[s,b]of ws){x.font=f(z,b);const q=x.measureText(s).width;if(l.length&&W0+sp+q>w){L.push({l,w:W0});l=[];W0=0}W0+=(l.length?sp:0)+q;l.push([s,b,q])}if(l.length)L.push({l,w:W0,z:1});L.sp=sp;return L};
  const put=(L,X,Y,z,w,lh,col=C.i,cb=C.n)=>{L.forEach((r,i)=>{let g=L.sp;if(!r.z&&r.l.length>2){const e=(w-r.w)/(r.l.length-1);if(e<L.sp*1.9)g+=e}let px=X;for(const[s,b,q]of r.l){x.font=f(z,b);x.fillStyle=b===2?C.p:b?cb:col;x.fillText(s,px,Y+i*lh+z*.98);px+=q+g}});return Y+L.length*lh};
  const qa=(q,a,w)=>{const o=lay([...words(q),...words(a,1).map(z=>[z[0],2])],25,w);return o.length<2?[o]:[lay(words(q),25,w),lay(words(a,1),25,w)]},qh=o=>o.reduce((a,l)=>a+l.length,0)*LH,qd=(o,X,Y,w)=>{Y=put(o[0],X,Y,25,w,LH);return o[1]?put(o[1],X,Y,25,w,LH,C.p,C.p):Y};
  const LH=37,bl=(A,w)=>A.map(t=>lay(words(t),25,w-30)),bh=A=>A.reduce((a,L)=>a+L.length*LH+5,0),bd=(A,X,Y,w,col)=>{for(const L of A){arrow(X,Y+17,col);Y=put(L,X+30,Y,25,w-30,LH)+5}return Y};
  const sub=(t,X,Y)=>{star(X+11,Y+19);x.font=ft(29);x.fillStyle=C.g;x.fillText(t,X+32,Y+29);x.fillStyle='#81c784';x.fillRect(X+32,Y+40,x.measureText(t).width,1.8);return Y+52};
  const wrapT=(t,z,w)=>{x.font=ft(z);const L=[];let l='';for(const s of t.split(' ')){const n=l?l+' '+s:s;if(l&&x.measureText(n).width>w){L.push(l);l=s}else l=n}L.push(l);return L};
  // ખાલી જગ્યા વધે ત્યાં વિદ્યાર્થીની નોંધ માટે લીટી
  const note=()=>{if(BOT-y<230)return;let q=sub('મારી નોંધ',M,y)+34;x.setLineDash([2,6]);x.strokeStyle='#90a4bf';x.lineWidth=1.5;for(;q<BOT-6;q+=48){x.beginPath();x.moveTo(M,q);x.lineTo(R,q);x.stroke()}x.setLineDash([])};
  // પહેલું પાનું
  const cover=()=>{logo(W/2-90*LR,112,180);y=324;x.font=f(24,1);const a='by P.K Sir  |  ',b='Contact: 7202906858',wa=x.measureText(a).width,X=W/2-(wa+x.measureText(b).width)/2;x.fillStyle=C.n;x.fillText(a,X,y);x.fillStyle='#c62828';x.fillText(b,X+wa,y);lk.push([X,y-26,520,36,'https://wa.me/917202906858']);
    x.textAlign='center';x.font=ft(58);x.fillStyle=C.g;x.fillText(doc.title,W/2,y+76);const w=x.measureText(doc.title).width;x.font=f(29);x.fillStyle=C.i;x.fillText(doc.date,W/2,y+134);x.textAlign='left';wavy(W/2-w/2,y+95,w);tape('GPSC | GSSSB | GPSSB | પોલીસ | TET',W/2,y+180,24);y+=226};
  start();cover();
  if(doc.type==='news'){
    head='સમાચાર';y=sub('મુદ્દાની યાદી',M,y)+6;
    // સૂચિ
    const w1=70,w3=170,w2=CW-w1-w3,hd=()=>{x.fillStyle=C.g;x.fillRect(M,y,CW,44);x.fillStyle='#fff';x.font=f(24,1);x.fillText('ક્રમ',M+12,y+30);x.fillText('મુદ્દો',M+w1+14,y+30);x.fillText('વિભાગ',M+w1+w2+14,y+30);y+=44};hd();
    for(const[i,t]of doc.items.entries()){const L=lay(words(t.title,t.top),24,w2-28),h=L.length*34+14;if(y+h>BOT){await np();hd()}x.fillStyle=i%2?'#e8f5fd':'#fffffd';x.fillRect(M,y,CW,h);put(L,M+w1+14,y+5,24,w2-28,34);x.font=f(24,1);x.fillStyle=C.n;x.textAlign='center';x.fillText(i+1,M+w1/2,y+h/2+8);x.textAlign='left';x.fillStyle=C.p;x.fillText(t.area,M+w1+w2+14,y+h/2+8);x.strokeStyle=C.l;x.lineWidth=1.5;x.strokeRect(M,y,CW,h);x.beginPath();for(const q of[w1,w1+w2]){x.moveTo(M+q,y);x.lineTo(M+q,y+h)}x.stroke();y+=h}
    y+=50;
    for(const[i,t]of doc.items.entries()){
      const tag=t.tag,tw=tapeW(tag),TL=wrapT(t.title,36,CW-86-tw-24),th=Math.max(64,TL.length*48+10),P=bl(t.points,CW-52),ph=bh(P)+34,half=(CW-44)/2,cols=[['વધુ માહિતી',t.info],['સંબંધિત GK',t.gk]].filter(k=>k[1]?.length),cw=cols.length>1?half:CW,CL=cols.map(k=>bl(k[1],cw)),ch=cols.length?Math.max(...CL.map(bh))+66:0;
      const O=(t.line||[]).map(l=>{const m=l.lastIndexOf('?');return qa(l.slice(0,m+1),l.slice(m+1).trim(),CW-100)}),oh=O.length?O.reduce((a,o)=>a+qh(o)+8,0)+74:0;
      const all=th+74+ph+ch+oh;if(y>TOP+10&&y+all>BOT){note();await np()};
      const y0=y;x.beginPath();x.arc(M+33,y+32,33,0,7);x.fillStyle=C.g;x.fill();x.fillStyle='#fff';x.font=ft(28);x.textAlign='center';x.fillText(p2(i+1),M+33,y+42);x.textAlign='left';
      TL.forEach((l,k)=>{x.font=ft(36);x.fillStyle=C.g;x.fillText(l,M+86,y+42+k*48);if(k===TL.length-1)wavy(M+86,y+56+k*48,x.measureText(l).width)});tape(tag,R-tw/2,y0+30);y+=th+8;
      x.font=f(22,1);const aw=x.measureText(t.area).width+26;box(M,y,aw,34,'#f8bbd0',0,8);x.fillStyle='#880e4f';x.fillText(t.area,M+13,y+24);if(t.top){const k='અતિ મહત્વનું',kw=x.measureText(k).width+26;box(M+aw+12,y,kw,34,'#fff176',0,8);x.fillStyle=C.n;x.fillText(k,M+aw+25,y+24)}
      if(t.src){x.font=f(18);const s='સ્ત્રોત: '+t.src,sw=x.measureText(s).width;x.fillStyle=C.s;x.fillText(s,R-sw,y+24);if(/^https:/.test(t.url))lk.push([R-sw,y,sw,34,t.url])}y+=46;
      box(M,y,CW,ph,'#e8f5e9','#66bb6a',18);bd(P,M+26,y+18,CW-52,'#43a047');y+=ph+20;
      if(ch){await room(ch);const y1=y;cols.forEach((k,j)=>{const X=M+j*(half+44);bd(CL[j],X,sub(k[0],X,y1)+4,cw)});y+=ch}
      if(oh){await room(oh);yellow(y,oh);x.font=ft(27);x.fillStyle=C.o;x.fillText('[પરીક્ષા માટે યાદ રાખો]',M+40,y+41);x.fillRect(M+40,y+50,x.measureText('[પરીક્ષા માટે યાદ રાખો]').width,1.8);let q=y+60;for(const o of O){arrow(M+40,q+17);q=qd(o,M+70,q,CW-100)+8}y+=oh}
      y+=50}
    note();
  }
  if(doc.type==='line'){
    head='વન લાઇનર';const X=M+90,w=CW-120,L=doc.items.map(o=>qa(o[0],o[1],w)),hh=o=>qh(o)+20;let i=0;
    while(i<L.length){let h=28,j=i;while(j<L.length&&y+h+hh(L[j])<=BOT)h+=hh(L[j++]);if(j===i){await np();continue}yellow(y,h);let q=y+18;for(;i<j;i++){x.beginPath();x.ellipse(M+52,q+18,25,18,0,0,7);x.fillStyle=C.g;x.fill();x.fillStyle='#fff';x.font=f(21,1);x.textAlign='center';x.fillText(i+1,M+52,q+26);x.textAlign='left';const z=qd(L[i],X,q,w);if(i<j-1){x.setLineDash([7,5]);x.strokeStyle='#f0b429';x.lineWidth=1.4;x.beginPath();x.moveTo(M+30,z+8);x.lineTo(R-20,z+8);x.stroke();x.setLineDash([])}q=z+20}y+=h;if(i<L.length)await np()}
  }
  if(doc.type==='mcq'){
    head='MCQ, સાચો જવાબ ઘાટા અક્ષરે';const g=14,cw=(CW-g*3)/2,iw=cw-32,mk=(q,n)=>{const ql=lay(words(n+'. '+q.q,1),25,iw),op=q.o.map((o,k)=>lay(words(`(${'ABCD'[k]}) ${o}`,k===q.a).map(z=>[z[0],k===q.a]),25,iw)),two=op.every(o=>o.length===1&&o[0].w<iw/2-14);return{ql,op,two,h:ql.length*35+(two?2:op.reduce((a,o)=>a+o.length,0))*35+36}},Q=doc.items.map((q,i)=>mk(q,i+1)),rows=[];for(let i=0;i<Q.length;i+=2)rows.push([Q[i],Q[i+1],Math.max(Q[i].h,Q[i+1]?.h||0)]);let i=0;
    while(i<rows.length){let h=g,j=i;while(j<rows.length&&y+h+rows[j][2]+g<=BOT)h+=rows[j++][2]+g;if(j===i){await np();continue}box(M,y,CW,h,'#fffffd','#388e3c',14);let q=y+g;for(;i<j;i++){rows[i].slice(0,2).forEach((m,k)=>{if(!m)return;const X=M+g+k*(cw+g);box(X,q,cw,rows[i][2],'#fff',C.l,12);let z=put(m.ql,X+16,q+14,25,iw,35)+4;m.op.forEach((o,n)=>{if(m.two)put(o,X+16+(n%2)*iw/2,z+(n>>1)*35,25,iw/2,35);else z=put(o,X+16,z,25,iw,35)})});q+=rows[i][2]+g}y+=h;if(i<rows.length)await np()}
  }
  await end();
  const parts=[],off=[];let len=0;const enc=new TextEncoder(),add=b=>{if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length},obj=(n,b)=>{off[n]=len;add(n+' 0 obj\n');b.forEach(add);add('\nendobj\n')};
  add('%PDF-1.4\n');const n=pages.length,px=v=>(v*595/W).toFixed(1);obj(1,['<</Type/Catalog/Pages 2 0 R>>']);obj(2,[`<</Type/Pages/Count ${n}/Kids[${pages.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`]);
  for(let i=0;i<n;i++){const j=pages[i],a=3+i*3,s='q 595 0 0 842 0 0 cm /I Do Q';
    obj(a,[`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${a+2} 0 R>>>>/Contents ${a+1} 0 R/Annots[${links[i].map(l=>`<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${px(l[0])} ${(842-l[1]*842/H-l[3]*842/H).toFixed(1)} ${px(l[0]+l[2])} ${(842-l[1]*842/H).toFixed(1)}]/A<</S/URI/URI(${encodeURI(decodeURI(l[4])).replace(/[()\\]/g,'\\$&')})>>>>`).join('')}]>>`]);obj(a+1,[`<</Length ${s.length}>>stream\n${s}\nendstream`]);obj(a+2,[`<</Type/XObject/Subtype/Image/Width ${PW}/Height ${PH}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`,j,'\nendstream'])}
  const sx=len,N=3+n*3;add(`xref\n0 ${N}\n0000000000 65535 f \n`);for(let i=1;i<N;i++)add(String(off[i]).padStart(10,'0')+' 00000 n \n');add(`trailer<</Size ${N}/Root 1 0 R>>\nstartxref\n${sx}\n%%EOF`);
  const blob=new Blob(parts,{type:'application/pdf'});
  viewPDF(blob,name.replace(/ /g,'-'),pages);return blob}
// ફોનમાં સાચવો
async function savePDF(blob,name){
  if(self.AndroidApp){const u=new Uint8Array(await blob.arrayBuffer());let t='';for(let i=0;i<u.length;i+=32768)t+=String.fromCharCode.apply(null,u.subarray(i,i+32768));AndroidApp.savePdf(btoa(t),name);return}
  if(self.claude?.use){const d=await claude.use('downloads');if(!d){toast('આ જગ્યાએ ડાઉનલોડ ઉપલબ્ધ નથી');return}try{await d.save({filename:name,data:blob})}catch(e){toast('PDF સાચવી નથી')}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),12e4);toast('PDF ડાઉનલોડ ફોલ્ડરમાં સચવાય છે')}
// એપની અંદર જ PDF ખોલો: બીજી કોઈ એપની જરૂર નહીં
function viewPDF(blob,name,pages){
  document.querySelector('.pv')?.remove();const U=pages.map(j=>URL.createObjectURL(new Blob([j],{type:'image/jpeg'}))),v=document.createElement('div');v.className='pv';v.setAttribute('role','dialog');v.setAttribute('aria-label','PDF');
  const f=(()=>{try{const f=new File([blob],name,{type:'application/pdf'});return!self.AndroidApp&&navigator.canShare?.({files:[f]})&&f}catch(e){}})(),wv=/; wv\)/.test(navigator.userAgent)&&!self.AndroidApp;
  v.innerHTML=`<header><button class="btn o sm" data-p="x">બંધ કરો</button><span>${pages.length} પાનાં</span>${f?'<button class="btn o sm" data-p="s">શેર</button>':''}<button class="btn g sm" data-p="d">ડાઉનલોડ</button></header><div class="pg">${wv?'<p class="pn">અહીંથી ડાઉનલોડ ન થાય તો આ લિંક કોપી કરીને Chrome માં ખોલો. <button class="btn o sm" data-p="c">લિંક કોપી કરો</button></p>':''}${U.map((u,i)=>`<img src="${u}" alt="પાનું ${i+1}">`).join('')}</div>`;
  document.body.append(v);document.body.style.overflow='hidden';history.pushState({pv:1},'');
  const close=()=>{removeEventListener('popstate',close);v.remove();document.body.style.overflow='';U.forEach(u=>URL.revokeObjectURL(u))};addEventListener('popstate',close);
  v.onclick=e=>{const b=e.target.closest('[data-p]')?.dataset.p;if(b)e.stopPropagation();if(b==='x')history.back();if(b==='d')savePDF(blob,name);if(b==='s')navigator.share({files:[f],title:name}).catch(()=>{});if(b==='c'){const l='https://pkpradipkapadiya-source.github.io/sarthi-current/app/index.html#pdf';(navigator.clipboard?.writeText(l)||Promise.reject()).then(()=>toast('લિંક કોપી થઈ')).catch(()=>prompt('આ લિંક કોપી કરો',l))}if(e.target.tagName==='IMG')v.classList.toggle('zm')};v.querySelector('[data-p=x]').focus()}
