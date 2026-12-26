const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,src,out,dir,lang]=process.argv;const T=JSON.parse(fs.readFileSync('/home/claude/bk/lang/'+lang+'.json','utf8'));const b=await chromium.launch();const p=await b.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('C',m.text()));
await p.emulateMedia({media:'print'});await p.goto('file://'+src);await p.waitForFunction(()=>window.__done,null,{timeout:60000});
// v5 steps
const files=fs.readdirSync(dir).filter(f=>/^seite\d{3}\.jpg$/.test(f));
const map=Object.fromEntries(files.map(f=>[String(parseInt(f.slice(5,8))),'file://'+dir+'/'+f]));if(lang!=='de'){const LD=dir+'/lang/'+lang+'/';if(fs.existsSync(LD))fs.readdirSync(LD).filter(f=>/^seite\d{3}\.jpg$/.test(f)).forEach(f=>map[String(parseInt(f.slice(5,8)))]='file://'+LD+f)}
await p.evaluate(([map,X,A,T])=>{const U=f=>'file://'+X+f,UA=f=>'file://'+A+f;const pg=[...document.querySelectorAll('.page')];
 pg.forEach(e=>{const u=map[e.dataset.pn];const im=e.querySelector('.img');if(u&&im){im.innerHTML=`<img src="${u}" style="display:block;width:100%;height:100%;object-fit:cover">`}});
 const abs=(page,f,cx,bottom,h)=>{const i=document.createElement('img');i.src=U(f);i.style.cssText=`position:absolute;height:${h}px;left:${cx}px;top:${bottom-h}px;transform:translateX(-50%);z-index:5`;page.appendChild(i)};
 const p4=pg.find(e=>e.classList.contains('vorab'));p4.querySelector('.vorabfig').style.visibility='hidden';abs(p4,'figur_p4_brandt.png',327,935,280);
 const p5=pg.find(e=>e.classList.contains('how'));p5.querySelector('.howfig').style.visibility='hidden';
 abs(p5,'figur_p6_anna.png',164,935,224);abs(p5,'figur_p6_ben.png',308,935,230);abs(p5,'figur_p6_hilde.png',458,935,262);
 const wer=pg.filter(e=>e.classList.contains('wer'));
 const sets=[[['p4_brandt',1],['p6_anna',.8],['p6_ben',.82],['p6_hilde',.9],['p6_dieterjan',.92]],[['p7_luigi',.95],['p7_heike',.95],['p7_markus',1],['p7_greta',.95],['p7_viele',.62]]];
 wer.forEach((w,k)=>{[...w.querySelectorAll('.wfig')].forEach((c,j)=>{const [f,s]=sets[k][j];const sv=c.querySelector('svg');const box=document.createElement('div');
  box.style.cssText='flex:1;min-height:0;display:flex;align-items:flex-end;justify-content:center;border-bottom:1.1px solid #1E1E1E';
  box.innerHTML=`<img src="${U('figur_'+f+'.png')}" style="max-width:100%;height:${s*100}%;object-fit:contain;object-position:bottom">`;sv.replaceWith(box)})});
 let k=0;pg.filter(e=>e.classList.contains('div')&&!e.classList.contains('divr')).forEach(e=>{const f=['kapitel_s008.jpg','kapitel_s032.jpg','kapitel_s060.jpg','kapitel_s090.jpg'][k++];e.style.backgroundImage=`url("${U(f)}")`;e.style.backgroundSize='cover';e.style.backgroundPosition='center';e.querySelector('.divimg').style.visibility='hidden'});
 // ---- v6: Arbeitsseiten ----
 const P=n=>pg[n-1];const top=e=>[...e.querySelectorAll('svg')].filter(s=>!s.parentElement.closest('svg'));
 const ov=(el,f,iw,ih,labels,keepH)=>{const r=el.getBoundingClientRect();const W=r.width,H=r.height;const d=document.createElement('div');
  d.style.cssText=`position:relative;width:${W}px;height:${H}px;overflow:hidden;${el.getAttribute('style')||''};${getComputedStyle(el).position==='absolute'?`position:absolute;left:${el.style.left||getComputedStyle(el).left};top:${getComputedStyle(el).top}`:''}`;
  const s=Math.max(W/iw,H/ih),ox=(W-iw*s)/2,oy=(H-ih*s)/2;
  d.innerHTML=`<img src="${UA(f)}" style="position:absolute;left:${ox}px;top:${oy}px;width:${iw*s}px;height:${ih*s}px">`+labels.map(([x,y,t,st])=>`<div style="position:absolute;left:${x*s+ox}px;top:${y*s+oy}px;transform:translate(-50%,-50%);white-space:nowrap;font-family:Poppins,sans-serif;font-weight:700;color:#1E1E1E;font-size:${(st&&st.fs||40)*s}px;${st&&st.css||''}">${t}</div>`).join('');
  el.replaceWith(d);return d};
 // S.67 Kino
 {const sx=[165,440,710,980,1250,1525];ov(top(P(67))[0],'seite067_kino.jpg',1688,946,[[845,180,T.K21,{fs:70,css:'letter-spacing:.15em;color:#555'}],...sx.flatMap((x,i)=>[[x,470,String(i+1),{fs:80,css:'color:#fff;text-shadow:0 0 6px #000'}],[x,708,T.K30+(i+1),{fs:44}]]),[845,830,T.K00,{fs:40,css:'background:#fff;border:3px solid #1E1E1E;border-radius:14px;padding:6px 22px;font-weight:500'}]])}
 // S.73 Stadtplan (v2) + linksbündig
 {const lab={fs:34,css:'background:#fff;border:3px solid #1E1E1E;border-radius:10px;padding:2px 12px'};const mn={fs:27};
  const t=top(P(73));t[0].style.width='432px';t[0].style.height='277px';t[0].style.margin='0';t[1].style.margin='0';t[1].style.marginLeft='0';const d=ov(t[0],'seite073_stadtplan_v2.jpg',1317,843,[[658,166,'10'+T.MIN,mn],[410,297,'4'+T.MIN,mn],[855,296,'8'+T.MIN,mn],[1065,412,'15'+T.MIN,mn],[802,550,'9'+T.MIN,mn],[369,528,'12'+T.MIN,mn],
   [240,172,T.NK,{fs:56}],[1070,172,T.NM,{fs:56}],[596,423,T.NBA,{fs:52}],[1025,647,T.NBF,{fs:52}],[150,262,T.K32,lab],[1170,262,T.K33,lab],[596,512,T.K22,lab],[880,725,T.K24,lab]]);
  d.style.margin='0';
  const c73=P(73).querySelector('.col');[...c73.children].forEach(x=>{x.style.marginLeft='0';x.style.marginRight='auto';x.style.alignSelf='flex-start'});const tl=t[1];const tw=tl.parentElement;tw.style.width='100%';tw.style.margin='1mm 0 0 0';[tl].forEach(v=>{const vb=v.getAttribute('viewBox').split(' ').map(Number);v.setAttribute('viewBox',[150,vb[1],vb[2]-150,vb[3]].join(' '));v.setAttribute('preserveAspectRatio','xMinYMin meet');v.style.width='432px';v.style.height='auto'});tl.style.height='auto';tw.style.width='432px';
 }
 // S.77 Waage 3x
 {const sv=top(P(77))[1];const NS='http://www.w3.org/2000/svg';[0,210,420].forEach(dy=>{const r=document.createElementNS(NS,'rect');r.setAttribute('x',70);r.setAttribute('y',92+dy);r.setAttribute('width',290);r.setAttribute('height',118);r.setAttribute('fill','#fff');sv.appendChild(r);const im=document.createElementNS(NS,'image');im.setAttribute('href',UA('seite077_waage.png'));im.setAttribute('x',110);im.setAttribute('y',96+dy);im.setAttribute('width',196);im.setAttribute('height',113);sv.appendChild(im)})}
 // S.79 Stände
 {const t79=top(P(79));t79[0].style.margin='0';const d=ov(t79[0],'seite079_staende_v2.jpg',1418,496,[272,560,856,1146].map((x,i)=>[x,118,T.K29+(i+1),{fs:50}]));d.style.margin='0';const c79=P(79).querySelector('.col');[...c79.children].forEach(x=>{x.style.marginLeft='0';x.style.marginRight='auto';x.style.alignSelf='flex-start'});const g=P(79).querySelector('table.lg2');if(g){g.style.marginLeft='0'}}
 // S.83 Zettel + Blöcke (v2)
 {const hw={fs:(T.NOTEFS||37),css:"font-family:Lora,serif;font-style:italic;font-weight:500;transform:translate(0,-50%)"};const tb={fs:27,css:'letter-spacing:.08em'};
  ov(P(83).querySelector('.img svg')||P(83).querySelector('.img'),'seite083_v2_pad.jpg',2047,778,[
   ...[T.K01,T.K02,T.K03,T.K05].map((t,i)=>[(T.NOTEX||330),291+i*76,t,hw]),
   [1075,91,T.K28,tb],[1531,91,T.K38,tb],[1075,421,T.K35,tb],[1534,421,T.K36,tb]])}
 // S.89 Haus + Fotos
 {const t=top(P(89));const lab={fs:30,css:'background:rgba(255,255,255,.88);border:2px solid #1E1E1E;border-radius:8px;padding:1px 9px'};
  ov(t[0],'seite089_haus.jpg',1100,640,[[150,130,T.K12,lab],[560,130,T.K37,lab],[150,290,T.K16,lab],[560,290,T.K17,lab],[127,235,T.K23,lab],[400,405,T.K25,lab],[255,365,T.K26,lab],[850,330,T.K31,lab],[760,470,T.K27,lab],[1045,445,T.K18,lab],[370,600,T.K04,lab]]);
  ov(t[1],'seite089_fotos_v7.jpg',1400,400,[['15:10',T.K11,195],['15:25',T.K09,530],['15:35',T.K08,870],['15:50',T.K09,1200]].flatMap(([z,o,x])=>[[x,302,z,{fs:34}],[x,334,o,{fs:22,css:'font-weight:500'}]]))}
 // S.93 Finale
 ov(P(93).querySelector('.img'),'seite093_v2.jpg',2047,1772,[]);
 // S.94 Garderobe
 ov(P(94).querySelector('.img'),'seite094_bild.jpg',2047,1062,[]);
 // S.95 Gästebuch
 {const nm=T.GB;
  ov(P(95).querySelector('.img'),'seite095_gaestebuch.jpg',2047,1369,[[320,183,T.K13,{fs:58}],[590,309,T.K19,{fs:56}],[1480,303,T.K06,{fs:50,css:"font-family:Lora,serif;font-style:italic;font-weight:500"}],
   ...nm.map(([n,l],i)=>{const col=i%2,row=Math.floor(i/2);return [col?1180:250,400+row*178,n,{fs:68,css:`font-family:Lora,serif;font-style:italic;font-weight:500;transform:translate(0,-60%) skewX(${l?18:-12}deg)`}]})])}
 // S.74 Zahlengitter sauber
 {const e=P(74).querySelector('.inl');if(e){e.style.height='auto';e.style.background='transparent';e.style.display='flex';e.style.justifyContent='center';e.style.margin='3mm 0';
  let h='<table style="border-collapse:collapse;font-family:Poppins,sans-serif;font-weight:700;font-size:10pt"><tr><td></td>'+[1,2,3,4,5].map(i=>`<td style="width:11mm;height:6mm;text-align:center">${i}</td>`).join('')+'</tr>';
  for(let r=1;r<=5;r++)h+=`<tr><td style="width:8mm;text-align:center">${r}</td>`+[1,2,3,4,5].map(()=>`<td style="width:11mm;height:${T.GRID||11}mm;border:.5mm solid #1E1E1E;background:#fff"></td>`).join('')+'</tr>';
  e.innerHTML=h+'</table>'}}
 // S.24 Ticket
 {const e=P(24).querySelector('.inl');if(e){e.style.height='auto';e.style.margin='3mm 0';const W=364,k=W/1500;const TT=(x,y,t,fs,c,ex)=>`<div style="position:absolute;left:${x*k}px;top:${y*k}px;font-family:Poppins,sans-serif;font-weight:700;font-size:${fs*k}px;color:${c||'#1E1E1E'};white-space:nowrap;${ex||''}">${t}</div>`;
  e.innerHTML=`<div style="position:relative;width:${W}px;height:${442*k}px"><img src="${UA('seite024_ticket.jpg')}" style="width:100%;height:100%;display:block">`+TT(430,110,T.K15,62)+TT(430,215,T.K14,40,'#555','font-weight:500')+TT(430,270,T.K10,40,'#555','font-weight:500')+`<div style="position:absolute;left:${840*k}px;top:${95*k}px;width:${545*k}px;height:${270*k}px;transform:rotate(-7deg);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:700;color:#D8503F;line-height:1.15"><div style="font-size:${Math.min(46,Math.floor(46*19/Math.max(19,T.K07.length)))*k}px;white-space:nowrap">${T.K07}</div><div style="font-size:${86*k}px">10:42</div></div></div>`}}
 // S.1 Titelseite = Cover-Front
 {const t=P(1);t.innerHTML=`<img src="${(T.TITLE?('file://'+T.TITLE):UA('titel_front.jpg'))}" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover">`}
 // S.116 Urkunde
 {const u=P(116);u.style.backgroundImage=`url("${UA('urkunde_rahmen_v7.jpg')}")`;u.style.backgroundSize='100% 100%';u.style.backgroundColor='#FBEFC7';
  u.querySelectorAll('.frame,.frame2').forEach(f=>{f.style.borderColor='transparent';f.style.background='transparent'});const fr=u.querySelector('.frame');fr.style.left='18mm';fr.style.right='18mm';fr.style.top='20mm';fr.style.bottom='20mm';
  const a=u.querySelector('.uart');a.innerHTML=`<img src="${UA('urkunde_brandt_lupe.png')}" style="height:100%;max-width:100%;object-fit:contain">`}
},[map,dir+'/extra/',dir+'/arbeit/',T]);
await p.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0),null,{timeout:120000});
await p.pdf({path:out,preferCSSPageSize:true,printBackground:true});console.log('ok');await b.close()})();
