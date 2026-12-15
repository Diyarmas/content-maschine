import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot} from 'remotion';
import {Y,R,C,cl,FONT} from './kit';
// „Welche Zahl fehlt?“ – 1 bis 100, eine Zahl fehlt (intern: siehe COO.md), keine Auflösung. Diyar 16.12., nur Vorschau.
const INK='#1d2540', MISSING=68, D=8;
const NUMS=[...Array(100)].map((_,i)=>i+1).filter(n=>n!==MISSING);
const TX:any={
 de:{pill:'🔢 ZAHLENTEST',q1:'WELCHE ZAHL ',q2:'FEHLT?',sub:'1 bis 100 – eine ist verschwunden',cta:'SCHREIB DIE ZAHL IN DIE KOMMENTARE 👇'},
 en:{pill:'🔢 NUMBER TEST',q1:'WHICH NUMBER IS ',q2:'MISSING?',sub:'1 to 100 – one has vanished',cta:'WRITE THE NUMBER IN THE COMMENTS 👇'},
 es:{pill:'🔢 TEST DE NÚMEROS',q1:'¿QUÉ NÚMERO ',q2:'FALTA?',sub:'Del 1 al 100 – uno ha desaparecido',cta:'ESCRIBE EL NÚMERO EN LOS COMENTARIOS 👇'},
 pt:{pill:'🔢 TESTE DE NÚMEROS',q1:'QUE NÚMERO ',q2:'FALTA?',sub:'Do 1 ao 100 – um desapareceu',cta:'ESCREVE O NÚMERO NOS COMENTÁRIOS 👇'},
 fr:{pill:'🔢 TEST DES NOMBRES',q1:'QUEL NOMBRE ',q2:'MANQUE ?',sub:'De 1 à 100 – un a disparu',cta:'ÉCRIS LE NOMBRE EN COMMENTAIRE 👇'}};
const Fehl:React.FC<{lang?:string}>=({lang='de'})=>{const L=TX[lang];const qf=Math.min(84,1010/((L.q1+L.q2).length*.62));const cf=Math.min(42,860/(L.cta.length*.6));const pw=Math.max(170,L.pill.length*11+30);
 const t=useCurrentFrame()/30, left=Math.max(0,Math.ceil(D-.2-t)), u=cl(t/(D-.2)), circ=2*Math.PI*44;
 const X0=40,Y0=430,CW=100,CH=104;
 return <AbsoluteFill style={{background:'#f3ead8'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <rect width={1080} height={1920} fill="#f3ead8"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(i*197)%1080} cy={120+((i*331)%1700)} r={60+(i%3)*30} fill="#ffc93c" opacity={.08}/>)}
   <g transform="translate(540 120)"><rect x={-pw} y={-36} width={pw*2} height={66} rx={33} fill={R} stroke={INK} strokeWidth={6}/><text y={13} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#fff">{L.pill}</text></g>
   <text x={540} y={290} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={qf} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">{L.q1}<tspan fill={Y}>{L.q2}</tspan></text>
   <text x={540} y={375} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={INK}>{L.sub}</text>
   <rect x={X0-10} y={Y0-10} width={CW*10+20} height={CH*10+20} rx={26} fill="#fff" stroke={INK} strokeWidth={7}/>
   {[...Array(100)].map((_,i)=>{const c=i%10,r=Math.floor(i/10),x=X0+c*CW,y=Y0+r*CH,n=NUMS[i];
     return <g key={i}><rect x={x+3} y={y+3} width={CW-6} height={CH-6} rx={12} fill={r%2?'#f7f3ea':'#fff'} stroke="#d9cfbd" strokeWidth={2}/>
      {n!==undefined&&<text x={x+CW/2} y={y+CH/2+18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={n===100?44:52} fill={INK}>{n}</text>}</g>;})}
   <g transform="translate(540 1640)"><circle r={60} fill={C} stroke={INK} strokeWidth={6}/><circle r={44} fill="none" stroke={u>.7?R:'#2a9d8f'} strokeWidth={11} strokeDasharray={`${circ*(1-u)} ${circ}`} transform="rotate(-90)" strokeLinecap="round"/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={INK}>{left}</text></g>
   <g transform={`translate(540 1800) scale(${.96+.04*Math.sin(t*5)})`}><rect x={-450} y={-52} width={900} height={104} rx={52} fill={Y} stroke={INK} strokeWidth={7}/><text y={15} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={cf} fill={INK}>{L.cta}</text></g>
  </svg>
 </AbsoluteFill>;
};
const Root:React.FC=()=><>{['de','en','es','pt','fr'].map(l=><Composition key={l} id={'Fehl'+l.toUpperCase()} component={Fehl} durationInFrames={D*30} fps={30} width={1080} height={1920} defaultProps={{lang:l}}/>)}</>;
registerRoot(Root);
