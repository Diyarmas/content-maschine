import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,G,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,qb,cam,flash,vign} from './kit';
import WD from './w_kreis_de.json'; import WE from './w_kreis_en.json'; import WS from './w_kreis_es.json'; import WP from './w_kreis_pt.json';
// Kinder-5-Sek.: Ziffern-Kreise zählen. 2581 -> nur die 8 hat Kreise (2) -> 2. Keine 4 auf der Tafel (je nach Schrift geschlossen).
const L:any={
 de:{W:WD,sol:'LÖSUNG',done:'2!',cards:{0:['KINDER LÖSEN DAS','IN 5 SEKUNDEN'],2:['2581 = ?'],8:['ZÄHL DIE KREISE','IN DEN ZIFFERN!']}},
 en:{W:WE,sol:'ANSWER',done:'2!',cards:{0:['KIDS SOLVE THIS','IN 5 SECONDS'],2:['2581 = ?'],8:['COUNT THE CIRCLES','IN THE DIGITS!']}},
 es:{W:WS,sol:'SOLUCIÓN',done:'¡2!',cards:{0:['LOS NIÑOS LO','RESUELVEN EN 5 S'],2:['2581 = ?'],8:['¡CUENTA LOS','CÍRCULOS!']}},
 pt:{W:WP,sol:'SOLUÇÃO',done:'2!',cards:{0:['CRIANÇAS RESOLVEM','EM 5 SEGUNDOS'],2:['2581 = ?'],8:['CONTA OS','CÍRCULOS!']}},
};
const ROWS:[string,string][]=[['8809','6'],['7111','0'],['6666','4'],['3213','0'],['7662','2'],['9312','1'],['0000','4'],['8193','3'],['9881','5'],['2581','?']];
const FS=100,DX=82,XD=285,XEQ=650,XR=775,Y0=610,LH=86;
// Kreis-Positionen relativ zur Grundlinie (dx, dy, r) in Vielfachen der Schriftgröße
const LOOPS:Record<string,[number,number,number,number][]>={'0':[[0,-.355,.095,.215]],'6':[[0,-.2,.095,.105]],'9':[[0,-.515,.095,.105]],'8':[[0,-.54,.075,.085],[0,-.195,.088,.1]]};
const chalk='#f2f0e6';
const Kreise:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=s(7);
  const showRow=(i:number)=>-1+i*0;
  const ring=(i:number)=>i===9?s(10)-.3:s(8)+.3+i*.12;
  const ans=t>=s(10);
  return <AbsoluteFill style={{background:'#e9dcc3'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1e4c9"/><stop offset="1" stopColor="#d9c7a3"/></linearGradient>
     <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8703f"/><stop offset="1" stopColor="#6e4423"/></linearGradient>
     <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9b6a40"/><stop offset="1" stopColor="#5e3b1f"/></linearGradient>
     <radialGradient id="board" cx=".45" cy=".35" r=".9"><stop offset="0" stopColor="#3f6b52"/><stop offset="1" stopColor="#24402f"/></radialGradient>
     <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .10 0"/></filter>
     <filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <g transform={cam(t,dur,sol,540,960)}>
     <rect width={1080} height={1920} fill="url(#wall)"/>
     {[...Array(12)].map((_,i)=><rect key={i} x={i*96} y={0} width={4} height={1560} fill="#c9b48e" opacity={.35}/>)}
     <rect y={1560} width={1080} height={360} fill="url(#floor)"/>
     {[...Array(8)].map((_,i)=><line key={'f'+i} x1={0} y1={1600+i*46} x2={1080} y2={1600+i*46} stroke="#4a2e17" strokeWidth={3} opacity={.5}/>)}
     <rect y={1540} width={1080} height={26} fill="#7a5230"/>
     {/* Tafel */}
     <rect x={52} y={452} width={976} height={1010} rx={18} fill="#000" opacity={.3} filter="url(#blur6)" transform="translate(12 16)"/>
     <rect x={40} y={440} width={1000} height={1010} rx={18} fill="url(#wood)" stroke={N} strokeWidth={7}/>
     <rect x={70} y={470} width={940} height={950} rx={8} fill="url(#board)" stroke="#1b2e22" strokeWidth={5}/>
     <rect x={70} y={470} width={940} height={950} filter="url(#grain)"/>
     {[[160,520,300,40],[620,1300,260,30],[420,900,340,26]].map(([x,y,w,o],k)=><ellipse key={'sm'+k} cx={x+w/2} cy={y} rx={w/2} ry={34} fill="#fff" opacity={o/1000}/>)}
     <rect x={90} y={1440} width={900} height={30} rx={8} fill="#8a5a32" stroke={N} strokeWidth={5}/>
     <rect x={180} y={1426} width={80} height={18} rx={8} fill="#fff" stroke={N} strokeWidth={3}/><rect x={300} y={1428} width={60} height={16} rx={8} fill="#ffd166" stroke={N} strokeWidth={3}/>
     <rect x={760} y={1412} width={130} height={34} rx={8} fill="#3b5ba5" stroke={N} strokeWidth={4}/><rect x={760} y={1412} width={130} height={14} rx={6} fill="#cfc6b3" stroke={N} strokeWidth={4}/>
     {/* Zeilen */}
     {ROWS.map(([d,r],i)=>{const a=showRow(i);if(t<a)return null;const p=PB(t,a,.3);const y=Y0+i*LH;const last=i===9;const col=last?'#ffd166':chalk;
       const res=last?(ans?'2':'?'):r;
       return <g key={i} opacity={cl((t-a)/.15)} transform={`translate(${540*(1-p)} ${y*(1-p)}) scale(${p})`}>
        {d.split('').map((ch,j)=><text key={j} x={XD+j*DX} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={FS} fill={col} opacity={.95}>{ch}</text>)}
        <text x={XEQ} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={FS} fill={col} opacity={.95}>=</text>
        <text x={XR} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={FS} fill={last&&ans?Y:col} opacity={.95}>{res}</text>
        {t>=ring(i)&&d.split('').map((ch,j)=>(LOOPS[ch]||[]).map(([dx,dy,rx,ry],k)=>{const u=PB(t,ring(i)+k*.08,.3);
          return <ellipse key={j+'_'+k} cx={XD+j*DX+dx*FS} cy={y+dy*FS} rx={rx*FS*u} ry={ry*FS*u} fill={last?'#e63946':Y} stroke={last?'#7a1018':'#b8860b'} strokeWidth={2}/>;}))}
        {last&&t>=s(2)-.1&&t<s(10)&&<rect x={XR-52} y={y-86} width={104} height={104} rx={14} fill="none" stroke={Y} strokeWidth={6} opacity={.6+.4*Math.sin(t*6)}/>}
       </g>;})}
    </g>
    {t>=s(2)&&t<s(7)&&qb(t,880,Y0+9*LH-40,1.0)}
    {vign}
    {cards(t,S,X.cards,[2])}
    {countdown(t,S,[4,5,6])}
    {stamp(t,sol,.8,X.sol)}
    {stamp(t,e(10)+.1,2.0,X.done,420,140)}
    {flash(t,s(8))}
   </svg>
  </AbsoluteFill>;
};
export const KreisDE:React.FC=()=><Kreise lang="de"/>;
export const KreisEN:React.FC=()=><Kreise lang="en"/>;
export const KreisES:React.FC=()=><Kreise lang="es"/>;
export const KreisPT:React.FC=()=><Kreise lang="pt"/>;
