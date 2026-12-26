// કેનવાસ પર પાનાં દોરી PDF બનાવે છે, તેથી ગુજરાતી જોડાક્ષર બરાબર છપાય છે
async function makePDF(title,sub,blocks,name){
  const W=1240,H=1754,M=84,F="'Hind Vadodara'";
  await Promise.all([400,700].map(w=>document.fonts.load(`${w} 25px ${F}`,'ગુજરાતી Aa1')));
  const lg=new Image();lg.src='img/logo.png';await lg.decode().catch(()=>{});const logo=(g,X,Y,h)=>{if(lg.naturalWidth)g.drawImage(lg,X,Y,h*lg.naturalWidth/lg.naturalHeight,h)};
  const pages=[];let c,x,y;
  const page=()=>{c=document.createElement('canvas');c.width=W;c.height=H;x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#b3154f';x.fillRect(0,0,W,16);pages.push(c);y=M};
  const wrap=(t,f,w)=>{x.font=f;const L=[];for(const para of String(t).split('\n')){let l='';for(const s of para.split(' ')){const n=l?l+' '+s:s;if(x.measureText(n).width>w&&l){L.push([l,0]);l=s}else l=n}L.push([l,1])}return L};
  const S={h:[`700 31px ${F}`,42,'#b3154f',26,0],p:[`400 25px ${F}`,38,'#1c1a2b',5,0],b:[`400 25px ${F}`,38,'#1c1a2b',4,28],k:[`700 25px ${F}`,38,'#1f3a93',8,0],q:[`700 25px ${F}`,38,'#1c1a2b',18,0]};
  page();x.fillStyle='#b3154f';x.fillRect(0,0,W,190);x.fillStyle='#fff';x.font=`700 52px ${F}`;x.fillText(title,M,92);x.font=`400 28px ${F}`;x.fillText(sub,M,144);x.fillStyle='#fff';x.fillRect(W-M-310,14,310,162);logo(x,W-M-300,20,150*Math.min(1,290/150*lg.naturalHeight/(lg.naturalWidth||1)));y=226;
  for(const group of blocks){
    const ln=group.map(([k,t])=>{const s=S[k];return{s,k,L:wrap(t,s[0],W-2*M-s[4])}});
    const h=ln.reduce((a,b)=>a+b.s[3]+b.L.length*b.s[1],0);
    if(y+h>H-110&&h<H-220)page();
    for(const b of ln){y+=b.s[3];b.L.forEach(([t,last],i)=>{if(y+b.s[1]>H-90)page();x.font=b.s[0];x.fillStyle=b.s[2];const by=y+b.s[1]*.74,X=M+b.s[4];if(b.k==='b'&&!i){x.beginPath();x.arc(M+10,by-8,5,0,7);x.fill()}
      const w=t.split(' ');if(!last&&w.length>3&&b.k!=='h'&&b.k!=='q'){const sum=w.reduce((a,s)=>a+x.measureText(s).width,0),g=(W-M-X-sum)/(w.length-1);let px=X;for(const s of w){x.fillText(s,px,by);px+=x.measureText(s).width+g}}else x.fillText(t,X,by);y+=b.s[1]})}
  }
  pages.forEach((p,i)=>{const g=p.getContext('2d');g.fillStyle='#5f5468';g.font=`400 21px ${F}`;g.fillText('સારથિ ડિજિટલ ક્લાસરૂમ',M,H-44);logo(g,W/2-60,H-88,60);g.textAlign='right';g.fillText(`${i+1} / ${pages.length}`,W-M,H-44)});
  const parts=[],off=[];let len=0;const enc=new TextEncoder(),put=b=>{if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length},obj=(n,b)=>{off[n]=len;put(n+' 0 obj\n');b.forEach(put);put('\nendobj\n')};
  put('%PDF-1.4\n');const n=pages.length;obj(1,['<</Type/Catalog/Pages 2 0 R>>']);obj(2,[`<</Type/Pages/Count ${n}/Kids[${pages.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`]);
  for(let i=0;i<n;i++){const j=new Uint8Array(await(await new Promise(r=>pages[i].toBlob(r,'image/jpeg',.86))).arrayBuffer()),a=3+i*3,s='q 595 0 0 842 0 0 cm /I Do Q';
    obj(a,[`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${a+2} 0 R>>>>/Contents ${a+1} 0 R>>`]);obj(a+1,[`<</Length ${s.length}>>stream\n${s}\nendstream`]);obj(a+2,[`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`,j,'\nendstream'])}
  const sx=len,N=3+n*3;put(`xref\n0 ${N}\n0000000000 65535 f \n`);for(let i=1;i<N;i++)put(String(off[i]).padStart(10,'0')+' 00000 n \n');put(`trailer<</Size ${N}/Root 1 0 R>>\nstartxref\n${sx}\n%%EOF`);
  const blob=new Blob(parts,{type:'application/pdf'});
  if(self.AndroidApp){const u=new Uint8Array(await blob.arrayBuffer());let t='';for(let i=0;i<u.length;i+=32768)t+=String.fromCharCode.apply(null,u.subarray(i,i+32768));AndroidApp.savePdf(btoa(t),name);return blob}
  if(self.claude?.use){const d=await claude.use('downloads');if(!d){toast('આ જગ્યાએ ડાઉનલોડ ઉપલબ્ધ નથી');return blob}try{await d.save({filename:name,data:blob})}catch(e){toast('PDF સાચવી નથી')}return blob}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);return blob}
