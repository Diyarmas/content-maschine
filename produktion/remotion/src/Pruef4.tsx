import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,sents,countdown,stamp,fig,flash,vign} from './kit';
import WD from './w_pruef4_de.json'; import WE from './w_pruef4_en.json'; import WS from './w_pruef4_es.json'; import WP from './w_pruef4_pt.json'; import WF from './w_pruef4_fr.json';
// „5 Prüfungen – Teil 4“ (Mo 14.12.). Gleiches 37-Satz-Gerüst wie Pruef2.
// P1 Schatten der Tasse (3) · P2 fehlender Buchstabe Wochentage · P3 Bildschirm gedrückt halten · P4 Genie oder Kartoffel (Kommentar) · P5 Ebbinghaus-Kreise (gleich groß)
const EMO:any={de:'GEDRÜCKT HALTEN → EMOJI',en:'PRESS & HOLD → EMOJI',es:'MANTÉN PULSADO → EMOJI',pt:'SEGURA → EMOJI',fr:'RESTE APPUYÉ → EMOJI'};
const BR={n:'',c:'#b08d57',hair:'short',hc:'#4a3728',skin:'#f1c7a3',h:520};
const L:any={
 de:{shr:"📤 SCHICK'S JEMANDEM, DER DURCHFÄLLT",W:WD,lbl:'PRÜFUNG',last:'LETZTE PRÜFUNG',q:['WELCHER SCHLÜSSEL PASST?','DIE SPIEGEL-UHR ZEIGT 10. WIE SPÄT IST ES?','BIST DU EHRLICH?','NACHTEULE ODER FRÜHAUFSTEHER?','WELCHE LINIE IST LÄNGER?'],
  nr:'NR. 2 ✓',exp:'ALLE ZACKEN PASSEN IN DIE LÜCKEN',found:'2 UHR ✓',tap:'AUGEN ZU – 3 SEKUNDEN',pass:'ERWISCHT? 😄',cheat:['WER DAS LIEST,','HAT GESCHUMMELT!'],fin:'GLEICH LANG ✓',mirror:'SPIEGEL',real:'ECHT',
  b1:'EULE',b2:'HAHN',end:['WIE VIELE','HAST DU GESCHAFFT?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SPEICHERN',teaser:'TEIL 5: DONNERSTAG',name:'KOMMISSAR BRANDT',intro:'NUR 5 % SCHAFFEN ALLE'},
 en:{shr:"📤 SEND THIS TO SOMEONE WHO'D FAIL",W:WE,lbl:'TEST',last:'FINAL TEST',q:['WHICH KEY FITS?','THE MIRROR CLOCK SHOWS 10. WHAT TIME IS IT?','ARE YOU HONEST?','NIGHT OWL OR EARLY BIRD?','WHICH LINE IS LONGER?'],
  nr:'NO. 2 ✓',exp:'EVERY TOOTH FITS THE GAPS',found:"2 O'CLOCK ✓",tap:'EYES CLOSED – 3 SECONDS',pass:'GOTCHA? 😄',cheat:["IF YOU'RE READING THIS,",'YOU CHEATED!'],fin:'SAME LENGTH ✓',mirror:'MIRROR',real:'REAL',
  b1:'OWL',b2:'ROOSTER',end:['HOW MANY','DID YOU PASS?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SAVE',teaser:'PART 5: THURSDAY',name:'INSPECTOR BRADLEY',intro:'ONLY 5% PASS THEM ALL'},
 es:{shr:'📤 MÁNDALO A ALGUIEN QUE NO LO SUPERE',W:WS,lbl:'PRUEBA',last:'ÚLTIMA PRUEBA',q:['¿QUÉ LLAVE ABRE?','EL RELOJ DEL ESPEJO MARCA LAS 10. ¿QUÉ HORA ES?','¿ERES HONESTO?','¿BÚHO O MADRUGADOR?','¿QUÉ LÍNEA ES MÁS LARGA?'],
  nr:'N.º 2 ✓',exp:'TODOS LOS DIENTES ENCAJAN',found:'¡LAS 2! ✓',tap:'OJOS CERRADOS – 3 SEGUNDOS',pass:'¿TE PILLÉ? 😄',cheat:['SI ESTÁS LEYENDO ESTO,','¡HICISTE TRAMPA!'],fin:'¡IGUALES! ✓',mirror:'ESPEJO',real:'REAL',
  b1:'BÚHO',b2:'GALLO',end:['¿CUÁNTAS','SUPERASTE?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'GUARDAR',teaser:'PARTE 5: JUEVES',name:'INSPECTOR BERMÚDEZ',intro:'SOLO EL 5 % LAS SUPERA'},
 pt:{shr:'📤 MANDA PRA ALGUÉM QUE NÃO PASSA',W:WP,lbl:'TESTE',last:'ÚLTIMO TESTE',q:['QUAL CHAVE ABRE?','O RELÓGIO NO ESPELHO MOSTRA 10. QUE HORAS SÃO?','VOCÊ É HONESTO?','CORUJA OU MADRUGADOR?','QUAL LINHA É MAIOR?'],
  nr:'Nº 2 ✓',exp:'TODOS OS DENTES ENCAIXAM',found:'2 HORAS ✓',tap:'OLHOS FECHADOS – 3 SEGUNDOS',pass:'TE PEGUEI? 😄',cheat:['SE VOCÊ ESTÁ LENDO ISSO,','VOCÊ TRAPACEOU!'],fin:'IGUAIS ✓',mirror:'ESPELHO',real:'REAL',
  b1:'CORUJA',b2:'GALO',end:['QUANTOS','VOCÊ PASSOU?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SALVAR',teaser:'PARTE 5: QUINTA',name:'DELEGADO BARBOSA',intro:'SÓ 5 % PASSAM EM TODOS'},
 fr:{shr:"📤 ENVOIE ÇA À QUELQU'UN QUI VA ÉCHOUER",W:WF,lbl:'ÉPREUVE',last:'DERNIÈRE ÉPREUVE',q:['QUELLE CLÉ OUVRE ?',"L'HORLOGE DU MIROIR INDIQUE 10 H. QUELLE HEURE EST-IL ?",'TU ES HONNÊTE ?','COUCHE-TARD OU LÈVE-TÔT ?','QUELLE LIGNE EST LA PLUS LONGUE ?'],
  nr:'N° 2 ✓',exp:'TOUTES LES DENTS COLLENT',found:'2 HEURES ✓',tap:'YEUX FERMÉS – 3 SECONDES',pass:'PRIS ? 😄',cheat:['SI TU LIS ÇA,','TU AS TRICHÉ !'],fin:'MÊME LONGUEUR ✓',mirror:'MIROIR',real:'VRAIE HEURE',
  b1:'HIBOU',b2:'COQ',end:['COMBIEN','AS-TU RÉUSSI ?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'ENREGISTRER',teaser:'',name:'COMMISSAIRE BERNARD',intro:'SEULS 5 % RÉUSSISSENT TOUT'},
};
// Phasen: Start-Satz je Prüfung, Countdown-Sätze, Antwort-Satz
const PH=[{s:0,cd:[4,5,6],a:7,end:9},{s:9,cd:[11,12,13],a:14,end:15},{s:15,cd:[18,19,20],a:21,end:22},{s:22,cd:[],a:25,end:26},{s:26,cd:[28,29,30],a:31,end:32}];
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
// ---------- Bühnen ----------
const panel=(ch:any,op=1)=><g opacity={op}><rect x={84} y={486} width={912} height={700} rx={40} fill="#000" opacity={.3} transform="translate(10 16)"/><rect x={84} y={486} width={912} height={700} rx={40} fill="url(#pan)" stroke={N} strokeWidth={10}/>{ch}</g>;
const numc=(x:number,y:number,n:number,hi=false)=><g transform={`translate(${x} ${y})`}><circle r={40} fill={hi?G:N} stroke="#fff" strokeWidth={5}/><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff">{n}</text></g>;

// P1 Schlüssel: Schloss-Profil [3,1,4,2], Schlüssel 2 passt
const TX=[500,590,680,770];
const blade=(y:number,h:number[],fill:string,stroke:string)=>{let d=`M290 ${y-22} L840 ${y-22} L870 ${y} L840 ${y+22}`;for(let k=3;k>=0;k--){const x=TX[k];d+=` L${x+30} ${y+22} L${x+15} ${y+22+h[k]*11} L${x-15} ${y+22+h[k]*11} L${x-30} ${y+22}`;}d+=` L290 ${y+22}Z`;return <path d={d} fill={fill} stroke={stroke} strokeWidth={6} strokeLinejoin="round"/>;};
const KEYS=[[3,1,4,1],[3,1,4,2],[2,1,4,2],[3,2,4,2]];
const P1=(t:number,ans:number)=>panel(<g>
 <g><rect x={190} y={520} width={720} height={150} rx={26} fill="#c9a227" stroke={N} strokeWidth={8}/><rect x={200} y={530} width={700} height={40} rx={16} fill="#e6c34f" opacity={.6}/>
  <circle cx={240} cy={595} r={24} fill={N}/><path d="M232 600 L226 640 L254 640 L248 600Z" fill={N}/>{blade(585,[3,1,4,2],'#3a2a05','none')}</g>
 {KEYS.map((h,i)=>{const y=725+i*125;const hi=t>=ans&&i===1;return <g key={i} transform={`translate(0 ${Math.sin(t*2+i)*3})`}>
  <circle cx={240} cy={y} r={46} fill={hi?'#8fd3c8':'#d9dee5'} stroke={N} strokeWidth={7}/><circle cx={240} cy={y} r={14} fill="#223a62" stroke={N} strokeWidth={5}/>{blade(y,h,hi?'#8fd3c8':'#d9dee5',N)}
  {numc(140,y,i+1,hi)}</g>;})}
 {t>=ans&&<rect x={95} y={790} width={810} height={125} rx={30} fill="none" stroke={R} strokeWidth={10} strokeDasharray={`${1800*cl((t-ans)/.4)} 2000`}/>}</g>);
// P2 Spiegeluhr (zeigt 10:00) -> echt 2:00
const clock=(cx:number,cy:number,r:number,hr:number,mir:boolean)=><g transform={`translate(${cx} ${cy}) ${mir?'scale(-1 1)':''}`}><circle r={r} fill="#fff" stroke={N} strokeWidth={10}/>
 {[...Array(12)].map((_,k)=>{const a=(k+1)/12*Math.PI*2;return <text key={k} x={Math.sin(a)*r*.78} y={-Math.cos(a)*r*.78+r*.1} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={r*.22} fill={N}>{k+1}</text>;})}
 <line x1={0} y1={0} x2={Math.sin(hr/12*Math.PI*2)*r*.5} y2={-Math.cos(hr/12*Math.PI*2)*r*.5} stroke={N} strokeWidth={14} strokeLinecap="round"/><line x1={0} y1={0} x2={0} y2={-r*.72} stroke={N} strokeWidth={9} strokeLinecap="round"/><circle r={12} fill={R}/></g>;
const P2=(t:number,ans:number,X:any)=>{const u=t>=ans?cl((t-ans)/.5):0;return panel(<g>
 <g transform={`translate(${540-170*u} 836)`}><rect x={-230} y={-290} width={460} height={560} rx={40} fill="#bfe3f2" stroke="#8a6a2f" strokeWidth={18}/><path d="M-170 -230 L-60 -230 L-200 40Z" fill="#fff" opacity={.35}/>{clock(0,-20,180,2,true)}
  <text y={235} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={38} fill={N}>{X.mirror}</text></g>
 {u>0&&<g opacity={u} transform="translate(780 816)">{clock(0,0,150,2,false)}<text y={215} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={38} fill="#fff">{X.real}</text></g>}</g>);};
// P3 Augen zu
const P3=(t:number,a:number,ok:number)=>{const blink=Math.sin(t*2)>.0;if(t>=ok)return panel(<g/>);return panel(<g transform="translate(540 836)">
 {[-170,170].map(x=><g key={x} transform={`translate(${x} 0)`}><path d="M-120 0 Q0 90 120 0" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round"/>{[-80,-30,30,80].map(k=><line key={k} x1={k} y1={40-Math.abs(k)*.25} x2={k*1.2} y2={90-Math.abs(k)*.2} stroke="#fff" strokeWidth={10} strokeLinecap="round"/>)}</g>)}
 <text y={-120} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={90} fill="#fff" opacity={blink?.9:.5}>Z z z</text></g>);};
// P4 Eule oder Hahn
const P4=(t:number,a:number,X:any)=>{const p=PB(t,a,.4),p2=PB(t,a+.25,.4);const card=(x:number,em:string,lb:string,col:string,pp:number)=><g transform={`translate(${x} 830) scale(${pp}) rotate(${Math.sin(t*2+x)*2})`}>
  <rect x={-190} y={-220} width={380} height={440} rx={40} fill={col} stroke={N} strokeWidth={9}/><text y={40} textAnchor="middle" fontSize={190}>{em}</text>
  <text y={170} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={lb.length>8?46:56} fill={N}>{lb}</text></g>;
 return panel(<g>{card(305,'🦉',X.b1,'#cdd7ff',p)}{card(775,'🐓',X.b2,'#ffe1b3',p2)}<g transform={`translate(540 830) scale(${PB(t,a+.5,.3)})`}><circle r={58} fill={N}/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={52} fill="#fff">VS</text></g></g>);};
// P5 Müller-Lyer
const P5=(t:number,ans:number)=>{const u=t>=ans?cl((t-ans-.2)/.6):0;const ln=(y:number,out:boolean)=><g><line x1={290} y1={y} x2={790} y2={y} stroke={Y} strokeWidth={16} strokeLinecap="round"/>
 {[290,790].map((x,k)=>{const dir=(k===0?1:-1)*(out?-1:1);return <path key={k} d={`M${x+dir*70} ${y-70} L${x} ${y} L${x+dir*70} ${y+70}`} fill="none" stroke={Y} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round"/>;})}</g>;
 return panel(<g>{ln(700,false)}{ln(980,true)}{u>0&&<g opacity={u}>{[290,790].map(x=><line key={x} x1={x} y1={600} x2={x} y2={1080} stroke="#fff" strokeWidth={6} strokeDasharray="16 12"/>)}</g>}</g>);};
// Untertitel (Test): aktueller Satz, Wort für Wort, aktuelles Wort gelb
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;const seg=w.slice(a,Math.min(w.length,a+4));
 return <div style={{position:'absolute',left:60,right:60,top:1300,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:60,lineHeight:1.1,whiteSpace:'nowrap',color:'#fff',WebkitTextStroke:`12px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .2em',color:a+k===i?Y:'#fff',transform:a+k===i?'scale(1.08)':'none'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const Pruef4:React.FC<{lang:string;cap?:boolean}>=({lang,cap})=>{
 const X=L[lang];const t=useCurrentFrame()/30;const S=sents(X.W);const s=(k:number)=>S[k].a;const D=X.W.duration;
 let cur=PH.findIndex((p,i)=>t>=s(p.s)-(i===0?9:.15)&&t<s(p.end)-.15);const outro=t>=s(32)-.15;if(outro)cur=-1;
 const done=(i:number)=>t>=s(PH[i].a);const ph=cur>=0?PH[cur]:null;const ansT=ph?s(ph.a)-.05:99;
 const cdOn=ph&&ph.cd.length&&t>=s(ph.cd[0])-.05&&t<s(ph.a)-.05;
 const qOn=ph&&!cdOn&&!(t>=ansT&&t<ansT+1.5&&cur!==3);
 const loop=t>D-.5;
 let stage:any=null;
 if(cur===0||loop)stage=P1(t,loop?99:ansT);if(cur===1)stage=P2(t,ansT,X);if(cur===2)stage=P3(t,s(17),ansT);if(cur===3)stage=P4(t,s(22)+.15,X);if(cur===4)stage=P5(t,ansT);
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
   {fig(200,1870,'pf4_'+lang,BR,X.name,.85,{hat:'black',look:8,arm:(t>=ansT&&t<ansT+2.5)||outro?'up':'down'})}
   {vign}
   <rect width={1080} height={1920} filter="url(#grain)"/>
   {cdOn&&countdown(t,S,ph!.cd)}
   {ph&&cur<3&&stamp(t,ansT,1.4,[X.nr,X.found,X.pass][cur],Math.max(520,[X.nr,X.found,X.pass][cur].length*52+120),80)}
   {cur===4&&stamp(t,ansT,1.6,X.fin,Math.max(480,X.fin.length*56+120),86)}
   {flash(t,ph?s(ph.a):-9)}
  </svg>
  {ph&&<div style={{position:'absolute',left:0,right:0,top:96,textAlign:'center',transform:`scale(${pop})`}}>
   <span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:44,padding:'8px 28px',borderRadius:18,border:`6px solid ${N}`}}>{cur===4?X.last:`${X.lbl} ${cur+1}/5`}</span></div>}
  {qOn&&<div style={{position:'absolute',left:90,right:90,top:200,textAlign:'center',transform:`scale(${pop})`}}>
   <span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:X.q[cur].length>26?54:62,lineHeight:1.12,padding:'20px 34px',borderRadius:28,border:`7px solid ${N}`,boxShadow:'0 10px 0 #0b1d33'}}>{X.q[cur]}</span></div>}
  {cur===0&&t<s(2)&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:R,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:48,padding:'10px 30px',borderRadius:20,border:`6px solid ${N}`,transform:`rotate(-3deg) scale(${PB(t,.1,.35)})`}}>{X.intro}</span></div>}
  {cur===0&&t>=s(8)-.1&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(8)-.1,.3)})`}}>{X.exp}</span></div>}
  {cur===3&&t>=s(24)-.1&&<div style={{position:'absolute',left:0,right:0,top:1240,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'12px 30px',borderRadius:22,border:`7px solid ${N}`,boxShadow:'0 8px 0 #0b1d33',transform:`scale(${PB(t,s(24)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {EMO[lang]} 🦉 / 🐓</span></div>}
  {cur===2&&t>=s(17)-.1&&t<ansT&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:52,padding:'8px 30px',borderRadius:18,border:`6px solid ${N}`}}>{X.tap}</span></div>}
  {outro&&!loop&&<div style={{position:'absolute',left:90,right:90,top:300,textAlign:'center'}}>
   <div style={{transform:`scale(${PB(t,s(32)-.15,.4)})`}}><div style={{fontFamily:FONT,fontWeight:700,fontSize:96,color:Y,lineHeight:1.05,textShadow:'0 8px 0 #0b1d33'}}>{X.end[0]}<br/>{X.end[1]}</div>
    <div style={{marginTop:36,display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:62,padding:'12px 34px',borderRadius:26,border:`8px solid ${N}`}}>{X.endS}</div></div>
   {t>=s(34)-.1&&<div style={{marginTop:70,transform:`scale(${PB(t,s(34)-.1,.35)})`}}><svg width={120} height={152} viewBox="-75 -95 150 190"><path d="M-60 -85 h120 v170 l-60 -45 l-60 45Z" fill={Y} stroke={N} strokeWidth={9} strokeLinejoin="round"/></svg>
    <div style={{display:'inline-block',marginTop:10,background:'#fff',color:N,fontFamily:FONT,fontWeight:700,fontSize:56,padding:'8px 30px',borderRadius:18,border:`6px solid ${N}`}}>{X.save}</div></div>}
   
  </div>}
  {outro&&!loop&&t>=s(33)-.1&&<div style={{position:'absolute',left:0,right:0,top:1130,textAlign:'center'}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(33)-.1,.35)})`}}>{X.shr}</span></div>}
  {cur===2&&t>=ansT&&<div style={{position:'absolute',left:90,right:90,top:740,textAlign:'center',transform:`scale(${PB(t,ansT,.35)})`}}><div style={{fontFamily:FONT,fontWeight:700,fontSize:66,lineHeight:1.1,color:Y,textShadow:'0 6px 0 #0b1d33'}}>{X.cheat[0]}<br/>{X.cheat[1]} 😄</div></div>}
  {cap&&<Caps W={X.W} t={t}/>}
 </AbsoluteFill>;
};
export const Pruef4DE:React.FC=()=><Pruef4 lang="de"/>; export const Pruef4EN:React.FC=()=><Pruef4 lang="en"/>;
export const Pruef4ES:React.FC=()=><Pruef4 lang="es"/>; export const Pruef4PT:React.FC=()=><Pruef4 lang="pt"/>;
export const Pruef4FR:React.FC=()=><Pruef4 lang="fr"/>;
