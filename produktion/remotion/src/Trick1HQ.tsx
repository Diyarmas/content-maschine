import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,P,PB,FONT,CAST,sents,cards,countdown,stamp,fig,cam,flash,vign,bubble} from './kit';
import WD from './w_trick1_de.json'; import WE from './w_trick1_en.json'; import WS from './w_trick1_es.json'; import WF from './w_trick1_fr.json'; import WP from './w_trick1_pt.json';
// 15-s-Trickfrage #1: Gehört dir, andere benutzen es öfter -> dein Name. 0 Hook,1 Hinweis,2 Frage,3-5 Countdown,6 Antwort,7 Outro
const L:any={
 de:{W:WD,done:'DEIN NAME!',badge:'HALLO, ICH HEISSE',cards:{0:['NUR 3','SEKUNDEN!'],1:['GEHÖRT DIR,','ANDERE NUTZEN ES'],2:['WAS IST','ES?']}},
 en:{W:WE,done:'YOUR NAME!',badge:'HELLO, MY NAME IS',cards:{0:['ONLY 3','SECONDS!'],1:['YOURS, BUT','OTHERS USE IT'],2:['WHAT IS','IT?']}},
 es:{W:WS,done:'¡TU NOMBRE!',badge:'HOLA, ME LLAMO',cards:{0:['¡SOLO 3','SEGUNDOS!'],1:['ES TUYO, PERO','LO USAN OTROS'],2:['¿QUÉ','ES?']}},
 pt:{W:WP,done:'O SEU NOME!',badge:'OLÁ, MEU NOME É',cards:{0:['SÓ 3','SEGUNDOS!'],1:['É SEU, MAS','OS OUTROS USAM'],2:['O QUE','É?']}},
 fr:{W:WF,done:'TON PRÉNOM !',badge:"BONJOUR, JE M'APPELLE",cards:{0:['SEULEMENT','3 SECONDES !'],1:["C'EST À TOI, MAIS","LES AUTRES L'UTILISENT"],2:["QU'EST-CE","QUE C'EST ?"]}},
};
const TrickHQ:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;const dur=(X.W as any).duration;
  const ans=s(6),open=t>=ans;const pop=PB(t,ans,.4);
  const bx=540,by=980;
  return <AbsoluteFill style={{background:'#2b2440'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,ans,540,1100)}>
    <defs>
     <radialGradient id="bgT" cx=".5" cy=".45" r=".8"><stop offset="0" stopColor={open?'#fff1c2':'#d9ccff'}/><stop offset=".6" stopColor={open?'#ffcf6b':'#8f7ad9'}/><stop offset="1" stopColor={open?'#e08a2c':'#3d2c86'}/></radialGradient>
     <linearGradient id="flT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={open?'#d9a23a':'#6b58c2'}/><stop offset="1" stopColor={open?'#8a5a12':'#2a1d63'}/></linearGradient>
     <radialGradient id="spot" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff" stopOpacity=".5"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></radialGradient>
     <filter id="b7"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#bgT)"/>
    {[...Array(18)].map((_,i)=><path key={i} d={`M540 1000 L${540+Math.cos(i*Math.PI/9+t*.25)*1700} ${1000+Math.sin(i*Math.PI/9+t*.25)*1700} L${540+Math.cos(i*Math.PI/9+.17+t*.25)*1700} ${1000+Math.sin(i*Math.PI/9+.17+t*.25)*1700}Z`} fill="#fff" opacity={.12}/>)}
    {[...Array(30)].map((_,i)=><rect key={'cf'+i} x={(i*137+(open?t*60:0))%1080} y={(i*251+(open?t*220:t*30))%1560} width={14} height={24} rx={3} fill={['#ffd166','#ef476f','#06d6a0','#118ab2','#fff'][i%5]} opacity={open?.95:.35} transform={`rotate(${i*37+t*90} ${(i*137+(open?t*60:0))%1080} ${(i*251+(open?t*220:t*30))%1560})`}/>)}
    <rect y={1560} width={1080} height={360} fill="url(#flT)" stroke="#1d1240" strokeWidth={8}/>
    <ellipse cx={540} cy={1600} rx={420} ry={60} fill="url(#spot)"/>
    {[170,540,910].map((x,k)=><ellipse key={'sh'+k} cx={x} cy={k===1?1722:1822} rx={k===1?120:95} ry={18} fill="#000" opacity={.35} filter="url(#b7)"/>)}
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
export const Trick1HQDE:React.FC=()=><TrickHQ lang="de"/>;
export const Trick1HQEN:React.FC=()=><TrickHQ lang="en"/>;
export const Trick1HQES:React.FC=()=><TrickHQ lang="es"/>;
export const Trick1HQPT:React.FC=()=><TrickHQ lang="pt"/>;
export const Trick1HQFR:React.FC=()=><TrickHQ lang="fr"/>;
