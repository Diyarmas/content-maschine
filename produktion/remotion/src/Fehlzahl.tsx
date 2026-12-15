import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot} from 'remotion';
import {Y,R,C,cl,FONT} from './kit';
// „Welche Zahl fehlt?“ – 1 bis 100, eine Zahl fehlt (intern: siehe COO.md), keine Auflösung. Diyar 16.12., nur Vorschau.
const INK='#1d2540', MISSING=68, D=8;
const NUMS=[...Array(100)].map((_,i)=>i+1).filter(n=>n!==MISSING);
const Fehl:React.FC=()=>{
 const t=useCurrentFrame()/30, left=Math.max(0,Math.ceil(D-.2-t)), u=cl(t/(D-.2)), circ=2*Math.PI*44;
 const X0=40,Y0=430,CW=100,CH=104;
 return <AbsoluteFill style={{background:'#f3ead8'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <rect width={1080} height={1920} fill="#f3ead8"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(i*197)%1080} cy={120+((i*331)%1700)} r={60+(i%3)*30} fill="#ffc93c" opacity={.08}/>)}
   <g transform="translate(540 120)"><rect x={-170} y={-36} width={340} height={66} rx={33} fill={R} stroke={INK} strokeWidth={6}/><text y={13} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#fff">🔢 ZAHLENTEST</text></g>
   <text x={540} y={290} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={84} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">WELCHE ZAHL <tspan fill={Y}>FEHLT?</tspan></text>
   <text x={540} y={375} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={INK}>1 bis 100 – eine ist verschwunden</text>
   <rect x={X0-10} y={Y0-10} width={CW*10+20} height={CH*10+20} rx={26} fill="#fff" stroke={INK} strokeWidth={7}/>
   {[...Array(100)].map((_,i)=>{const c=i%10,r=Math.floor(i/10),x=X0+c*CW,y=Y0+r*CH,n=NUMS[i];
     return <g key={i}><rect x={x+3} y={y+3} width={CW-6} height={CH-6} rx={12} fill={r%2?'#f7f3ea':'#fff'} stroke="#d9cfbd" strokeWidth={2}/>
      {n!==undefined&&<text x={x+CW/2} y={y+CH/2+18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={n===100?44:52} fill={INK}>{n}</text>}</g>;})}
   <g transform="translate(540 1640)"><circle r={60} fill={C} stroke={INK} strokeWidth={6}/><circle r={44} fill="none" stroke={u>.7?R:'#2a9d8f'} strokeWidth={11} strokeDasharray={`${circ*(1-u)} ${circ}`} transform="rotate(-90)" strokeLinecap="round"/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={INK}>{left}</text></g>
   <g transform={`translate(540 1800) scale(${.96+.04*Math.sin(t*5)})`}><rect x={-450} y={-52} width={900} height={104} rx={52} fill={Y} stroke={INK} strokeWidth={7}/><text y={15} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={42} fill={INK}>SCHREIB DIE ZAHL IN DIE KOMMENTARE 👇</text></g>
  </svg>
 </AbsoluteFill>;
};
const Root:React.FC=()=><Composition id="FehlDE" component={Fehl} durationInFrames={D*30} fps={30} width={1080} height={1920}/>;
registerRoot(Root);
