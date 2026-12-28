// કેનવાસ પર પાનાં દોરી PDF બનાવે છે, તેથી ગુજરાતી જોડાક્ષર બરાબર છપાય છે
// દેખાવ: સારથિની નોટ્સ. લીલું લહેરિયું મથાળું, પીળી પટ્ટી, રંગીન બોક્સ, પાછળ લોગો
// doc: {title, date, type:'news'|'line'|'mcq', items}
// ફોનમાં મેમરી ઓછી હોય અને PDF ન બને તો પાનાનું માપ નાનું કરીને ફરી બનાવે
async function makePDF(doc,name){const L=(navigator.deviceMemory||4)<=2?[1,.8,.62]:[1.25,1,.8,.62];for(let i=0;;i++)try{return await buildPDF(doc,name,L[i])}catch(e){console.warn('PDF',L[i],e);if(i===L.length-1)throw e;await nap(400)}}
async function buildPDF(doc,name,K){
  const W=1240,H=1754,M=92,R=W-M,CW=R-M,TOP=122,BOT=H-112,B="'Hind Vadodara',sans-serif",T="'Baloo Bhai 2','Hind Vadodara',sans-serif";
  const C={g:'#0b3d91',n:'#0d2a6e',i:'#1a3a8f',p:'#ad1457',o:'#ef6c00',s:'#5d7190',l:'#a7c3dd'},f=(z,b)=>`${b?700:400} ${z}px ${B}`,ft=z=>`700 ${z}px ${T}`;
  await Promise.all([f(25),f(25,1),ft(30)].map(z=>soft(document.fonts.load(z,'ગુજરાતી ક્ષ્મ ₹ Aa1'),7000)));
  // કેનવાસનું JPEG: બ્રાઉઝર જવાબ ન આપે તો બીજી રીતે
  const jpg=async(c,q)=>{const b=await soft(new Promise(r=>c.toBlob(r,'image/jpeg',q)),9000,null);if(b&&b.size>2000)try{return new Uint8Array(await b.arrayBuffer())}catch(e){}const u=c.toDataURL('image/jpeg',q),t=u.startsWith('data:image/jpeg')?atob(u.split(',')[1]):'';if(t.length<2000)throw Error('canvas');return Uint8Array.from(t,z=>z.charCodeAt(0))};
  const lg=new Image();lg.src='img/logo.png';await soft(lg.decode(),5000);const LR=(lg.naturalWidth/lg.naturalHeight)||2,logo=(X,Y,h)=>{if(lg.naturalWidth)x.drawImage(lg,X,Y,h*LR,h)};
  const PI2={};if(doc.type==='news')await Promise.all(doc.items.filter(t=>t.img).map(async t=>{const i=new Image();i.src='img/news/'+t.img.f;if(await soft(i.decode().then(()=>1),8000,0)===1&&i.naturalWidth)PI2[t.img.f]=i}));
  const pages=[],links=[],PW=Math.round(W*K),PH=Math.round(H*K);let c,x,y,head='',lk;
  const start=()=>{c=document.createElement('canvas');c.width=Math.round(W*K);c.height=Math.round(H*K);x=c.getContext('2d');if(!x)throw Error('canvas');x.scale(K,K);x.fillStyle='#fffffd';x.fillRect(0,0,W,H);lk=[];
    x.globalAlpha=.09;const h=900/LR;logo(W/2-450,H/2-h/2-20,h);x.globalAlpha=1;
    logo(M,42,54);x.font=f(20);x.fillStyle=C.s;x.fillText(doc.title+' · '+doc.date,M+54*LR+22,80);y=TOP};
  const end=async()=>{x.textAlign='right';x.font=f(20,1);x.fillStyle=C.g;x.fillText(head,R,80);x.textAlign='left';x.fillStyle=C.l;x.fillRect(M,100,CW,1.6);
    x.font=f(18,1);x.letterSpacing='1px';x.fillStyle=C.g;x.fillText('SARTHI',M,H-78);const w=x.measureText('SARTHI ').width;x.fillStyle='#c62828';x.fillText('DIGITAL CLASSROOM',M+w,H-78);x.letterSpacing='0px';x.font=f(17,1);x.fillStyle=C.n;x.fillText('by P.K Sir · 7202906858',M,H-54);lk.push([M,H-98,300,52,'https://wa.me/917202906858']);
    x.font=f(18);x.fillStyle=C.s;x.textAlign='center';x.fillText('GPSC · GSSSB · GPSSB · પોલીસ · TET',W/2+20,H-66);x.beginPath();x.ellipse(R-38,H-72,38,21,0,0,7);x.fillStyle='#fff';x.fill();x.strokeStyle=C.i;x.lineWidth=1.5;x.stroke();x.fillStyle=C.n;x.font=f(20,1);x.fillText(pages.length+1,R-38,H-65);x.textAlign='left';
    pages.push(await jpg(c,.86));links.push(lk);c.width=c.height=0};
  const np=async()=>{await end();start()},room=async h=>{if(y+h>BOT)await np()};
  // આકાર
  const box=(X,Y,w,h,fill,line,r=16,dash=0)=>{x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,r):x.rect(X,Y,w,h);x.fillStyle=fill;x.fill();if(line){x.setLineDash(dash?[8,5]:[]);x.strokeStyle=line;x.lineWidth=1.8;x.stroke();x.setLineDash([])}};
  const yellow=(Y,h)=>{box(M,Y,CW,h,'#fff9c4','#f0b429',12,1);x.save();x.beginPath();x.roundRect?x.roundRect(M,Y,CW,h,12):x.rect(M,Y,CW,h);x.clip();x.fillStyle='#fbc02d';x.fillRect(M,Y,13,h);x.restore()};
  const wavy=(X,Y,w)=>{x.beginPath();for(let k=0;k<=w;k+=2)x.lineTo(X+k,Y+Math.sin(k/3.6)*2.6);x.strokeStyle='#7fb3ef';x.lineWidth=2;x.stroke()};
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
  const sub=(t,X,Y)=>{star(X+11,Y+19);x.font=ft(29);x.fillStyle=C.g;x.fillText(t,X+32,Y+29);x.fillStyle='#7fb3ef';x.fillRect(X+32,Y+40,x.measureText(t).width,1.8);return Y+52};
  const wrapT=(t,z,w)=>{x.font=ft(z);const L=[];let l='';for(const s of t.split(' ')){const n=l?l+' '+s:s;if(l&&x.measureText(n).width>w){L.push(l);l=s}else l=n}L.push(l);return L};
  // ખાલી જગ્યામાં રમત અને રિવિઝન. દરેક વિભાગ એક PDF માં એક જ વાર, જેટલી જગ્યા હોય તે પ્રમાણે
  const Fu=doc.fun||{},AC={'ગુજરાત':'#1565c0','ભારત':'#d8590a','વિશ્વ':'#6a1b9a'},done={};let sd=[...(doc.date+doc.title)].reduce((a,c)=>(a*31+c.codePointAt(0))>>>0,7);
  const rn=n=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return Math.floor(sd/4294967296*n)},mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rn(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
  const fit=(t,X,Y,z,w,b,col,al='left',mn=15)=>{x.font=f(z,b);while(z>mn&&x.measureText(t).width>w)x.font=f(--z,b);if(x.measureText(t).width>w){while(t.length>4&&x.measureText(t+'…').width>w)t=t.slice(0,-1);t=t.trim()+'…'}x.fillStyle=col;x.textAlign=al;x.fillText(t,X,Y);x.textAlign='left'};
  const flip=(t,Y)=>{x.save();x.translate(W/2,Y);x.rotate(Math.PI);x.textAlign='center';let z=18;x.font=f(z);while(z>12&&x.measureText(t).width>CW-30)x.font=f(--z);x.fillStyle=C.s;x.fillText(t,0,6);x.restore()};
  const QA=(Fu.qa||[]).filter(q=>q[0]&&q[1]),cut=s=>s.match(/(?:[ક-હ]\u0ACD)*[ક-હ][\u0A81-\u0A83\u0ABC\u0ABE-\u0ACD]*|[અ-ઔ][\u0A81-\u0A83]*/g)||[];
  // દરેક: જગ્યા s મળે તો ઊંચાઈ આપે, નહીં તો 0; પછી દોરે
  const FN={
    tree:[s=>{const n=Math.min((Fu.tree||[]).length,Math.floor((s-84)/47));return n>=5?84+n*47:0},(h,s)=>{let T=Fu.tree.map((t,i)=>({...t,i}));const n=Math.round((h-84)/47);if(T.length>n)T=[...T].sort((a,b)=>(b.top||0)-(a.top||0)||a.i-b.i).slice(0,n);const G=Object.keys(AC).map(a=>[a,T.filter(t=>t.a===a).sort((p,q)=>p.i-q.i)]).filter(g=>g[1].length);
      let q=sub('સ્મૃતિ નકશો: '+(Fu.tree.length>n?'મહત્વના મુદ્દા':'આખો દિવસ એક નજરે'),M,y)+14;const cy=q+n*47/2,rx=M+76;let r=q;
      for(const[a,L]of G){const gy=r+L.length*47/2,px=M+200,pw=130;x.lineWidth=5;x.strokeStyle=AC[a];x.beginPath();x.moveTo(rx+60,cy);x.bezierCurveTo(rx+110,cy,px-50,gy,px,gy);x.stroke();
        L.forEach((t,k)=>{const ly=r+k*47+23;x.lineWidth=2.2;x.beginPath();x.moveTo(px+pw,gy);x.bezierCurveTo(px+pw+40,gy,px+pw+22,ly,px+pw+66,ly);x.stroke();x.beginPath();x.arc(px+pw+70,ly,5,0,7);x.fillStyle=AC[a];x.fill();const X=px+pw+86,w=R-X;x.font=f(24,1);const aw=Math.min(x.measureText(t.k).width,w*.4);fit(t.k,X,ly+8,24,w*.4,1,C.p);fit(t.t,X+aw+14,ly+7,20,w-aw-14,0,C.i)});
        box(px,gy-24,pw,48,AC[a],0,24);fit(a,px+pw/2,gy+8,24,pw-16,1,'#fff','center');r+=L.length*47}
      x.beginPath();x.arc(rx,cy,66,0,7);x.fillStyle=C.g;x.fill();x.lineWidth=5;x.strokeStyle='#fbc02d';x.stroke();const D=doc.date.split(' ');fit(D[0],rx,cy+4,46,100,1,'#fff','center');fit(D.slice(1,2).join(' ')||'',rx,cy+34,21,110,1,'#fff59d','center')}],
    num:[s=>{const N=FN.nl(),r=Math.min(2,Math.floor(N.length/3),Math.floor((s-58)/160));return r>0?58+r*160:0},h=>{const N=FN.nl().slice(0,Math.round((h-58)/160)*3),w=(CW-36)/3,P=[['#e9f2fd','#1e88e5'],['#fff3e0','#fb8c00'],['#e3f2fd','#1e88e5']];let q=sub('આંકડા બોલે છે',M,y)+6;N.forEach((o,i)=>{const X=M+(i%3)*(w+18),Y=q+Math.floor(i/3)*160,c=P[(i+Math.floor(i/3))%3];box(X,Y,w,146,c[0],c[1],18);fit(o[1],X+w/2,Y+52,44,w-28,1,c[1]==='#fb8c00'?'#b85c00':c[1]==='#1e88e5'?C.g:'#0d47a1','center',20);let L=lay(words(o[0]),19,w-30);let z=19;while(L.length>3&&z>14)L=lay(words(o[0]),--z,w-30);L.slice(0,3).forEach((r,k)=>{x.font=f(z);const t=r.l.map(m=>m[0]).join(' ');x.fillStyle=C.i;x.textAlign='center';x.fillText(t,X+w/2,Y+84+k*24);x.textAlign='left'})})}],
    days:[()=>{const A=(Fu.days||[]).map(d=>lay(words(d[0]+': '+d[1]),25,CW-92));return A.length?58+A.reduce((a,L)=>a+L.length*LH+10,0)+26:0},h=>{const A=Fu.days.map(d=>lay(words(d[0]+': '+d[1]),25,CW-92));let q=sub('ઇતિહાસમાં આ જ તારીખે',M,y)+4;box(M,q,CW,h-62,'#f3e8fb','#a56cc9',18);q+=12;x.fillStyle='#c9a3df';x.fillRect(M+31,q+18,3,h-62-60);for(const L of A){x.beginPath();x.arc(M+32,q+19,9,0,7);x.fillStyle='#7b1fa2';x.fill();x.lineWidth=3;x.strokeStyle='#fff';x.stroke();q=put(L,M+62,q,25,CW-92,LH)+10}}],
    prev:[s=>{const A=FN.pl(s);return A.length>1?58+A.reduce((a,o)=>a+qh(o)+8,0)+26:0},(h,s)=>{const A=FN.pl(s);let q=sub('ગઈકાલનું યાદ છે? '+(Fu.pd||''),M,y)+4;box(M,q,CW,h-62,'#e6f2fd','#64a8e0',18);q+=12;for(const o of A){arrow(M+24,q+17,'#1e88e5');q=qd(o,M+54,q,CW-84)+8}}],
    match:[s=>FN.ml().length===5&&s>=430?430:0,()=>{const A=FN.ml(),B=mix(A.map((_,i)=>i)),l=690,r=CW-l-90;let q=sub('જોડકાં જોડો',M,y)+6;A.forEach((o,i)=>{const Y=q+i*64;box(M,Y,l,54,'#fffde7','#f0b429',12);fit((i+1)+'.  '+o[0],M+16,Y+35,23,l-30,0,C.n);x.fillStyle=C.o;for(const X of[M+l+14,M+l+76]){x.beginPath();x.arc(X,Y+27,6,0,7);x.fill()}box(M+l+90,Y,r,54,'#e9f2fd','#64a5ee',12);fit('ABCDE'[i]+'.  '+A[B[i]][1],M+l+106,Y+35,23,r-30,1,C.g)});flip('જવાબ:  '+A.map((_,i)=>(i+1)+' '+'ABCDE'[B.indexOf(i)]).join('   '),q+5*64+18)}],
    word:[s=>FN.wl().length>=4&&s>=560?560:0,()=>{const L=FN.wl().slice(0,6),n=9,z=50,g=Array.from({length:n},()=>Array(n).fill('')),pl=[];for(const o of L){let ok=0;for(let t=0;t<300&&!ok;t++){const v=rn(2),a=rn(n),b=rn(n-o.c.length+1),P=o.c.map((c,k)=>v?[b+k,a,c]:[a,b+k,c]);if(P.every(([r,c,h])=>!g[r][c]||g[r][c]===h)){P.forEach(([r,c,h])=>g[r][c]=h);ok=1}}if(ok)pl.push(o)}
      const pool=[...new Set(L.flatMap(o=>o.c).concat('ક મા ત રી ન પ સ વિ લ ગો દ યા બ'.split(' ')))];let q=sub('શબ્દ શોધ: જવાબ ખાનામાં છુપાયા છે',M,y)+8;box(M,q,n*z,n*z,'#fffde7','#f0b429',10);x.strokeStyle='#f3d98a';x.lineWidth=1.2;for(let k=1;k<n;k++){x.beginPath();x.moveTo(M+k*z,q);x.lineTo(M+k*z,q+n*z);x.moveTo(M,q+k*z);x.lineTo(M+n*z,q+k*z);x.stroke()}
      for(let r=0;r<n;r++)for(let c=0;c<n;c++)fit(g[r][c]||pool[rn(pool.length)],M+c*z+z/2,q+r*z+34,25,z-6,1,C.n,'center',12);
      let Y=q+2;const X=M+n*z+34,w=R-X;pl.forEach((o,i)=>{const t=lay(words((i+1)+'. '+o.q),22,w);if(Y+t.length*32<=q+n*z+4)Y=put(t,X,Y,22,w,32)+10});flip('જવાબ:  '+pl.map((o,i)=>(i+1)+'. '+o.c.join('')).join('   '),q+n*z+20)}],
    nl:()=>QA.filter(q=>/[0-9]/.test(q[1])&&q[1].length<=17),
    ml:()=>{const s=new Set(),A=QA.filter(q=>q[0].length<=72&&q[1].length<=24&&!s.has(q[1])&&s.add(q[1]));return A.filter((_,i)=>A.length<9||i%2===0).slice(0,5)},
    wl:()=>{const s=new Set();return QA.map(q=>({q:q[0],c:cut(q[1]),a:q[1]})).filter(o=>/^[\u0A80-\u0AFF]+$/.test(o.a)&&o.c.join('')===o.a&&o.c.length>=3&&o.c.length<=8&&!s.has(o.a)&&s.add(o.a))},
    pl:s=>{const A=[];let h=84;for(const p of(Fu.prev||[]).slice(0,14)){const o=qa(p[0],p[1],CW-84);if(h+qh(o)+8>s)break;h+=qh(o)+8;A.push(o)}return A}};
  const note=last=>{for(const k of last==='line'?['word','days','match','prev','num']:last==='mcq'?['match','days','prev','word','num']:last?['tree','num','word','days','match','prev']:['num','days','prev','match','word']){if(done[k])continue;const s=BOT-y,h=FN[k][0](s);if(h&&h<=s){done[k]=1;const Y0=y;try{FN[k][1](h,s)}catch(e){console.warn(k,e)}y=Y0+h+26}}};
  // સારથિ એપની જાહેરાત: વચ્ચે નાની પટ્ટી, છેલ્લે એક પાનું
  const Ad=doc.ads,svgImg=async(h,w,hh)=>{const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(h.replace('<svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${hh}"`));if(await soft(i.decode().then(()=>1),4000,0)!==1)throw Error('svg');return i};
  let adN=0,adP=-9;const strip=()=>{const s=BOT-y;if(!Ad||adN>=Ad.strips.length||s<100||s>330||pages.length-adP<3)return;const a=Ad.strips[adN++];adP=pages.length;const Y=BOT-86,g=x.createLinearGradient(M,0,R,0);g.addColorStop(0,'#0a2458');g.addColorStop(1,'#1565c0');box(M,Y,CW,84,g,0,18);box(M+12,Y+11,54*LR+18,62,'#fff',0,12);logo(M+21,Y+15,54);const X=M+54*LR+48;x.font=ft(30);x.fillStyle='#fff';x.fillText(a[0],X,Y+40);fit(a[1],X,Y+68,20,R-X-250,0,'#dbe9fb');box(R-232,Y+14,216,56,'#fbc02d',0,28);x.font=ft(25);x.fillStyle='#2b1a00';x.textAlign='center';x.fillText('એપ ડાઉનલોડ કરો',R-124,Y+50);x.textAlign='left';lk.push([M,Y,CW,84,Ad.url])};
  const adPage=async()=>{start();const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a2458');g.addColorStop(.62,'#0c4a9e');g.addColorStop(1,'#1976d2');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.drawImage(await svgImg(Fest.garland('mor'),W,74),0,0);x.drawImage(await svgImg(Fest.bird('mor').replace('viewBox="0 0 400 350"','viewBox="-24 0 448 350"'),600,469),W-606,112);
    box(M,112,140*LR+44,166,'#fff',0,26);logo(M+22,125,140);x.fillStyle='#fbc02d';x.font=ft(60);x.fillText('તમારી પરીક્ષા કઈ છે?',M,374);x.fillStyle='#fff';x.font=ft(45);x.fillText('શ્રેષ્ઠ તૈયારી માટે',M,440);x.fillText('સારથિ એપ ડાઉનલોડ કરો',M,500);
    const w3=(CW-32)/3,PC=['#d81b60','#1565c0','#ef6c00','#1565c0','#6a1b9a','#0277bd'],E=Ad.exams.slice(0,18);E.forEach((t,i)=>{const X=M+(i%3)*(w3+16),Y=590+Math.floor(i/3)*72;box(X,Y,w3,60,'#fff',0,30);x.beginPath();x.arc(X+32,Y+30,13,0,7);x.fillStyle=PC[(i+Math.floor(i/3))%6];x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(X+26,Y+30);x.lineTo(X+30,Y+35);x.lineTo(X+38,Y+25);x.stroke();x.lineCap='butt';fit(t,X+58,Y+39,27,w3-76,1,C.n)});
    const F=Ad.features,Yf=590+Math.ceil(E.length/3)*72+46;x.font=ft(36);x.fillStyle='#fbc02d';x.fillText('એપમાં શું મળશે',M,Yf);const wf=(CW-5*14)/6;for(const[i,a]of F.entries()){const X=M+i*(wf+14);box(X,Yf+20,wf,150,'#ffffff1f','#ffffff66',22);x.drawImage(await svgImg('<svg viewBox="0 0 62 62">'+PI[a[0]]+'</svg>',160,160),X+wf/2-42,Yf+28,84,84);fit(a[1],X+wf/2,Yf+150,22,wf-14,1,'#fff','center')}
    const Y=1284;box(M,Y,CW,372,'#fbc02d',0,34);box(M+28,Y+28,316,316,'#fff',0,22);const qr=new Image();qr.src='img/qr-app.png';if(await soft(qr.decode().then(()=>1),5000,0)!==1)throw Error('qr');x.imageSmoothingEnabled=false;x.drawImage(qr,M+38,Y+38,296,296);x.imageSmoothingEnabled=true;
    const X=M+384;x.fillStyle='#2b1a00';x.font=ft(46);x.fillText('હમણાં જ ડાઉનલોડ કરો',X,Y+72);['QR સ્કેન કરો, અથવા આ પાના પર ટેપ કરો','Sarthi Digital Classroom એપ ઇન્સ્ટોલ કરો','તમારી પરીક્ષા પસંદ કરી તૈયારી શરૂ કરો'].forEach((t,i)=>{const q=Y+122+i*52;x.beginPath();x.arc(X+19,q-9,19,0,7);x.fillStyle='#0a2458';x.fill();fit(String(i+1),X+19,q,23,30,1,'#fff','center');fit(t,X+52,q,26,CW-384-80,0,'#2b1a00')});box(X,Y+268,CW-384-30,72,'#0a2458',0,36);fit('વધુ માહિતી: 7202906858',X+(CW-414)/2,Y+314,31,CW-450,1,'#fff','center');
    pages.push(await jpg(c,.9));links.push([[0,0,W,Y+258,Ad.url],[M,Y+258,CW,114,'https://wa.me/917202906858']]);c.width=c.height=0};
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
      const tag=t.tag,tw=tapeW(tag),TL=wrapT(t.title,36,CW-86-tw-24),th=Math.max(64,TL.length*48+10),im=t.img&&PI2[t.img.f],IW=im?372:0,P=bl(t.points,CW-52-IW),ph=Math.max(bh(P)+34,im?222:0),half=(CW-44)/2,cols=[['વધુ માહિતી',t.info],['સંબંધિત GK',t.gk]].filter(k=>k[1]?.length),cw=cols.length>1?half:CW,CL=cols.map(k=>bl(k[1],cw)),ch=cols.length?Math.max(...CL.map(bh))+66:0;
      const O=(t.line||[]).map(l=>{const m=l.lastIndexOf('?');return qa(l.slice(0,m+1),l.slice(m+1).trim(),CW-100)}),oh=O.length?O.reduce((a,o)=>a+qh(o)+8,0)+74:0;
      const all=th+74+ph+ch+oh;if(y>TOP+10&&y+all>BOT){note();strip();await np()};
      const y0=y;x.beginPath();x.arc(M+33,y+32,33,0,7);x.fillStyle=C.g;x.fill();x.fillStyle='#fff';x.font=ft(28);x.textAlign='center';x.fillText(p2(i+1),M+33,y+42);x.textAlign='left';
      TL.forEach((l,k)=>{x.font=ft(36);x.fillStyle=C.g;x.fillText(l,M+86,y+42+k*48);if(k===TL.length-1)wavy(M+86,y+56+k*48,x.measureText(l).width)});tape(tag,R-tw/2,y0+30);y+=th+8;
      x.font=f(22,1);const aw=x.measureText(t.area).width+26;box(M,y,aw,34,'#f8bbd0',0,8);x.fillStyle='#880e4f';x.fillText(t.area,M+13,y+24);if(t.top){const k='અતિ મહત્વનું',kw=x.measureText(k).width+26;box(M+aw+12,y,kw,34,'#fff176',0,8);x.fillStyle=C.n;x.fillText(k,M+aw+25,y+24)}
      y+=46;
      box(M,y,CW,ph,'#e9f2fd','#64a5ee',18);bd(P,M+26,y+18,CW-52-IW,'#1e88e5');if(im){const iw=360,ih=202.5,X=R-iw-10,Y=y+(ph-ih)/2;x.save();x.beginPath();x.roundRect?x.roundRect(X,Y,iw,ih,14):x.rect(X,Y,iw,ih);x.clip();x.drawImage(im,X,Y,iw,ih);const g=x.createLinearGradient(0,Y+ih-62,0,Y+ih);g.addColorStop(0,'#0000');g.addColorStop(1,'#000c');x.fillStyle=g;x.fillRect(X,Y+ih-62,iw,62);x.restore();fit(t.img.cap,X+12,Y+ih-24,19,iw-24,1,'#fff');fit('ફોટો: '+t.img.by,X+12,Y+ih-8,11,iw-24,0,'#ffffffd0','left',9)}y+=ph+20;
      if(ch){await room(ch);const y1=y;cols.forEach((k,j)=>{const X=M+j*(half+44);bd(CL[j],X,sub(k[0],X,y1)+4,cw)});y+=ch}
      if(oh){await room(oh);yellow(y,oh);x.font=ft(27);x.fillStyle=C.o;x.fillText('[પરીક્ષા માટે યાદ રાખો]',M+40,y+41);x.fillRect(M+40,y+50,x.measureText('[પરીક્ષા માટે યાદ રાખો]').width,1.8);let q=y+60;for(const o of O){arrow(M+40,q+17);q=qd(o,M+70,q,CW-100)+8}y+=oh}
      y+=50}
    note(1);
  }
  if(doc.type==='line'){
    head='વન લાઇનર';const X=M+90,w=CW-120,L=doc.items.map(o=>qa(o[0],o[1],w)),hh=o=>qh(o)+20;let i=0;
    while(i<L.length){let h=28,j=i;while(j<L.length&&y+h+hh(L[j])<=BOT)h+=hh(L[j++]);if(j===i){await np();continue}yellow(y,h);let q=y+18;for(;i<j;i++){x.beginPath();x.ellipse(M+52,q+18,25,18,0,0,7);x.fillStyle=C.g;x.fill();x.fillStyle='#fff';x.font=f(21,1);x.textAlign='center';x.fillText(i+1,M+52,q+26);x.textAlign='left';const z=qd(L[i],X,q,w);if(i<j-1){x.setLineDash([7,5]);x.strokeStyle='#f0b429';x.lineWidth=1.4;x.beginPath();x.moveTo(M+30,z+8);x.lineTo(R-20,z+8);x.stroke();x.setLineDash([])}q=z+20}y+=h;if(i<L.length)await np()}
  }
  if(doc.type==='mcq'){
    head='MCQ, સાચો જવાબ ઘાટા અક્ષરે';const g=14,cw=(CW-g*3)/2,iw=cw-32,mk=(q,n)=>{const ql=lay(words(n+'. '+q.q,1),25,iw),op=q.o.map((o,k)=>lay(words(`(${'ABCD'[k]}) ${o}`,k===q.a).map(z=>[z[0],k===q.a]),25,iw)),two=op.every(o=>o.length===1&&o[0].w<iw/2-14);return{ql,op,two,h:ql.length*35+(two?2:op.reduce((a,o)=>a+o.length,0))*35+36}},Q=doc.items.map((q,i)=>mk(q,i+1)),rows=[];for(let i=0;i<Q.length;i+=2)rows.push([Q[i],Q[i+1],Math.max(Q[i].h,Q[i+1]?.h||0)]);let i=0;
    while(i<rows.length){let h=g,j=i;while(j<rows.length&&y+h+rows[j][2]+g<=BOT)h+=rows[j++][2]+g;if(j===i){await np();continue}box(M,y,CW,h,'#fffffd','#1976d2',14);let q=y+g;for(;i<j;i++){rows[i].slice(0,2).forEach((m,k)=>{if(!m)return;const X=M+g+k*(cw+g);box(X,q,cw,rows[i][2],'#fff',C.l,12);let z=put(m.ql,X+16,q+14,25,iw,35)+4;m.op.forEach((o,n)=>{if(m.two)put(o,X+16+(n%2)*iw/2,z+(n>>1)*35,25,iw/2,35);else z=put(o,X+16,z,25,iw,35)})});q+=rows[i][2]+g}y+=h;if(i<rows.length)await np()}
  }
  if(doc.type!=='news'){y+=34;note(doc.type)}
  await end();if(Ad)try{await adPage()}catch(e){console.warn('ad',e);if(c)c.width=c.height=0}
  const parts=[],off=[];let len=0;const enc=new TextEncoder(),add=b=>{if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length},obj=(n,b)=>{off[n]=len;add(n+' 0 obj\n');b.forEach(add);add('\nendobj\n')};
  add('%PDF-1.4\n');add(new Uint8Array([37,226,227,207,211,10]));const n=pages.length,px=v=>(v*595/W).toFixed(1);obj(1,['<</Type/Catalog/Pages 2 0 R>>']);obj(2,[`<</Type/Pages/Count ${n}/Kids[${pages.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`]);
  for(let i=0;i<n;i++){const j=pages[i],a=3+i*3,s='q 595 0 0 842 0 0 cm /I Do Q';
    obj(a,[`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${a+2} 0 R>>>>/Contents ${a+1} 0 R/Annots[${links[i].map(l=>`<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${px(l[0])} ${(842-l[1]*842/H-l[3]*842/H).toFixed(1)} ${px(l[0]+l[2])} ${(842-l[1]*842/H).toFixed(1)}]/A<</S/URI/URI(${encodeURI(decodeURI(l[4])).replace(/[()\\]/g,'\\$&')})>>>>`).join('')}]>>`]);obj(a+1,[`<</Length ${s.length}>>stream\n${s}\nendstream`]);obj(a+2,[`<</Type/XObject/Subtype/Image/Width ${PW}/Height ${PH}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`,j,'\nendstream'])}
  obj(3+n*3,['<</Title(Sarthi Current)/Producer(Sarthi Digital Classroom)>>']);const sx=len,N=4+n*3,id=[...crypto.getRandomValues(new Uint8Array(16))].map(z=>z.toString(16).padStart(2,'0')).join('');add(`xref\n0 ${N}\n0000000000 65535 f \n`);for(let i=1;i<N;i++)add(String(off[i]).padStart(10,'0')+' 00000 n \n');add(`trailer<</Size ${N}/Root 1 0 R/Info ${3+n*3} 0 R/ID[<${id}><${id}>]>>\nstartxref\n${sx}\n%%EOF\n`);
  const blob=new Blob(parts,{type:'application/pdf'});
  const V=[blob,name.replace(/ /g,'-'),pages,links.map(L=>L.map(l=>[l[0]/W*100,l[1]/H*100,l[2]/W*100,l[3]/H*100,l[4]]))];if(pdfTo)pdfTo(V);else viewPDF(...V);return blob}
// ફોનમાં સાચવો
const inApp=()=>!self.AndroidApp&&!self.claude?.use&&/; wv\)|FBAN|FBAV|Instagram|WhatsApp|Line\//i.test(navigator.userAgent);
async function savePDF(blob,name){
  if(inApp()){const l=APPURL+'#pdf';ask('PDF માટે Chrome માં ખોલો','<p>આ એપની અંદરના બ્રાઉઝરમાં PDF ની ફાઇલ બરાબર બનતી નથી. એ જ પાનું Chrome માં ખોલો અને ત્યાંથી ડાઉનલોડ કરો.</p>',[['Chrome માં ખોલો',()=>{location.href='intent://'+l.slice(8).split('#')[0]+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(l)+';end'}],['લિંક કૉપી કરો',()=>copy(l)],['બંધ કરો']]);return}
  if(self.AndroidApp){AndroidApp.savePdf(await b64(blob),name);return}
  if(self.claude?.use){const d=await claude.use('downloads');if(!d){toast('આ જગ્યાએ ડાઉનલોડ ઉપલબ્ધ નથી');return}try{await d.save({filename:name,data:blob})}catch(e){toast('PDF સાચવી નથી')}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new File([blob],name,{type:'application/pdf'}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),18e5);toast('PDF ડાઉનલોડ ફોલ્ડરમાં સચવાય છે')}
// એપની અંદર જ PDF ખોલો: બીજી કોઈ એપની જરૂર નહીં
const b64=async blob=>{const u=new Uint8Array(await blob.arrayBuffer());let t='';for(let i=0;i<u.length;i+=32768)t+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(t)};
async function sharePDF(blob,name,f){
  if(self.AndroidApp?.sharePdf){AndroidApp.sharePdf(await b64(blob),name);return}
  if(f)try{await navigator.share({files:[f],title:name});return}catch(e){if(e.name==='AbortError')return}
  // ફાઇલ સીધી ન જાય ત્યાં એ જ PDF ખોલતી લિંક
  const m=name.match(/^Sarthi-(Current|One-Liner|MCQ)-(\d{4}-\d\d-\d\d)/),k=m&&{Current:'full','One-Liner':'line',MCQ:'mcq'}[m[1]];
  if(!m){ask('આ બ્રાઉઝરમાંથી ફાઇલ સીધી શેર થતી નથી','<p>PDF ડાઉનલોડ કરો અને WhatsApp માં ફાઇલ તરીકે મોકલો.</p>',[['ડાઉનલોડ',()=>savePDF(blob,name)],['બંધ કરો']]);return}
  share(`${gd(m[2])}: ${k==='full'?'કરંટ અફેર્સ':k==='line'?'વન લાઇનર':'MCQ'} PDF\nલિંક ખોલો એટલે PDF તૈયાર મળશે.\n${SIGN}`,`pdf-${m[2]}-${k}`)}
// PDF ફાઇલ સીધી WhatsApp, Telegram વગેરેમાં મોકલો, વચ્ચે PDF ખોલ્યા વગર
let pdfTo=null,pdfLast=null;
async function givePDF(z){const{blob,name}=z;if(self.AndroidApp?.sharePdf){AndroidApp.sharePdf(await b64(blob),name);return}
  let f=null;try{const x=new File([blob],name,{type:'application/pdf'});f=!self.claude?.use&&!self.AndroidApp&&navigator.canShare?.({files:[x]})&&x}catch(e){}
  if(f)try{await navigator.share({files:[f],title:name});return}catch(e){if(e.name==='AbortError')return;if(e.name==='NotAllowedError'&&!z.again){z.again=1;ask('PDF તૈયાર છે','<p>હવે WhatsApp કે Telegram પસંદ કરીને મોકલો.</p>',[['PDF મોકલો',()=>givePDF(z)],['બંધ કરો']]);return}}
  ask('આ બ્રાઉઝરમાંથી ફાઇલ સીધી મોકલાતી નથી','<p>PDF ડાઉનલોડ કરીને ફાઇલ તરીકે મોકલો, અથવા લિંક મોકલો.</p>',[['PDF ડાઉનલોડ કરો',()=>savePDF(blob,name)],['લિંક મોકલો',()=>sharePDF(blob,name)],['બંધ કરો']])}
// PDF બની જાય એટલે પૂછે: શેર, જુઓ કે ડાઉનલોડ
const readyPDF=z=>$('#toast').classList.remove('on')||ask('PDF તૈયાર છે',`<p>${z.pages.length} પાનાં. હવે શું કરવું છે?</p>`,[['શેર કરો',()=>{z.again=0;givePDF(z)}],['PDF જુઓ',()=>viewPDF(z.blob,z.name,z.pages,z.links)],['ડાઉનલોડ કરો',()=>savePDF(z.blob,z.name)],['બંધ કરો']]);
async function madePDF(b){const{k,d}=b.dataset,key=d&&[k,d,D.news[d]?.items.length].join();if(key&&pdfLast?.key===key)return readyPDF(pdfLast);
  if(pdfOn){toast('PDF બની રહી છે, થોડી રાહ જુઓ');return}let z=null;pdfTo=V=>z={key,blob:V[0],name:V[1],pages:V[2],links:V[3]};try{await pdf(b)}finally{pdfTo=null}if(z){pdfLast=z;readyPDF(z)}}
function viewPDF(blob,name,pages,links=[]){
  document.querySelector('.pv')?.remove();const U=pages.map(j=>URL.createObjectURL(new Blob([j],{type:'image/jpeg'}))),v=document.createElement('div');v.className='pv';v.setAttribute('role','dialog');v.setAttribute('aria-label','PDF');
  const f=(()=>{if(self.claude?.use)return;try{const f=new File([blob],name,{type:'application/pdf'});return!self.AndroidApp&&navigator.canShare?.({files:[f]})&&f}catch(e){}})(),wv=/; wv\)/.test(navigator.userAgent)&&!self.AndroidApp;
  v.innerHTML=`<header><button class="btn o sm" data-p="x">બંધ કરો</button><span>${pages.length} પાનાં</span><button class="btn o sm" data-p="d">ડાઉનલોડ</button><button class="btn g sm" data-p="s">${SI}શેર કરો</button></header><div class="pg">${wv?'<p class="pn">અહીંથી ડાઉનલોડ ન થાય તો આ લિંક કોપી કરીને Chrome માં ખોલો. <button class="btn o sm" data-p="c">લિંક કોપી કરો</button></p>':''}${U.map((u,i)=>`<div class="pp"><img src="${u}" alt="પાનું ${i+1}">${(links[i]||[]).map(l=>`<a target="_blank" rel="noopener" href="${esc(l[4])}" aria-label="${/^https:\/\/wa\.me/.test(l[4])?'WhatsApp પર પૂછો':'લિંક ખોલો'}" style="left:${l[0].toFixed(2)}%;top:${l[1].toFixed(2)}%;width:${l[2].toFixed(2)}%;height:${l[3].toFixed(2)}%"></a>`).join('')}</div>`).join('')}</div>`;
  document.body.append(v);document.body.style.overflow='hidden';history.pushState({pv:1},'');
  const close=()=>{removeEventListener('popstate',close);v.remove();document.body.style.overflow='';U.forEach(u=>URL.revokeObjectURL(u))};addEventListener('popstate',close);
  v.onclick=e=>{const b=e.target.closest('[data-p]')?.dataset.p;if(b)e.stopPropagation();if(b==='x')history.back();if(b==='d')savePDF(blob,name);if(b==='s')sharePDF(blob,name,f);if(b==='c'){const l='https://pkpradipkapadiya-source.github.io/sarthi-current/app/index.html#pdf';(navigator.clipboard?.writeText(l)||Promise.reject()).then(()=>toast('લિંક કોપી થઈ')).catch(()=>prompt('આ લિંક કોપી કરો',l))}if(e.target.tagName==='IMG')v.classList.toggle('zm')};v.querySelector('[data-p=x]').focus()}
