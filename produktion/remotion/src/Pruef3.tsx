import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,sents,countdown,stamp,fig,flash,vign} from './kit';
import WD from './w_pruef3_de.json'; import WE from './w_pruef3_en.json'; import WS from './w_pruef3_es.json'; import WP from './w_pruef3_pt.json'; import WF from './w_pruef3_fr.json';
// „5 Prüfungen – Teil 3“ (Do 10.12.). Gleiches 37-Satz-Gerüst wie Pruef2.
// P1 Schatten der Tasse (3) · P2 fehlender Buchstabe Wochentage · P3 Bildschirm gedrückt halten · P4 Genie oder Kartoffel (Kommentar) · P5 Ebbinghaus-Kreise (gleich groß)
const EMO:any={de:'GEDRÜCKT HALTEN → EMOJI',en:'PRESS & HOLD → EMOJI',es:'MANTÉN PULSADO → EMOJI',pt:'SEGURA → EMOJI',fr:'RESTE APPUYÉ → EMOJI'};
const BR={n:'',c:'#b08d57',hair:'short',hc:'#4a3728',skin:'#f1c7a3',h:520};
const L:any={
 de:{shr:"📤 SCHICK'S JEMANDEM, DER DURCHFÄLLT",W:WD,lbl:'PRÜFUNG',last:'LETZTE PRÜFUNG',q:['WELCHER SCHATTEN GEHÖRT ZUR TASSE?','WELCHER BUCHSTABE FEHLT?','BIST DU SCHLAU?','GENIE ODER KARTOFFEL?','WELCHER ORANGE KREIS IST GRÖSSER?'],
  nr:'NR. 3 ✓',exp:'HENKEL RECHTS + KEINE UNTERTASSE',found:'S = SONNTAG ✓',tap:'GEDRÜCKT HALTEN',pass:'BESTANDEN ✓',fin:'GLEICH GROSS ✓',seq:['M','D','M','D','F','S'],ans:'S',
  b1:'GEHIRN',b2:'KARTOFFEL',end:['WIE VIELE','HAST DU GESCHAFFT?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SPEICHERN',teaser:'TEIL 4: MONTAG',name:'KOMMISSAR BRANDT',intro:'NUR 5 % SCHAFFEN ALLE'},
 en:{shr:"📤 SEND THIS TO SOMEONE WHO'D FAIL",W:WE,lbl:'TEST',last:'FINAL TEST',q:['WHICH SHADOW BELONGS TO THE CUP?','WHICH LETTER IS MISSING?','ARE YOU SMART?','GENIUS OR POTATO?','WHICH ORANGE CIRCLE IS BIGGER?'],
  nr:'NO. 3 ✓',exp:'HANDLE RIGHT + NO SAUCER',found:'S = SUNDAY ✓',tap:'PRESS AND HOLD',pass:'PASSED ✓',fin:'SAME SIZE ✓',seq:['M','T','W','T','F','S'],ans:'S',
  b1:'BRAIN',b2:'POTATO',end:['HOW MANY','DID YOU PASS?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SAVE',teaser:'PART 4: MONDAY',name:'INSPECTOR BRADLEY',intro:'ONLY 5% PASS THEM ALL'},
 es:{shr:"📤 MÁNDALO A ALGUIEN QUE NO LO SUPERE",W:WS,lbl:'PRUEBA',last:'ÚLTIMA PRUEBA',q:['¿QUÉ SOMBRA ES LA DE LA TAZA?','¿QUÉ LETRA FALTA?','¿ERES LISTO?','¿GENIO O PAPA?','¿QUÉ CÍRCULO NARANJA ES MÁS GRANDE?'],
  nr:'N.º 3 ✓',exp:'ASA A LA DERECHA + SIN PLATO',found:'D = DOMINGO ✓',tap:'MANTÉN PULSADO',pass:'¡SUPERADA! ✓',fin:'¡IGUALES! ✓',seq:['L','M','X','J','V','S'],ans:'D',
  b1:'CEREBRO',b2:'PAPA',end:['¿CUÁNTAS','SUPERASTE?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'GUARDAR',teaser:'PARTE 4: LUNES',name:'INSPECTOR BERMÚDEZ',intro:'SOLO EL 5 % LAS SUPERA'},
 pt:{shr:"📤 MANDA PRA ALGUÉM QUE NÃO PASSA",W:WP,lbl:'TESTE',last:'ÚLTIMO TESTE',q:['QUAL SOMBRA É DA XÍCARA?','QUAL LETRA ESTÁ FALTANDO?','VOCÊ É ESPERTO?','GÊNIO OU BATATA?','QUAL CÍRCULO LARANJA É MAIOR?'],
  nr:'Nº 3 ✓',exp:'ALÇA À DIREITA + SEM PIRES',found:'D = DOMINGO ✓',tap:'SEGURE O DEDO',pass:'PASSOU ✓',fin:'IGUAIS ✓',seq:['S','T','Q','Q','S','S'],ans:'D',
  b1:'CÉREBRO',b2:'BATATA',end:['QUANTOS','VOCÊ PASSOU?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SALVAR',teaser:'PARTE 4: SEGUNDA',name:'DELEGADO BARBOSA',intro:'SÓ 5 % PASSAM EM TODOS'},
 fr:{shr:"📤 ENVOIE ÇA À QUELQU'UN QUI VA ÉCHOUER",W:WF,lbl:'ÉPREUVE',last:'DERNIÈRE ÉPREUVE',q:["QUELLE OMBRE APPARTIENT À LA TASSE ?",'QUELLE LETTRE MANQUE ?','TU ES MALIN ?','GÉNIE OU PATATE ?','QUEL CERCLE ORANGE EST LE PLUS GRAND ?'],
  nr:'N° 3 ✓',exp:'ANSE À DROITE + PAS DE SOUCOUPE',found:'D = DIMANCHE ✓',tap:'MAINTIENS TON DOIGT',pass:'RÉUSSI ✓',fin:'PAREILS ✓',seq:['L','M','M','J','V','S'],ans:'D',
  b1:'CERVEAU',b2:'PATATE',end:['COMBIEN','AS-TU RÉUSSI ?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'ENREGISTRER',teaser:'',name:'COMMISSAIRE BERNARD',intro:'SEULS 5 % RÉUSSISSENT TOUT'},
};
// Phasen: Start-Satz je Prüfung, Countdown-Sätze, Antwort-Satz
const PH=[{s:0,cd:[4,5,6],a:7,end:9},{s:9,cd:[11,12,13],a:14,end:15},{s:15,cd:[18,19,20],a:21,end:22},{s:22,cd:[],a:25,end:26},{s:26,cd:[28,29,30],a:31,end:32}];
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
// ---------- Bühnen ----------
const panel=(ch:any,op=1)=><g opacity={op}><rect x={84} y={486} width={912} height={700} rx={40} fill="#000" opacity={.3} transform="translate(10 16)"/><rect x={84} y={486} width={912} height={700} rx={40} fill="url(#pan)" stroke={N} strokeWidth={10}/>{ch}</g>;
const numc=(x:number,y:number,n:number,hi=false)=><g transform={`translate(${x} ${y})`}><circle r={40} fill={hi?G:N} stroke="#fff" strokeWidth={5}/><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff">{n}</text></g>;

// P1 Tasse + 4 Schatten
const cup=(x:number,y:number,s:number,fill:string,handle:number,saucer:boolean,stroke=true)=><g transform={`translate(${x} ${y}) scale(${s})`}>
 {saucer&&<ellipse cx={0} cy={58} rx={110} ry={20} fill={fill} stroke={stroke?N:'none'} strokeWidth={6}/>}
 {handle!==0&&<path d={`M${handle*52} -30 q${handle*60} 0 ${handle*60} 34 q0 34 ${-handle*60} 34`} fill="none" stroke={fill} strokeWidth={22}/>}
 {handle!==0&&stroke&&<path d={`M${handle*52} -30 q${handle*60} 0 ${handle*60} 34 q0 34 ${-handle*60} 34`} fill="none" stroke={N} strokeWidth={30} opacity={.0}/>}
 <path d="M-70 -60 L70 -60 L56 50 Q54 60 44 60 L-44 60 Q-54 60 -56 50Z" fill={fill} stroke={stroke?N:'none'} strokeWidth={6}/>
 {stroke&&<rect x={-70} y={-66} width={140} height={14} rx={6} fill="#fff" stroke={N} strokeWidth={5}/>}</g>;
const SH=[{h:-1,s:false},{h:0,s:false},{h:1,s:false},{h:1,s:true}];
const P1=(t:number,ans:number)=>panel(<g>
 <g transform={`translate(520 ${680+Math.sin(t*2)*6})`}>{cup(0,0,1.7,'#f4a261',1,false)}</g>
 {[215,440,665,880].map((x,i)=><g key={i}>{cup(x,990,.85,'#0d1a33',SH[i].h,SH[i].s,false)}{numc(x,1120,i+1,t>=ans&&i===2)}</g>)}
 {t>=ans&&<ellipse cx={690} cy={985} rx={118} ry={100} fill="none" stroke={R} strokeWidth={11} strokeDasharray={`${760*cl((t-ans)/.4)} 1000`}/>}</g>);
// P2 Wochentage
const P2=(t:number,ans:number,X:any)=>panel(<g>{[...X.seq,'?'].map((c:string,i:number)=>{const x=150+i*130,y=850;const q=i===6;const pp=PB(t,.0,.1);
 return <g key={i} transform={`translate(${x} ${y+Math.sin(t*2+i)*6})`}><rect x={-56} y={-70} width={112} height={140} rx={22} fill={q?(t>=ans?G:Y):C} stroke={N} strokeWidth={7}/>
  <text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={92} fill={q&&t>=ans?'#fff':N}>{q&&t>=ans?X.ans:c}</text></g>;})}</g>);
// P3 gedrückt halten
const P3=(t:number,a:number,ok:number)=>{const u=cl((t-a)/Math.max(.1,ok-a));const C2=2*Math.PI*150;
 return panel(<g transform="translate(540 836)"><circle r={150} fill="none" stroke="#2e4a78" strokeWidth={24}/><circle r={150} fill="none" stroke={Y} strokeWidth={24} strokeDasharray={`${C2*u} ${C2}`} transform="rotate(-90)" strokeLinecap="round"/>
  <g transform={`translate(0 ${10+Math.sin(t*6)*3})`}><path d="M-22 70 L-22 -60 Q-22 -86 0 -86 Q22 -86 22 -60 L22 -6 Q60 -14 66 14 L66 70 Q66 110 26 110 L-6 110 Q-40 110 -56 80 L-80 40 Q-90 20 -70 14 Q-54 10 -40 30 L-22 50Z" fill="#f1c7a3" stroke={N} strokeWidth={8} strokeLinejoin="round"/></g>
  {t>=ok&&<circle r={150+80*cl((t-ok)/.5)} fill="none" stroke="#fff" strokeWidth={8} opacity={1-cl((t-ok)/.5)}/>}</g>);};
// P4 Genie oder Kartoffel
const P4=(t:number,a:number,X:any)=>{const p=PB(t,a,.4),p2=PB(t,a+.25,.4);const card=(x:number,em:string,lb:string,col:string,pp:number)=><g transform={`translate(${x} 830) scale(${pp}) rotate(${Math.sin(t*2+x)*2})`}>
  <rect x={-190} y={-220} width={380} height={440} rx={40} fill={col} stroke={N} strokeWidth={9}/><text y={40} textAnchor="middle" fontSize={190}>{em}</text>
  <text y={170} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={lb.length>8?46:56} fill={N}>{lb}</text></g>;
 return panel(<g>{card(305,'🧠',X.b1,'#ffd6e7',p)}{card(775,'🥔',X.b2,'#f6deb0',p2)}<g transform={`translate(540 830) scale(${PB(t,a+.5,.3)})`}><circle r={58} fill={N}/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={52} fill="#fff">VS</text></g></g>);};
// P5 Ebbinghaus
const P5=(t:number,ans:number)=>{const u=t>=ans?cl((t-ans-.3)/.8):0;const ring=(cx:number,big:boolean)=>[...Array(big?6:10)].map((_,i)=>{const a=i/(big?6:10)*Math.PI*2;const d=big?150:84;return <circle key={i} cx={cx+Math.cos(a)*d} cy={836+Math.sin(a)*d} r={big?68:20} fill="#9fb3c8" opacity={1-u*.85}/>;});
 return panel(<g>{ring(300,true)}{ring(780,false)}<circle cx={300} cy={836} r={58} fill="#f28c28" stroke={N} strokeWidth={4}/><circle cx={780} cy={836} r={58} fill="#f28c28" stroke={N} strokeWidth={4}/>
  {u>0&&<g opacity={u}><line x1={300} y1={760} x2={780} y2={760} stroke="#fff" strokeWidth={5} strokeDasharray="14 10"/><line x1={300} y1={912} x2={780} y2={912} stroke="#fff" strokeWidth={5} strokeDasharray="14 10"/></g>}</g>);};

// Untertitel (Test): aktueller Satz, Wort für Wort, aktuelles Wort gelb
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;const seg=w.slice(a,Math.min(w.length,a+4));
 return <div style={{position:'absolute',left:60,right:60,top:1300,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:60,lineHeight:1.1,whiteSpace:'nowrap',color:'#fff',WebkitTextStroke:`12px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .2em',color:a+k===i?Y:'#fff',transform:a+k===i?'scale(1.08)':'none'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const Pruef3:React.FC<{lang:string;cap?:boolean}>=({lang,cap})=>{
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
   {fig(200,1870,'pf3_'+lang,BR,X.name,.85,{hat:'black',look:8,arm:(t>=ansT&&t<ansT+2.5)||outro?'up':'down'})}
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
  {cur===3&&t>=s(24)-.1&&<div style={{position:'absolute',left:0,right:0,top:1240,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'12px 30px',borderRadius:22,border:`7px solid ${N}`,boxShadow:'0 8px 0 #0b1d33',transform:`scale(${PB(t,s(24)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {EMO[lang]} 🧠 / 🥔</span></div>}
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
export const Pruef3DE:React.FC=()=><Pruef3 lang="de"/>; export const Pruef3EN:React.FC=()=><Pruef3 lang="en"/>;
export const Pruef3ES:React.FC=()=><Pruef3 lang="es"/>; export const Pruef3PT:React.FC=()=><Pruef3 lang="pt"/>;
export const Pruef3FR:React.FC=()=><Pruef3 lang="fr"/>;
