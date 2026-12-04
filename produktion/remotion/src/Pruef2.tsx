import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,sents,countdown,stamp,fig,flash,vign} from './kit';
import WD from './w_pruef2_de.json'; import WE from './w_pruef2_en.json'; import WS from './w_pruef2_es.json'; import WP from './w_pruef2_pt.json'; import WF from './w_pruef2_fr.json';
// „5 Prüfungen – Teil 2“ (Serie Mo+Do). 37 Sätze, in allen Sprachen gleich:
// 0-1 Intro · 2 P1 · 3 Frage · 4-6 CD · 7 Antwort · 8 Erklärung · 9 P2 · 10 Frage · 11-13 CD · 14 Antwort
// 15 P3 · 16-17 Frage · 18-20 CD · 21 Bestanden · 22 P4 · 23-25 · 26 P5 · 27 Frage · 28-30 CD · 31 Antwort
// 32-33 Kommentar · 34-35 Speichern · 36 Teaser Teil 3
const BR={n:'',c:'#b08d57',hair:'short',hc:'#4a3728',skin:'#f1c7a3',h:520};
const L:any={
 de:{shr:"📤 SCHICK'S JEMANDEM, DER DURCHFÄLLT",W:WD,lbl:'PRÜFUNG',last:'LETZTE PRÜFUNG',q:['WELCHES GLAS HAT AM MEISTEN WASSER?','FINDE DIE 3','BIST DU SCHLAU?','WELCHE APP KOMMT ZUERST?','WELCHE ZAHL SIEHST DU?'],
  nr:'NR. 2 ✓',exp:'KLEINSTER GEGENSTAND = MEISTES WASSER',found:'GEFUNDEN ✓',tap:'2× TIPPEN',pass:'BESTANDEN ✓',share:'TEILEN',more:'KOMMENTARE',
  end:['WIE VIELE','HAST DU GESCHAFFT?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SPEICHERN',teaser:'TEIL 3: DONNERSTAG',name:'KOMMISSAR BRANDT',intro:'NUR 5 % SCHAFFEN ALLE'},
 en:{shr:"📤 SEND THIS TO SOMEONE WHO'D FAIL",W:WE,lbl:'TEST',last:'FINAL TEST',q:['WHICH GLASS HAS THE MOST WATER?','FIND THE 3','ARE YOU SMART?','WHICH APP COMES FIRST?','WHAT NUMBER DO YOU SEE?'],
  nr:'NO. 2 ✓',exp:'SMALLEST OBJECT = MOST WATER',found:'FOUND IT ✓',tap:'DOUBLE TAP',pass:'PASSED ✓',share:'SHARE',more:'COMMENTS',
  end:['HOW MANY','DID YOU PASS?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SAVE',teaser:'PART 3: THURSDAY',name:'INSPECTOR BRADLEY',intro:'ONLY 5% PASS THEM ALL'},
 es:{shr:"📤 MÁNDALO A ALGUIEN QUE NO LO SUPERE",W:WS,lbl:'PRUEBA',last:'ÚLTIMA PRUEBA',q:['¿QUÉ VASO TIENE MÁS AGUA?','ENCUENTRA EL 3','¿ERES LISTO?','¿QUÉ APP SALE PRIMERO?','¿QUÉ NÚMERO VES?'],
  nr:'N.º 2 ✓',exp:'OBJETO MÁS PEQUEÑO = MÁS AGUA',found:'¡AHÍ ESTÁ! ✓',tap:'TOCA 2 VECES',pass:'¡SUPERADA! ✓',share:'COMPARTIR',more:'COMENTARIOS',
  end:['¿CUÁNTAS','SUPERASTE?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'GUARDAR',teaser:'PARTE 3: JUEVES',name:'INSPECTOR BERMÚDEZ',intro:'SOLO EL 5 % LAS SUPERA'},
 pt:{shr:"📤 MANDA PRA ALGUÉM QUE NÃO PASSA",W:WP,lbl:'TESTE',last:'ÚLTIMO TESTE',q:['QUAL COPO TEM MAIS ÁGUA?','ENCONTRE O 3','VOCÊ É ESPERTO?','QUAL APP APARECE PRIMEIRO?','QUE NÚMERO VOCÊ VÊ?'],
  nr:'Nº 2 ✓',exp:'MENOR OBJETO = MAIS ÁGUA',found:'ACHOU! ✓',tap:'TOQUE 2 VEZES',pass:'PASSOU ✓',share:'COMPARTILHAR',more:'COMENTÁRIOS',
  end:['QUANTOS','VOCÊ PASSOU?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SALVAR',teaser:'PARTE 3: QUINTA',name:'DELEGADO BARBOSA',intro:'SÓ 5 % PASSAM EM TODOS'},
 fr:{shr:"📤 ENVOIE ÇA À QUELQU'UN QUI VA ÉCHOUER",W:WF,lbl:'ÉPREUVE',last:'DERNIÈRE ÉPREUVE',q:["QUEL VERRE CONTIENT LE PLUS D'EAU ?",'TROUVE LE 3','TU ES MALIN ?','QUELLE APPLI EN PREMIER ?','QUEL NOMBRE VOIS-TU ?'],
  nr:'N° 2 ✓',exp:"PLUS PETIT OBJET = PLUS D'EAU",found:'TROUVÉ ✓',tap:'TAPE 2 FOIS',pass:'RÉUSSI ✓',share:'PARTAGER',more:'COMMENTAIRES',
  end:['COMBIEN','AS-TU RÉUSSI ?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'ENREGISTRER',teaser:'',name:'COMMISSAIRE BERNARD',intro:'SEULS 5 % RÉUSSISSENT TOUT'},
};
// Phasen: Start-Satz je Prüfung, Countdown-Sätze, Antwort-Satz
const PH=[{s:0,cd:[4,5,6],a:7,end:9},{s:9,cd:[11,12,13],a:14,end:15},{s:15,cd:[18,19,20],a:21,end:22},{s:22,cd:[],a:25,end:26},{s:26,cd:[28,29,30],a:31,end:32}];
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
// ---------- Bühnen ----------
const panel=(ch:any,op=1)=><g opacity={op}><rect x={84} y={486} width={912} height={700} rx={40} fill="#000" opacity={.3} transform="translate(10 16)"/><rect x={84} y={486} width={912} height={700} rx={40} fill="url(#pan)" stroke={N} strokeWidth={10}/>{ch}</g>;
const glass=(x:number,obj:string,t:number)=>{const top=640,bot=1040,wT=170,wB=130,lvl=760;const wob=Math.sin(t*2.2+x)*3;
 const k=(y:number)=>wB/2+(wT/2-wB/2)*(bot-y)/(bot-top);
 let o:any=null;
 if(obj==='sch')o=<g transform={`translate(${x} 960) rotate(-28)`}><path d="M-6 -70 L-12 40 L6 40 L8 -70Z" fill="#c9d3dc" stroke={N} strokeWidth={4}/><path d="M6 -70 L14 40 L-4 40 L-8 -70Z" fill="#dfe6ec" stroke={N} strokeWidth={4} transform="rotate(14)"/><circle cx={-18} cy={60} r={22} fill="none" stroke={R} strokeWidth={10}/><circle cx={20} cy={62} r={22} fill="none" stroke={R} strokeWidth={10}/></g>;
 if(obj==='clip')o=<g transform={`translate(${x} 1000) rotate(-20) scale(1.6)`}><path d="M-6 -16 L-6 14 Q-6 22 2 22 Q10 22 10 14 L10 -20 Q10 -28 2 -28 Q-12 -28 -12 -18 L-12 16" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round"/><path d="M-6 -16 L-6 14 Q-6 22 2 22 Q10 22 10 14 L10 -20 Q10 -28 2 -28 Q-12 -28 -12 -18 L-12 16" fill="none" stroke="#d7dee6" strokeWidth={3} strokeLinecap="round"/></g>;
 if(obj==='era')o=<g transform={`translate(${x} 990) rotate(-8)`}><rect x={-46} y={-30} width={92} height={60} rx={10} fill="#ff8fb1" stroke={N} strokeWidth={5}/><rect x={-46} y={-30} width={38} height={60} rx={10} fill="#4d8fd6" stroke={N} strokeWidth={5}/></g>;
 if(obj==='uhr')o=<g transform={`translate(${x} 975)`}><rect x={-22} y={-80} width={44} height={160} rx={12} fill="#3a3f4b" stroke={N} strokeWidth={5}/><circle r={44} fill="#e9eef2" stroke={N} strokeWidth={7}/><path d="M0 0 L0 -26 M0 0 L18 8" stroke={N} strokeWidth={5} strokeLinecap="round"/></g>;
 return <g key={x}>
  <ellipse cx={x} cy={bot+14} rx={90} ry={14} fill="#000" opacity={.35}/>
  <clipPath id={'gc'+x}><path d={`M${x-wT/2} ${top} L${x+wT/2} ${top} L${x+wB/2} ${bot} L${x-wB/2} ${bot}Z`}/></clipPath>
  <g clipPath={`url(#gc${x})`}><rect x={x-wT/2} y={lvl+wob*.3} width={wT} height={bot-lvl+20} fill="url(#wat)"/><path d={`M${x-wT/2} ${lvl+wob*.3} q${wT/4} ${wob} ${wT/2} 0 t${wT/2} 0`} fill="none" stroke="#e8f7ff" strokeWidth={4} opacity={.9}/>{o}</g>
  <path d={`M${x-wT/2} ${top} L${x+wT/2} ${top} L${x+wB/2} ${bot} L${x-wB/2} ${bot}Z`} fill="#fff" opacity={.1} stroke="#e8f1f8" strokeWidth={7} strokeLinejoin="round"/>
  <path d={`M${x-k(top)+16} ${top+20} L${x-k(bot)+14} ${bot-24}`} stroke="#fff" strokeWidth={8} opacity={.35} strokeLinecap="round"/>
 </g>;};
const numc=(x:number,y:number,n:number,hi=false)=><g transform={`translate(${x} ${y})`}><circle r={40} fill={hi?G:N} stroke="#fff" strokeWidth={5}/><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff">{n}</text></g>;
const GX=[210,410,610,810];
const P1=(t:number,ans:number)=>panel(<g>{GX.map((x,i)=>glass(x,['sch','clip','era','uhr'][i],t))}
 {GX.map((x,i)=>numc(x,1110,i+1,t>=ans&&i===1))}
 {t>=ans&&<ellipse cx={410} cy={830} rx={118} ry={238} fill="none" stroke={R} strokeWidth={12} strokeDasharray={`${1300*cl((t-ans)/.4)} 2000`}/>}</g>);
// Gitter E / 3
const GR={c:8,r:9,tx:5,ty:6};
const P2=(t:number,ans:number)=>panel(<g>{[...Array(GR.r)].map((_,r)=>[...Array(GR.c)].map((_,c)=>{const is=r===GR.ty&&c===GR.tx;const x=170+c*106,y=580+r*72;
 return <text key={r+'_'+c} x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={60} fill={is&&t>=ans?R:N}>{is?'3':'E'}</text>;}))}
 {t>=ans&&<circle cx={170+GR.tx*106} cy={580+GR.ty*72-22} r={48} fill="none" stroke={R} strokeWidth={9} strokeDasharray={`${310*cl((t-ans)/.35)} 400`}/>}</g>);
// Herz
const heart=(s:number)=><path transform={`scale(${s})`} d="M0 70 C-90 10 -120 -40 -90 -80 C-60 -115 -15 -100 0 -65 C15 -100 60 -115 90 -80 C120 -40 90 10 0 70Z" fill={R} stroke={N} strokeWidth={8/s}/>;
const P3=(t:number,a:number,ok:number)=>{const ph=(t%1.1);const tap=ph<.12||(ph>.24&&ph<.36);const sc=2.2*(tap?1.08:1);
 return panel(<g><g transform="translate(540 820)">{heart(sc)}{[0,1].map(i=>{const u=cl((ph-i*.24)/.5);return <circle key={i} cx={60} cy={60} r={30+90*u} fill="none" stroke="#fff" strokeWidth={6} opacity={(1-u)*.8}/>;})}
  <g transform={`translate(70 70) ${tap?'scale(.92)':''}`}><circle r={34} fill="#fff" opacity={.9} stroke={N} strokeWidth={5}/></g></g>
  {t>=ok&&[...Array(10)].map((_,i)=>{const u=cl((t-ok-i*.05)/1.2);return <g key={i} transform={`translate(${200+rnd(i)*680} ${1120-u*520}) scale(${.35*(1-u*.4)})`} opacity={1-u}>{heart(1)}</g>;})}</g>);};
// Teilen
const P4=(t:number,s23:number,s25:number)=>{const p=PB(t,s23,.4);const p2=PB(t,s25-.1,.4);
 return panel(<g>
  <g transform={`translate(540 700) scale(${p})`}><rect x={-360} y={-110} width={720} height={220} rx={34} fill={C} stroke={N} strokeWidth={8}/>
   <g transform="translate(-230 0)"><path d="M-50 30 Q-40 -40 30 -40 L30 -75 L90 -15 L30 45 L30 10 Q-20 10 -50 30Z" fill={N}/></g>
   <text x={-230} y={92} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={N}>{''}</text>
   <path d="M-120 0 h60 m-20 -20 l20 20 l-20 20" stroke={N} strokeWidth={8} fill="none" strokeLinecap="round"/>
   {[0,1,2].map(i=><g key={i} transform={`translate(${60+i*110} 0)`}><circle r={44} fill={['#5aa9e6','#9b6ef3','#f4a261'][i]} stroke={N} strokeWidth={6}/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill="#fff">?</text></g>)}</g>
  <g transform={`translate(540 1000) scale(${p2})`}><path d="M-300 -70 h600 a30 30 0 0 1 30 30 v100 a30 30 0 0 1 -30 30 h-470 l-60 50 v-50 h-70 a30 30 0 0 1 -30 -30 v-100 a30 30 0 0 1 30 -30Z" fill="#fff" stroke={N} strokeWidth={8}/>
   <text y={28} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={64} fill={N}>{'APP: ______ 👇'}</text></g></g>);};
// Farbpunkt-Tafel „72“ (Punkte innerhalb der Ziffern-Striche = orange)
const SEG:number[][]=[[-200,-150,-40,-150],[-40,-150,-150,170],[40,-110,90,-160],[90,-160,170,-160],[170,-160,215,-110],[215,-110,210,-40],[210,-40,40,170],[40,170,230,170]];
const dseg=(px:number,py:number,[x1,y1,x2,y2]:number[])=>{const dx=x2-x1,dy=y2-y1;const u=cl(((px-x1)*dx+(py-y1)*dy)/(dx*dx+dy*dy));return Math.hypot(px-x1-u*dx,py-y1-u*dy);};
const DOTS=(()=>{const a:any[]=[];let i=0;for(let y=-300;y<=300;y+=24)for(let x=-300;x<=300;x+=24){i++;const jx=x+(rnd(i)-.5)*12,jy=y+(rnd(i+999)-.5)*12;if(Math.hypot(jx,jy)>292)continue;const r=7+rnd(i+77)*6;const inn=SEG.some(sg=>dseg(jx,jy,sg)<34);
 const pal=inn?['#e07a2f','#f0a04b','#d9622b','#f2b25c']:['#7fae5a','#9cc46b','#5f9348','#b5cf7a'];a.push({x:jx,y:jy,r,c:pal[Math.floor(rnd(i+5)*4)]});}return a;})();
const P5=(t:number,ans:number)=>panel(<g transform="translate(540 836)"><circle r={312} fill="#f4efe2" stroke={N} strokeWidth={8}/>{DOTS.map((d,i)=><circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.c}/>)}
 {t>=ans&&<g opacity={cl((t-ans)/.3)}>{SEG.map((s,i)=><line key={i} x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={.9}/>)}</g>}</g>);
// Untertitel (Test): aktueller Satz, Wort für Wort, aktuelles Wort gelb
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;const seg=w.slice(a,Math.min(w.length,a+4));
 return <div style={{position:'absolute',left:60,right:60,top:1300,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:60,lineHeight:1.1,whiteSpace:'nowrap',color:'#fff',WebkitTextStroke:`12px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .2em',color:a+k===i?Y:'#fff',transform:a+k===i?'scale(1.08)':'none'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const Pruef2:React.FC<{lang:string;cap?:boolean}>=({lang,cap})=>{
 const X=L[lang];const t=useCurrentFrame()/30;const S=sents(X.W);const s=(k:number)=>S[k].a;const D=X.W.duration;
 let cur=PH.findIndex((p,i)=>t>=s(p.s)-(i===0?9:.15)&&t<s(p.end)-.15);const outro=t>=s(32)-.15;if(outro)cur=-1;
 const done=(i:number)=>t>=s(PH[i].a);const ph=cur>=0?PH[cur]:null;const ansT=ph?s(ph.a)-.05:99;
 const cdOn=ph&&ph.cd.length&&t>=s(ph.cd[0])-.05&&t<s(ph.a)-.05;
 const qOn=ph&&!cdOn&&!(t>=ansT&&t<ansT+1.5&&cur!==3);
 const loop=t>D-.5;
 let stage:any=null;
 if(cur===0||loop)stage=P1(t,loop?99:ansT);if(cur===1)stage=P2(t,ansT);if(cur===2)stage=P3(t,s(17),ansT);if(cur===3)stage=P4(t,s(22)+.15,s(25));if(cur===4)stage=P5(t,ansT);
 const pop=ph?PB(t,s(ph.s)-.2,.35):0;
 return <AbsoluteFill style={{background:'#16294a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <radialGradient id="bgp" cx=".5" cy=".3" r=".9"><stop offset="0" stopColor="#2c4f86"/><stop offset=".6" stopColor="#1a3260"/><stop offset="1" stopColor="#0c1934"/></radialGradient>
    <linearGradient id="pan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#36537f"/><stop offset="1" stopColor="#223a62"/></linearGradient>
    <linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd0f5" stopOpacity=".85"/><stop offset="1" stopColor="#2f86c9" stopOpacity=".9"/></linearGradient>
    <filter id="bk"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves={2} seed={Math.floor(t*12)}/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .05 0"/></filter>
   </defs>
   <rect width={1080} height={1920} fill="url(#bgp)"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(rnd(i)*1080+t*8*(i%3-1))%1080} cy={rnd(i+40)*1900} r={40+rnd(i+9)*90} fill="#9cc3ff" opacity={.06+.04*Math.sin(t+i)} filter="url(#bk)"/>)}
   {stage&&<g transform={`translate(540 836) scale(${cur===0&&!loop?1:.96+.04*pop}) translate(-540 -836)`}>{stage}</g>}
   {/* Fortschritt */}
   {[0,1,2,3,4].map(i=>{const ok=done(i);const act=cur===i;return <g key={i} transform={`translate(${430+i*120} 1560)`}><circle r={46} fill={ok?G:act?Y:'#2e4a78'} stroke={N} strokeWidth={7}/><text y={19} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={ok?'#fff':N}>{ok?'✓':i+1}</text></g>;})}
   <ellipse cx={200} cy={1870} rx={150} ry={26} fill="#000" opacity={.4}/>
   {fig(200,1870,'pf2_'+lang,BR,X.name,.85,{hat:'black',look:8,arm:(t>=ansT&&t<ansT+2.5)||outro?'up':'down'})}
   {vign}
   <rect width={1080} height={1920} filter="url(#grain)"/>
   {cdOn&&countdown(t,S,ph!.cd)}
   {ph&&cur<3&&stamp(t,ansT,1.4,[X.nr,X.found,X.pass][cur],Math.max(520,[X.nr,X.found,X.pass][cur].length*52+120),80)}
   {cur===4&&stamp(t,ansT,1.6,'72 ✓',420,110)}
   {flash(t,ph?s(ph.a):-9)}
  </svg>
  {ph&&<div style={{position:'absolute',left:0,right:0,top:96,textAlign:'center',transform:`scale(${pop})`}}>
   <span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:44,padding:'8px 28px',borderRadius:18,border:`6px solid ${N}`}}>{cur===4?X.last:`${X.lbl} ${cur+1}/5`}</span></div>}
  {qOn&&<div style={{position:'absolute',left:90,right:90,top:200,textAlign:'center',transform:`scale(${pop})`}}>
   <span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:X.q[cur].length>26?54:62,lineHeight:1.12,padding:'20px 34px',borderRadius:28,border:`7px solid ${N}`,boxShadow:'0 10px 0 #0b1d33'}}>{X.q[cur]}</span></div>}
  {cur===0&&t<s(2)&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:R,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:48,padding:'10px 30px',borderRadius:20,border:`6px solid ${N}`,transform:`rotate(-3deg) scale(${PB(t,.1,.35)})`}}>{X.intro}</span></div>}
  {cur===0&&t>=s(8)-.1&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(8)-.1,.3)})`}}>{X.exp}</span></div>}
  {cur===2&&t>=s(17)-.1&&t<ansT&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:52,padding:'8px 30px',borderRadius:18,border:`6px solid ${N}`}}>{X.tap}</span></div>}
  {outro&&!loop&&<div style={{position:'absolute',left:90,right:90,top:300,textAlign:'center'}}>
   <div style={{transform:`scale(${PB(t,s(32)-.15,.4)})`}}><div style={{fontFamily:FONT,fontWeight:700,fontSize:96,color:Y,lineHeight:1.05,textShadow:'0 8px 0 #0b1d33'}}>{X.end[0]}<br/>{X.end[1]}</div>
    <div style={{marginTop:36,display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:62,padding:'12px 34px',borderRadius:26,border:`8px solid ${N}`}}>{X.endS}</div></div>
   {t>=s(34)-.1&&<div style={{marginTop:70,transform:`scale(${PB(t,s(34)-.1,.35)})`}}><svg width={120} height={152} viewBox="-75 -95 150 190"><path d="M-60 -85 h120 v170 l-60 -45 l-60 45Z" fill={Y} stroke={N} strokeWidth={9} strokeLinejoin="round"/></svg>
    <div style={{display:'inline-block',marginTop:10,background:'#fff',color:N,fontFamily:FONT,fontWeight:700,fontSize:56,padding:'8px 30px',borderRadius:18,border:`6px solid ${N}`}}>{X.save}</div></div>}
   
  </div>}
  {outro&&!loop&&t>=s(33)-.1&&<div style={{position:'absolute',left:0,right:0,top:1130,textAlign:'center'}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(33)-.1,.35)})`}}>{X.shr}</span></div>}
  {cap&&<Caps W={X.W} t={t}/>}
 </AbsoluteFill>;
};
export const Pruef2DE:React.FC=()=><Pruef2 lang="de"/>; export const Pruef2EN:React.FC=()=><Pruef2 lang="en"/>;
export const Pruef2ES:React.FC=()=><Pruef2 lang="es"/>; export const Pruef2PT:React.FC=()=><Pruef2 lang="pt"/>;
export const Pruef2FR:React.FC=()=><Pruef2 lang="fr"/>;
export const Pruef2DEcap:React.FC=()=><Pruef2 lang="de" cap/>;
