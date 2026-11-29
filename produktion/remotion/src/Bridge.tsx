import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,cl,eio,PB,sents,cards,countdown,stamp,qb,tag,fig,cam,flash,vign,bubble} from './kit';
import WE from './w_bridge_en.json';
const X={W:WE,sol:'ANSWER',done:'FREE!',guard:'GUARD',prison:'PRISON',
 cards:{0:['CAN YOU ESCAPE','ACROSS THE BRIDGE?'],2:['CROSSING TAKES','10 MINUTES'],4:['GUARD LOOKS OUT','EVERY 5 MINUTES'],5:['WALKING TOWARD HIM?','SENT BACK!'],7:['YET HE','ESCAPES'],8:['HOW?'],9:['FOLLOW IF YOU','CAN SOLVE IT'],15:['AT ~5 MIN:','TURN AROUND'],17:['"GO BACK WHERE','YOU CAME FROM!"']} as Record<number,string[]>};
const RAVI={n:'',c:'#f28c28',hair:'short',hc:'#1a1a1a',skin:'#b8794f',h:470};
const GRD={n:'',c:'#2b3150',hair:'short',hc:'#5a3a22',skin:'#e8b48a',h:500,beard:'#5a3a22'};
const BY=1180, L=200, R=880;
const Bridge:React.FC=()=>{
  const f=useCurrentFrame(),t=f/30,S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=s(13);
  // solution walk
  const p1=t>=s(14)?eio(cl((t-s(14))/(e(15)-s(14)-.6))):0;           // prison side -> middle
  const turned=t>=e(15)-.5;
  const back=t>=s(16)&&t<s(17)?eio(cl((t-s(16))/1.2))*-40:0;         // small step toward prison
  const p2=t>=s(18)?eio(cl((t-s(18))/(e(18)-s(18)))):0;               // middle -> far end
  const rx=t<s(14)?L-20:p2>0?540-40+(R+60-500)*p2:540*p1+(L)*(1-p1)+back+(t>=s(17)?-40:0);
  const dir=t>=s(17)?1:turned?-1:1;
  const walking=(t>=s(14)&&t<e(15)-.6)||(t>=s(18)&&t<e(18));
  const bob=walking?Math.abs(Math.sin(t*9))*10:0;
  // guard visible: intro blinks (s4..s5) and solution s16..s17
  const gOut=(t>=s(4)+.3&&t<e(5))||(t>=s(16)&&t<e(17)+.3);
  const mins=t>=s(14)&&t<s(18)?Math.min(5,Math.floor(p1*5)):t>=s(18)?5+Math.min(5,Math.floor(p2*5)):-1;
  return <AbsoluteFill style={{background:'#9ad1ff'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,sol,540,1250)}>
    <rect width={1080} height={1920} fill="#a8dcff"/>
    <circle cx={860} cy={260} r={80} fill="#ffe27a" stroke={N} strokeWidth={6}/>
    <path d="M0 1240 L0 1920 L1080 1920 L1080 1240 L900 1240 L860 1500 L780 1920 L300 1920 L220 1500 L180 1240Z" fill="#5b3a29" opacity={.0}/>
    <rect x={0} y={1240} width={1080} height={680} fill="#3a2a22"/>
    <path d="M0 1240 L190 1240 L230 1920 L0 1920Z" fill="#b07a4f" stroke={N} strokeWidth={8}/>
    <path d="M1080 1240 L890 1240 L850 1920 L1080 1920Z" fill="#b07a4f" stroke={N} strokeWidth={8}/>
    <rect x={0} y={1222} width={192} height={26} fill="#7fbf6a" stroke={N} strokeWidth={6}/>
    <rect x={888} y={1222} width={192} height={26} fill="#7fbf6a" stroke={N} strokeWidth={6}/>
    {/* bridge */}
    <path d={`M180 ${BY+50} Q540 ${BY+110} 900 ${BY+50}`} stroke="#8a5a32" strokeWidth={26} fill="none"/>
    <path d={`M180 ${BY+50} Q540 ${BY+110} 900 ${BY+50}`} stroke={N} strokeWidth={34} fill="none" opacity={.25}/>
    {[...Array(15)].map((_,i)=>{const x=200+i*48;const y=BY+50+60*(1-Math.pow((x-540)/360,2))*.85;return <line key={i} x1={x} y1={y-60} x2={x} y2={y} stroke={N} strokeWidth={5}/>;})}
    <path d={`M180 ${BY-10} Q540 ${BY+50} 900 ${BY-10}`} stroke={N} strokeWidth={6} fill="none"/>
    {/* prison */}
    <g transform="translate(90 1060)"><rect x={-90} y={-170} width={170} height={170} fill="#9aa3ad" stroke={N} strokeWidth={7}/>{[-60,-30,0,30].map(x=><line key={x} x1={x+10} y1={-130} x2={x+10} y2={-60} stroke={N} strokeWidth={8}/>)}</g>
    {tag(95,840,X.prison,'#fff',N,34)}
    {/* hut */}
    <g transform="translate(990 1080)"><rect x={-75} y={-140} width={150} height={140} fill="#c99a5c" stroke={N} strokeWidth={7}/><path d="M-95 -140 L0 -215 L95 -140Z" fill="#8a2a20" stroke={N} strokeWidth={7}/><rect x={-25} y={-80} width={50} height={80} fill="#5a3a22" stroke={N} strokeWidth={5}/></g>
    {gOut&&fig(930,1110,'grd',GRD,'',0.95,{look:-6})}
    {tag(990,840,X.guard,Y,N,34)}
    <g transform={`translate(${rx} 0) scale(${dir} 1) translate(${-rx} 0)`}>{fig(rx,BY+40-bob,'ravi',RAVI,'',0.9,{look:6})}</g>
    {tag(rx,BY+130,'RAVI','#f28c28','#fff',32)}
    {t>=s(2)&&t<e(2)+.5&&<g opacity={PB(t,s(2),.3)}><line x1={200} y1={1420} x2={880} y2={1420} stroke="#fff" strokeWidth={8}/>{tag(540,1420,'10 MIN','#fff',N,44)}</g>}
    {mins>=0&&tag(540,1500,`MIN ${mins}`,'#fff',N,48)}
    </g>
    {t>=s(16)&&t<e(17)&&bubble(800,620,['GO BACK!'],PB(t,s(16),.3),76,140)}
    {t>=s(4)+.3&&t<e(5)&&bubble(800,620,['BACK!'],PB(t,s(4)+.3,.3),76,140)}
    {t>=s(8)&&t<s(13)&&qb(t,540,780,1.2)}
    {vign}
    {cards(t,S,X.cards,[8])}
    {countdown(t,S,[10,11,12])}
    {stamp(t,sol,1.0,X.sol)}
    {stamp(t,e(18)-.3,2.2,X.done,820,110)}
    {flash(t,e(15)-.5)}
   </svg>
  </AbsoluteFill>;
};
export const BridgeEN:React.FC=()=><Bridge/>;
