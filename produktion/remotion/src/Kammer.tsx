import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,cl,eio,PB,FONT,sents,cards,countdown,vign,fig,cam,flash} from './kit';
import WD from './w_kam_de.json'; import WE from './w_kam_en.json'; import WS from './w_kam_es.json'; import WP from './w_kam_pt.json'; import WF from './w_kam_fr.json';
// Viral-Nachbau „Drei Türen / Kammern“: Feuer, Bogenschützen, Löwen ohne Futter seit 3 Jahren → Tür 3 (verhungert).
// 20 Sätze: 0 Hook · 1 Malik · 2/3 Tür 1 Flammen · 4/5 Tür 2 Bogenschützen · 6/7 Tür 3 Löwen · 8 welche · 9 5 Sek · 10-14 Countdown · 15 Tür 3 · 16 verhungert · 17 hattest du · 18/19 Emoji
const L:any={
 de:{W:WD,name:'RITTER MALIK',emo:'👑 = GEWUSST · 🦁 = NICHT',sign:'3 JAHRE OHNE FUTTER',cards:{0:['3 TÜREN –','NUR 1 ÜBERLEBT'],2:['TÜR 1: FEUER'],4:['TÜR 2: PFEILE'],6:['TÜR 3: LÖWEN'],8:['WELCHE TÜR?'],9:['5 SEKUNDEN!'],15:['TÜR 3!'],16:['LÄNGST','VERHUNGERT'],17:['HATTEST DU’S?']}},
 en:{W:WE,name:'SIR MALIK',emo:'👑 = GOT IT · 🦁 = NOPE',sign:'NO FOOD FOR 3 YEARS',cards:{0:['3 DOORS –','ONLY 1 SURVIVES'],2:['DOOR 1: FIRE'],4:['DOOR 2: ARROWS'],6:['DOOR 3: LIONS'],8:['WHICH DOOR?'],9:['5 SECONDS!'],15:['DOOR 3!'],16:['STARVED','LONG AGO'],17:['DID YOU GET IT?']}},
 es:{W:WS,name:'CABALLERO MALIK',emo:'👑 = LO SABÍA · 🦁 = NO',sign:'3 AÑOS SIN COMIDA',cards:{0:['3 PUERTAS –','SOLO 1 SOBREVIVE'],2:['PUERTA 1: FUEGO'],4:['PUERTA 2: FLECHAS'],6:['PUERTA 3: LEONES'],8:['¿QUÉ PUERTA?'],9:['¡5 SEGUNDOS!'],15:['¡PUERTA 3!'],16:['MURIERON','DE HAMBRE'],17:['¿LO SABÍAS?']}},
 pt:{W:WP,name:'CAVALEIRO MALIK',emo:'👑 = ACERTEI · 🦁 = NÃO',sign:'3 ANOS SEM COMIDA',cards:{0:['3 PORTAS –','SÓ 1 SOBREVIVE'],2:['PORTA 1: FOGO'],4:['PORTA 2: FLECHAS'],6:['PORTA 3: LEÕES'],8:['QUE PORTA?'],9:['5 SEGUNDOS!'],15:['PORTA 3!'],16:['MORRERAM','DE FOME'],17:['ACERTASTE?']}},
 fr:{W:WF,name:'CHEVALIER MALIK',emo:'👑 = TROUVÉ · 🦁 = RATÉ',sign:'3 ANS SANS NOURRITURE',cards:{0:['3 PORTES –','1 SEULE SURVIT'],2:['PORTE 1 : FEU'],4:['PORTE 2 : FLÈCHES'],6:['PORTE 3 : LIONS'],8:['QUELLE PORTE ?'],9:['5 SECONDES !'],15:['PORTE 3 !'],16:['MORTS','DE FAIM'],17:['TU L’AVAIS ?']}},
};
const MALIK={n:'',c:'#8d99ae',hair:'short',hc:'#2b1d14',skin:'#b07a4f',h:500,beard:'#2b1d14'};
const DX=[185,540,895],DY=1320,DW=300,DH=640;
const doorPath=(x:number,w:number,h:number)=>`M${x-w/2} ${DY} L${x-w/2} ${DY-h+w/2} A${w/2} ${w/2} 0 0 1 ${x+w/2} ${DY-h+w/2} L${x+w/2} ${DY} Z`;
const flames=(x:number,t:number,s=1)=><g transform={`translate(${x} ${DY}) scale(${s})`}>
 {[-80,-40,0,40,80].map((dx,i)=>{const h=170+50*Math.sin(t*9+i*1.7);return <path key={i} d={`M${dx-38} 0 Q${dx-40} ${-h*.5} ${dx} ${-h} Q${dx+40} ${-h*.5} ${dx+38} 0Z`} fill={i%2?'#ff8c42':'#e63946'} stroke={N} strokeWidth={4}/>;})}
 {[-60,0,60].map((dx,i)=>{const h=100+30*Math.sin(t*11+i);return <path key={'y'+i} d={`M${dx-22} 0 Q${dx-24} ${-h*.5} ${dx} ${-h} Q${dx+24} ${-h*.5} ${dx+22} 0Z`} fill="#ffd166"/>;})}
</g>;
const archer=(x:number,y:number,s:number,t:number,i:number)=><g transform={`translate(${x} ${y+Math.sin(t*3+i)*2}) scale(${s})`}>
 <rect x={-26} y={-110} width={52} height={90} rx={14} fill="#6b4226" stroke={N} strokeWidth={5}/>
 <rect x={-20} y={-20} width={14} height={40} fill={N}/><rect x={6} y={-20} width={14} height={40} fill={N}/>
 <circle cy={-140} r={30} fill="#e0ac69" stroke={N} strokeWidth={5}/><path d="M-32 -146 Q0 -190 32 -146Z" fill="#7a8a99" stroke={N} strokeWidth={5}/>
 <path d="M44 -150 Q86 -95 44 -40" stroke="#8d5a2b" strokeWidth={8} fill="none"/><line x1={44} y1={-150} x2={44} y2={-40} stroke="#fff" strokeWidth={2}/>
 <line x1={-10} y1={-95} x2={92} y2={-95} stroke={N} strokeWidth={5}/><path d="M92 -95 L78 -104 L78 -86Z" fill="#c0c0c0" stroke={N} strokeWidth={3}/>
</g>;
const lion=(x:number,y:number,s:number,o:{shadow?:boolean,ghost?:number,t:number,i:number})=>{const sh=o.shadow;const body=sh?'#4b5275':'#e0a458',mane=sh?'#363c5c':'#a0522d';
 const g=o.ghost||0;const gy=-g*160,op=sh?1:1-g*.35;
 return <g transform={`translate(${x} ${y+gy}) scale(${s})`} opacity={op}>
  <ellipse cx={20} cy={-40} rx={78} ry={42} fill={g?'#ffffff':body} stroke={N} strokeWidth={5} opacity={g?.85:1}/>
  <path d="M90 -50 Q130 -70 120 -20" stroke={g?'#fff':body} strokeWidth={10} fill="none"/>
  <circle cx={-50} cy={-70} r={52} fill={g?'#f1f1f1':mane} stroke={N} strokeWidth={5}/>
  <circle cx={-50} cy={-66} r={34} fill={g?'#ffffff':body} stroke={N} strokeWidth={4}/>
  {sh?<g><circle cx={-62} cy={-72} r={5} fill="#3a3f5a"/><circle cx={-38} cy={-72} r={5} fill="#3a3f5a"/></g>
   :<g><path d="M-68 -74 l10 8 M-58 -74 l-10 8" stroke={N} strokeWidth={4}/><path d="M-42 -74 l10 8 M-32 -74 l-10 8" stroke={N} strokeWidth={4}/></g>}
  {g>0&&<ellipse cx={-50} cy={-136} rx={30} ry={9} fill="none" stroke={Y} strokeWidth={6}/>}
 </g>;};
const Kammer:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;
 const dur=S[S.length-1].b+1;
 const op=(k:number)=>eio((t-s(k)+.1)/.5); // Tür k öffnen
 const o1=op(2),o2=op(4),o3=op(6);
 const sol=t>=s(15)-.05; const ghost=t>=s(16)?eio((t-s(16))/1.4):0;
 const hi=(i:number)=>t<s(8)?(i===0&&t>=s(2)&&t<s(4))||(i===1&&t>=s(4)&&t<s(6))||(i===2&&t>=s(6)):false;
 const walk=sol?eio((t-s(15))/1.2):0; const kx=540+walk*170, ksc=1.0-walk*.2, ky=1880-walk*80;
 const bob=Math.sin(t*2.4)*4;
 return <AbsoluteFill style={{background:'#2b3048'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <g transform={cam(t,dur,s(15))}>
   {/* Burghalle */}
   <rect width={1080} height={1920} fill="#3d4463"/>
   {[...Array(16)].map((_,r)=>[...Array(6)].map((_,c)=><rect key={'b'+r+'_'+c} x={c*190-(r%2)*95} y={r*96} width={182} height={88} rx={10} fill="#4a5275" opacity={.55}/>))}
   <rect y={1320} width={1080} height={600} fill="#5a4a3a"/>
   {[...Array(7)].map((_,i)=><line key={'fl'+i} x1={0} y1={1360+i*80} x2={1080} y2={1360+i*80} stroke="#4a3b2d" strokeWidth={5}/>)}
   {/* Fackeln */}
   {[362,718].map((x,i)=><g key={'t'+i} transform={`translate(${x} 860)`}><rect x={-8} y={0} width={16} height={70} fill="#6b4226" stroke={N} strokeWidth={4}/><path d={`M-18 0 Q-20 -40 0 ${-62-6*Math.sin(t*10+i)} Q20 -40 18 0Z`} fill="#ff8c42" stroke={N} strokeWidth={4}/><path d="M-8 0 Q-8 -20 0 -34 Q8 -20 8 0Z" fill="#ffd166"/><circle r={120} fill="#ffb347" opacity={.08+.03*Math.sin(t*8+i)}/></g>)}
   {/* Türen */}
   {DX.map((x,i)=>{const o=[o1,o2,o3][i];const inner=['#3a0d0d','#1d1d24','#11131c'][i];return <g key={'d'+i}>
    <path d={doorPath(x,DW+40,DH+30)} fill="#6e6a6a" stroke={N} strokeWidth={8}/>
    <path d={doorPath(x,DW,DH)} fill={inner} stroke={N} strokeWidth={6}/>
    <clipPath id={'kc'+i}><path d={doorPath(x,DW,DH)}/></clipPath>
    <g clipPath={`url(#kc${i})`}>
     {i===0&&o>0&&<g>{flames(x,t,1.05)}<rect x={x-DW/2} y={DY-DH} width={DW} height={DH} fill="#ff6b35" opacity={.18+.06*Math.sin(t*12)}/></g>}
     {i===1&&o>0&&<g>{[-80,0,80].map((dx,k)=>archer(x+dx*1.15-34,DY-20-(k===1?50:0),1.05,t,k))}</g>}
     {i===2&&o>0&&<g>
      {[-70,10,80].map((dx,k)=>lion(x+dx*1.05-10,DY-30-(k===1?80:0),.74,{shadow:!sol,ghost:sol?ghost:0,t,i:k}))}
      {sol&&<g opacity={ghost}><path d={`M${x-DW/2} ${DY-DH+130} L${x-DW/2+70} ${DY-DH+130} M${x-DW/2} ${DY-DH+130} L${x-DW/2+50} ${DY-DH+180}`} stroke="#ddd" strokeWidth={3}/></g>}
     </g>}
     {/* Türblatt schwingt auf */}
     <g transform={`translate(${x-DW/2} 0) scale(${1-o*.88} 1) translate(${-(x-DW/2)} 0)`}>
      <path d={doorPath(x,DW,DH)} fill="#8d5a2b" stroke={N} strokeWidth={6}/>
      {[-60,0,60].map(dx=><line key={dx} x1={x+dx} y1={DY-DH+40} x2={x+dx} y2={DY} stroke="#6b4226" strokeWidth={6}/>)}
      <circle cx={x+DW/2-34} cy={DY-DH/2} r={12} fill={Y} stroke={N} strokeWidth={4}/>
     </g>
    </g>
    {hi(i)&&<path d={doorPath(x,DW+16,DH+8)} fill="none" stroke={Y} strokeWidth={10} opacity={.7+.3*Math.sin(t*8)}/>}
    {/* Nummernschild */}
    <g transform={`translate(${x} ${DY-DH-60})`}><circle r={44} fill={sol&&i===2?G:'#f3ead8'} stroke={N} strokeWidth={7}/><text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={64} fill={sol&&i===2?'#fff':N}>{i+1}</text></g>
    {sol&&i<2&&<g transform={`translate(${x} ${DY-DH/2}) scale(${PB(t,s(15)+.15*i,.35)})`}><path d="M-80 -80 L80 80 M80 -80 L-80 80" stroke={R} strokeWidth={26} strokeLinecap="round"/></g>}
   </g>;})}
   {/* Schild Tür 3 + leerer Napf */}
   {t>=s(7)-.1&&<g transform={`translate(895 ${DY+60}) scale(${PB(t,s(7)-.1,.4)})`}><rect x={-170} y={-34} width={340} height={68} rx={14} fill="#f3ead8" stroke={N} strokeWidth={5}/><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={X.sign.length>18?30:34} fill={N}>{X.sign}</text></g>}
   {t>=s(7)+.2&&<g transform={`translate(${895+120} ${DY+140})`}><path d="M-46 0 L46 0 L34 30 L-34 30Z" fill="#9aa5b1" stroke={N} strokeWidth={5}/><path d="M-40 -2 Q0 -14 40 -2" stroke="#ddd" strokeWidth={2} fill="none"/></g>}
   {sol&&<g transform={`translate(895 ${DY-DH-60}) scale(${PB(t,s(15),.4)})`}><circle r={60} fill="none" stroke={G} strokeWidth={10}/></g>}
   {/* Malik */}
   {fig(kx,ky+bob*.3,'kam_malik',MALIK,X.name,ksc,{look:sol?10:0,grin:sol,sad:!sol&&t>=s(2)&&t<s(8),arm:t>=s(8)&&t<s(9)?'up':'down'})}
   <g transform={`translate(${kx+ksc*74} ${ky-ksc*250+bob*.3}) rotate(12) scale(${ksc})`}><rect x={-7} y={-150} width={14} height={170} fill="#d9dde3" stroke={N} strokeWidth={4}/><rect x={-34} y={14} width={68} height={14} rx={6} fill={Y} stroke={N} strokeWidth={4}/><rect x={-8} y={26} width={16} height={40} fill="#6b4226" stroke={N} strokeWidth={4}/></g>
   </g>
   {flash(t,s(15))}
   {vign}
   {t<s(10)-.05&&cards(t,S,Object.fromEntries(Object.entries(X.cards).filter(([k])=>+k<10)),[8])}
   {t>=s(15)-.05&&cards(t,S,Object.fromEntries(Object.entries(X.cards).filter(([k])=>+k>=15)),[15])}
   {t<s(15)-.05&&countdown(t,S,[10,11,12,13,14])}
  </svg>
  {cap&&!sol&&<Caps W={X.W} t={t}/>}
  {t>=s(18)-.1&&<div style={{position:'absolute',left:0,right:0,top:1700,textAlign:'center'}}><span style={{display:'inline-block',background:'#fff',color:N,fontFamily:FONT,fontWeight:700,fontSize:50,padding:'14px 34px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(18)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {X.emo}</span></div>}
 </AbsoluteFill>;
};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:470,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const KM:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Kammer lang={lang} cap={cap}/>;
