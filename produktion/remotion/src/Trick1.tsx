import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,P,PB,FONT,CAST,sents,cards,countdown,stamp,fig,cam,flash,vign,bubble} from './kit';
import WD from './w_trick1_de.json'; import WE from './w_trick1_en.json'; import WS from './w_trick1_es.json'; import WP from './w_trick1_pt.json';
// 15-s-Trickfrage #1: Gehört dir, andere benutzen es öfter -> dein Name. 0 Hook,1 Hinweis,2 Frage,3-5 Countdown,6 Antwort,7 Outro
const L:any={
 de:{W:WD,done:'DEIN NAME!',badge:'HALLO, ICH HEISSE',cards:{0:['NUR 3','SEKUNDEN!'],1:['GEHÖRT DIR,','ANDERE NUTZEN ES'],2:['WAS IST','ES?']}},
 en:{W:WE,done:'YOUR NAME!',badge:'HELLO, MY NAME IS',cards:{0:['ONLY 3','SECONDS!'],1:['YOURS, BUT','OTHERS USE IT'],2:['WHAT IS','IT?']}},
 es:{W:WS,done:'¡TU NOMBRE!',badge:'HOLA, ME LLAMO',cards:{0:['¡SOLO 3','SEGUNDOS!'],1:['ES TUYO, PERO','LO USAN OTROS'],2:['¿QUÉ','ES?']}},
 pt:{W:WP,done:'O TEU NOME!',badge:'OLÁ, CHAMO-ME',cards:{0:['SÓ 3','SEGUNDOS!'],1:['É TEU, MAS','OS OUTROS USAM'],2:['O QUE','É?']}},
};
const Trick:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;const dur=(X.W as any).duration;
  const ans=s(6),open=t>=ans;const pop=PB(t,ans,.4);
  const bx=540,by=980;
  return <AbsoluteFill style={{background:'#2b2440'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,ans,540,1100)}>
    <rect width={1080} height={1920} fill={open?'#ffe9a8':'#c9b8f0'}/>
    {[...Array(14)].map((_,i)=><path key={i} d={`M540 1000 L${540+Math.cos(i*Math.PI/7+t*.3)*1600} ${1000+Math.sin(i*Math.PI/7+t*.3)*1600} L${540+Math.cos(i*Math.PI/7+.2+t*.3)*1600} ${1000+Math.sin(i*Math.PI/7+.2+t*.3)*1600}Z`} fill="#fff" opacity={.18}/>)}
    <rect y={1560} width={1080} height={360} fill={open?'#e9c46a':'#9d8ad6'} stroke={N} strokeWidth={8}/>
    {fig(170,1820,'t1_lea_'+lang,{...CAST.lea},'',.72,{arm:t>=s(1)?'up':'down',grin:open})}
    {fig(910,1820,'t1_tom_'+lang,{...CAST.tom},'',.72,{arm:t>=s(1)?'up':'down',grin:open})}
    {fig(540,1720,'t1_mia_'+lang,{...CAST.mia},'',.85,{grin:open,look:open?0:4})}
    {/* Geschenk / Namensschild */}
    {!open&&<g transform={`translate(${bx} ${by+Math.sin(t*3)*12}) scale(${PB(t,s(0),.4)})`}>
      <rect x={-150} y={-110} width={300} height={220} rx={20} fill={R} stroke={N} strokeWidth={9}/><rect x={-26} y={-110} width={52} height={220} fill={Y} stroke={N} strokeWidth={6}/>
      <rect x={-170} y={-150} width={340} height={60} rx={14} fill={R} stroke={N} strokeWidth={9}/><path d="M0 -150 q-70 -80 -90 -20 q20 30 90 20 q70 10 90 -20 q-20 -60 -90 20Z" fill={Y} stroke={N} strokeWidth={6}/>
      <text y={70} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={150} fill="#fff" stroke={N} strokeWidth={8} paintOrder="stroke">?</text></g>}
    {open&&<g transform={`translate(${bx} ${by}) rotate(-4) scale(${pop})`}>
      <rect x={-300} y={-170} width={600} height={340} rx={30} fill="#fff" stroke={N} strokeWidth={10}/>
      <path d="M-300 -60 L-300 -140 Q-300 -170 -270 -170 L270 -170 Q300 -170 300 -140 L300 -60Z" fill={R} stroke={N} strokeWidth={10}/>
      <text y={-98} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={X.badge.length>15?40:46} fill="#fff">{X.badge}</text>
      <text y={95} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={150} fill={N}>MIA</text></g>}
    {t>=s(1)&&t<s(3)&&<g>{bubble(230,1240,['…?'],PB(t,s(1),.3),60)}{bubble(850,1240,['…?'],PB(t,s(1)+.2,.3),60)}</g>}
    {open&&<g>{bubble(210,1250,['MIA!'],PB(t,ans+.3,.3),64)}{bubble(870,1250,['MIA!'],PB(t,ans+.45,.3),64)}</g>}
    </g>
    {vign}
    {cards(t,S,X.cards,[2])}
    {countdown(t,S,[3,4,5])}
    {stamp(t,ans,dur-ans+1,X.done,640,100)}
    {flash(t,ans)}
   </svg>
  </AbsoluteFill>;
};
export const Trick1DE:React.FC=()=><Trick lang="de"/>;
export const Trick1EN:React.FC=()=><Trick lang="en"/>;
export const Trick1ES:React.FC=()=><Trick lang="es"/>;
export const Trick1PT:React.FC=()=><Trick lang="pt"/>;
