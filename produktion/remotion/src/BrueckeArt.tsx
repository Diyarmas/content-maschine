import React from 'react';
// Wiederverwendbare Nacht-Brückenszene (eigene Zeichnung). Bühne um -260 verschoben, Vordergrund-Fels für Figuren.
export const INK='#141a33';
type H={x:number;y:number;jacket:string;jacketD:string;hat?:'beanie'|'band'|'cap'|'brandt';hatC?:string;hair?:string;glasses?:boolean;girl?:boolean;step?:number;torch?:boolean;face?:number;skin?:string};
export const Hiker:React.FC<H>=({x,y,jacket,jacketD,hat,hatC='#c0392b',hair='#6b3f1f',glasses,girl,step=0,torch,face=0,skin='#f6c9a0'})=>{
  const s=step;
  return <g transform={`translate(${x} ${y})`}>
   <ellipse cx={0} cy={4} rx={62} ry={12} fill="#000" opacity={.28}/>
   {/* Beine + Stiefel */}
   <path d={`M-18 -96 L${-22-s*18} -10`} stroke={INK} strokeWidth={34} strokeLinecap="round"/><path d={`M-18 -96 L${-22-s*18} -10`} stroke="#2a3150" strokeWidth={24} strokeLinecap="round"/>
   <path d={`M18 -96 L${22+s*18} -10`} stroke={INK} strokeWidth={34} strokeLinecap="round"/><path d={`M18 -96 L${22+s*18} -10`} stroke="#323a5e" strokeWidth={24} strokeLinecap="round"/>
   <path d={`M${-44-s*18} -2 Q${-44-s*18} -22 ${-22-s*18} -22 L${-6-s*18} -18 Q${0-s*18} 0 ${-10-s*18} 2Z`} fill="#7a4a26" stroke={INK} strokeWidth={5}/>
   <path d={`M${4+s*18} -18 L${22+s*18} -22 Q${46+s*18} -22 ${46+s*18} -2 L${10+s*18} 2 Q${2+s*18} 0 ${4+s*18} -18Z`} fill="#7a4a26" stroke={INK} strokeWidth={5}/>
   {/* Rucksack */}
   <rect x={-58} y={-206} width={40} height={96} rx={16} fill="#8a5a32" stroke={INK} strokeWidth={5}/>
   {/* Jacke */}
   <path d="M-48 -196 Q-52 -150 -46 -92 Q0 -82 46 -92 Q52 -150 48 -196 Q0 -214 -48 -196Z" fill={jacket} stroke={INK} strokeWidth={6}/>
   <path d="M18 -200 Q40 -150 36 -96" stroke={jacketD} strokeWidth={14} opacity={.55} fill="none"/>
   <line x1={0} y1={-198} x2={0} y2={-92} stroke={INK} strokeWidth={3} opacity={.6}/>
   {hat==='brandt'?<><path d="M-14 -204 L0 -186 L14 -204Z" fill="#fff" stroke={INK} strokeWidth={3}/><path d="M-16 -198 L0 -190 L16 -198 L16 -184 L0 -190 L-16 -184Z" fill="#d23c2a" stroke={INK} strokeWidth={3}/></>
    :<path d="M-30 -204 Q0 -190 30 -204 Q20 -214 0 -214 Q-20 -214 -30 -204Z" fill={jacketD} stroke={INK} strokeWidth={4}/>}
   {/* Gurte + Hände */}
   <path d="M-30 -196 Q-36 -160 -26 -132" stroke="#5b3a20" strokeWidth={9} fill="none"/><path d="M30 -196 Q36 -160 26 -132" stroke="#5b3a20" strokeWidth={9} fill="none"/>
   <circle cx={-24} cy={-150} r={13} fill={skin} stroke={INK} strokeWidth={4}/>
   {torch?<g>
     <path d="M38 -186 Q66 -170 70 -150" stroke={INK} strokeWidth={22} strokeLinecap="round" fill="none"/><path d="M38 -186 Q66 -170 70 -150" stroke={jacket} strokeWidth={14} strokeLinecap="round" fill="none"/>
     <rect x={64} y={-228} width={14} height={100} rx={5} fill="#8a5a2a" stroke={INK} strokeWidth={4} transform="rotate(8 71 -178)"/>
     <circle cx={72} cy={-150} r={13} fill={skin} stroke={INK} strokeWidth={4}/>
   </g>:<circle cx={24} cy={-150} r={13} fill={skin} stroke={INK} strokeWidth={4}/>}
   {/* Kopf */}
   <g transform={`translate(0 -262)`}>
    {girl&&<><path d="M-50 -10 Q-66 50 -50 92 Q-36 96 -30 70 Q-40 30 -36 0Z" fill={hair} stroke={INK} strokeWidth={5}/><path d="M50 -10 Q66 50 50 92 Q36 96 30 70 Q40 30 36 0Z" fill={hair} stroke={INK} strokeWidth={5}/></>}
    <circle r={52} fill={skin} stroke={INK} strokeWidth={6}/>
    <ellipse cx={-52} cy={6} rx={9} ry={12} fill={skin} stroke={INK} strokeWidth={4}/><ellipse cx={52} cy={6} rx={9} ry={12} fill={skin} stroke={INK} strokeWidth={4}/>
    {girl&&<circle cx={-54} cy={22} r={6} fill="#f2b632" stroke={INK} strokeWidth={2}/>}
    {/* Augen */}
    <g transform={`translate(${face} 0)`}>
     <ellipse cx={-17} cy={-2} rx={14} ry={16} fill="#fff" stroke={INK} strokeWidth={4}/><ellipse cx={17} cy={-2} rx={14} ry={16} fill="#fff" stroke={INK} strokeWidth={4}/>
     <circle cx={-14+face*.3} cy={0} r={7} fill={INK}/><circle cx={20+face*.3} cy={0} r={7} fill={INK}/><circle cx={-12} cy={-3} r={2.2} fill="#fff"/><circle cx={22} cy={-3} r={2.2} fill="#fff"/>
     {glasses&&<><circle cx={-17} cy={-2} r={19} fill="none" stroke={INK} strokeWidth={5}/><circle cx={17} cy={-2} r={19} fill="none" stroke={INK} strokeWidth={5}/><line x1={-2} y1={-4} x2={2} y2={-4} stroke={INK} strokeWidth={4}/></>}
     <path d="M2 10 q4 8 -4 10" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round"/>
    </g>
    {hat==='brandt'?<path d="M-22 26 Q-12 16 0 24 Q12 16 22 26 Q12 32 0 28 Q-12 32 -22 26Z" fill="#7a4a26" stroke={INK} strokeWidth={3}/>
     :<path d="M-14 28 Q0 38 14 28" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round"/>}
    <circle cx={-32} cy={20} r={8} fill="#ff8a7a" opacity={.5}/><circle cx={32} cy={20} r={8} fill="#ff8a7a" opacity={.5}/>
    {/* Kopfbedeckung / Haare */}
    {hat==='beanie'&&<><path d="M-52 -22 Q-52 -74 0 -76 Q52 -74 52 -22Z" fill={hatC} stroke={INK} strokeWidth={5}/>
      {[-30,-10,10,30].map((xx,i)=><path key={i} d={`M${xx} -36 Q${xx+3} -54 ${xx} -70`} stroke="#000" strokeOpacity={.25} strokeWidth={4} fill="none"/>)}
      <rect x={-55} y={-36} width={110} height={20} rx={10} fill={hatC} stroke={INK} strokeWidth={5}/><circle cy={-84} r={14} fill={hatC} stroke={INK} strokeWidth={4}/></>}
    {hat==='cap'&&<><path d="M-52 -10 Q-50 -62 0 -62 Q50 -62 52 -10Z" fill={hatC} stroke={INK} strokeWidth={5}/><path d="M-50 -14 Q0 -4 50 -14" stroke="#000" strokeOpacity={.2} strokeWidth={5} fill="none"/></>}
    {hat==='band'&&<><path d="M-54 6 Q-56 -60 0 -60 Q56 -60 54 6 Q40 -30 0 -34 Q-40 -30 -54 6Z" fill={hair} stroke={INK} strokeWidth={5}/><path d="M-46 -30 Q0 -54 46 -30" stroke={hatC} strokeWidth={10} fill="none" strokeLinecap="round"/></>}
    {hat==='brandt'&&<><path d="M-54 6 Q-62 -20 -44 -30 Q-36 -10 -46 10Z M54 6 Q62 -20 44 -30 Q36 -10 46 10Z" fill="#7a4a26" stroke={INK} strokeWidth={4}/><path d="M-20 -46 Q0 -54 20 -46" stroke="#fff" strokeWidth={6} opacity={.5} fill="none" strokeLinecap="round"/></>}
   </g>
  </g>;};

// Brückendeck-Höhe (vor Verschiebung) für x in 372..908
export const deckY=(x:number)=>{const u=(x-372)/536;return (1-u)*(1-u)*912+2*(1-u)*u*950+u*u*920;};
export const SHIFT=-260;
export const Backdrop:React.FC<{tw:number}>=({tw})=>{
 return <g>
  <defs>
     <linearGradient id="bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1230"/><stop offset=".55" stopColor="#1a2c66"/><stop offset="1" stopColor="#24387a"/></linearGradient>
     <radialGradient id="moon" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff3b8" stopOpacity=".55"/><stop offset="1" stopColor="#fff3b8" stopOpacity="0"/></radialGradient>
     <radialGradient id="torch" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffcf6b" stopOpacity=".65"/><stop offset=".45" stopColor="#ff9a3c" stopOpacity=".22"/><stop offset="1" stopColor="#ff9a3c" stopOpacity="0"/></radialGradient>
     <linearGradient id="cliffL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3b2f4f"/><stop offset="1" stopColor="#5d4766"/></linearGradient>
     <linearGradient id="cliffR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#3b2f4f"/><stop offset="1" stopColor="#5d4766"/></linearGradient>
     <linearGradient id="top" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a86a2e"/><stop offset=".7" stopColor="#d08a3e"/><stop offset="1" stopColor="#e5a050"/></linearGradient>
     <linearGradient id="river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2d5fc4"/><stop offset="1" stopColor="#1b3c8f"/></linearGradient>
     <linearGradient id="deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2556"/><stop offset="1" stopColor="#0d1433"/></linearGradient>
     <filter id="bb"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#bs)"/><g transform="translate(0 -60)">
    {[...Array(46)].map((_,i)=><circle key={'s'+i} cx={(i*233+37)%1080} cy={50+((i*151)%640)} r={i%6?2.2:3.6} fill={i%4?'#fff':'#9fd0ff'} opacity={.5+.4*((i*7)%10)/10}/>)}
    <circle cx={840} cy={170} r={170} fill="url(#moon)"/>
    <path d="M840 110 A62 62 0 1 0 900 210 A50 50 0 1 1 840 110Z" fill="#ffe08a" stroke="#c9a640" strokeWidth={3}/>
    <path d="M0 300 Q80 260 180 290 Q240 250 330 285 L330 300Z" fill="#20306a" opacity={.8}/><path d="M760 360 Q840 320 940 350 Q1000 320 1080 345 L1080 365 L760 365Z" fill="#20306a" opacity={.8}/>
    </g><g transform="translate(0 -260)">{/* Bergketten */}
    <path d="M-20 760 L120 560 L240 660 L380 520 L520 680 L660 540 L800 650 L940 520 L1100 700 L1100 900 L-20 900Z" fill="#1c2a5e" filter="url(#bb)"/>
    {[...Array(22)].map((_,i)=>{const x=i*52-10,h=90+((i*37)%70),y=760+((i*29)%40);return <path key={'p1'+i} d={`M${x} ${y-h} L${x-30} ${y} L${x+30} ${y}Z`} fill="#16234f"/>;})}
    {[...Array(16)].map((_,i)=>{const x=i*74+10,h=140+((i*53)%80),y=860+((i*31)%40);return <path key={'p2'+i} d={`M${x} ${y-h} L${x-40} ${y} L${x+40} ${y}Z M${x} ${y-h+50} L${x-48} ${y-h+110} L${x+48} ${y-h+110}Z`} fill="#111c42"/>;})}
    {/* Schlucht innen */}
    <path d="M380 930 L900 930 L860 1920 L420 1920Z" fill="url(#deep)"/>
    {[...Array(8)].map((_,i)=>{const x=430+i*60,y=1000+((i*97)%500);return <path key={'cp'+i} d={`M${x} ${y-120} L${x-26} ${y} L${x+26} ${y}Z`} fill="#18224d" opacity={.9}/>;})}
    <path d="M600 1920 Q640 1760 620 1660 Q590 1460 640 1300 Q660 1220 650 1150 L680 1150 Q690 1230 672 1310 Q630 1470 690 1670 Q720 1780 700 1920Z" fill="url(#river)" stroke="#4f86ea" strokeWidth={4}/>
    <path d="M630 1700 q20 -10 40 0 M640 1800 q20 -10 40 0 M650 1580 q16 -8 30 0" stroke="#9cc4ff" strokeWidth={4} fill="none" opacity={.8}/>
    <ellipse cx={668} cy={1860} rx={22} ry={12} fill="#2a3b5c" stroke={INK} strokeWidth={3}/><ellipse cx={720} cy={1760} rx={16} ry={9} fill="#2a3b5c" stroke={INK} strokeWidth={3}/>
    {/* linke Klippe */}
    <path d="M-20 905 L400 900 Q420 1100 370 1300 Q420 1500 360 1700 L400 1920 L-20 1920Z" fill="url(#cliffL)" stroke={INK} strokeWidth={6}/>
    <g stroke={INK} strokeWidth={4} fill="none" opacity={.7}><path d="M300 920 L250 1100 L300 1280 L240 1480"/><path d="M120 960 L80 1160 L140 1360"/><path d="M380 1100 L320 1180 L350 1320"/></g>
    <g fill="#2b2140" opacity={.7}><path d="M250 1100 L300 1280 L240 1480 L210 1300Z"/><path d="M80 1160 L140 1360 L60 1500Z"/></g>
    <g fill="#7a5a78" opacity={.55}><path d="M300 920 L380 930 L360 1100 L300 1180Z"/><path d="M150 960 L250 1100 L200 1260Z"/></g><path d="M-20 905 L400 900 L390 935 Q200 960 -20 950Z" fill="url(#top)" stroke={INK} strokeWidth={6}/>
    {[[40,925],[150,930],[320,920]].map(([x,y],i)=><g key={'g'+i}><path d={`M${x} ${y} q10 -30 18 0 q8 -24 14 0 q10 -26 16 0`} fill="#3f8a4a" stroke={INK} strokeWidth={3}/></g>)}
    <ellipse cx={220} cy={935} rx={24} ry={12} fill="#55617a" stroke={INK} strokeWidth={3}/>
    {/* rechte Klippe */}
    <path d="M880 920 L1100 915 L1100 1920 L860 1920 Q900 1700 850 1500 Q900 1300 860 1100Z" fill="url(#cliffR)" stroke={INK} strokeWidth={6}/>
    <g stroke={INK} strokeWidth={4} fill="none" opacity={.7}><path d="M940 940 L980 1140 L930 1320 L990 1500"/><path d="M1040 1000 L1010 1200"/></g>
    <g fill="#7a5a78" opacity={.55}><path d="M890 960 L960 980 L930 1160 L880 1100Z"/><path d="M1000 1000 L1080 1040 L1060 1260Z"/></g><path d="M880 920 L1100 915 L1100 960 Q980 950 890 955Z" fill="url(#top)" stroke={INK} strokeWidth={6}/>
    <ellipse cx={1010} cy={930} rx={22} ry={11} fill="#55617a" stroke={INK} strokeWidth={3}/>
    {/* Brücke */}
    <g>
     <rect x={370} y={790} width={22} height={140} rx={6} fill="#a8723a" stroke={INK} strokeWidth={5}/><rect x={890} y={790} width={22} height={150} rx={6} fill="#a8723a" stroke={INK} strokeWidth={5}/>
     <path d="M372 912 Q640 950 908 920 L908 942 Q640 972 372 934Z" fill="#b97c3c" stroke={INK} strokeWidth={6}/>
     {[...Array(13)].map((_,i)=>{const x=392+i*40;const y=914+Math.sin((i/12)*Math.PI)*26;return <line key={'pl'+i} x1={x} y1={y} x2={x} y2={y+22} stroke={INK} strokeWidth={4}/>;})}
     <path d="M381 800 Q640 860 901 805" stroke={INK} strokeWidth={10} fill="none"/><path d="M381 800 Q640 860 901 805" stroke="#d9a35a" strokeWidth={5} fill="none"/>
     <path d="M381 840 Q640 900 901 846" stroke={INK} strokeWidth={8} fill="none"/><path d="M381 840 Q640 900 901 846" stroke="#d9a35a" strokeWidth={4} fill="none"/>
    </g>
    </g>
  {/* Vordergrund-Fels */}
  <defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d4766"/><stop offset="1" stopColor="#2a2038"/></linearGradient></defs>
  <path d="M-20 1215 Q260 1180 540 1200 Q820 1182 1100 1210 L1100 1920 L-20 1920Z" fill="url(#fg)" stroke={INK} strokeWidth={6}/>
  <path d="M-20 1215 Q260 1180 540 1200 Q820 1182 1100 1210 L1100 1252 Q820 1226 540 1244 Q260 1226 -20 1258Z" fill="url(#top)" stroke={INK} strokeWidth={6}/>
  <g stroke={INK} strokeWidth={4} fill="none" opacity={.6}><path d="M120 1300 L170 1450 L120 1600"/><path d="M940 1290 L900 1460 L960 1640"/><path d="M520 1500 L580 1620"/></g>
  <g fill="#7a5a78" opacity={.4}><path d="M170 1450 L120 1600 L60 1480Z"/><path d="M900 1460 L960 1640 L1030 1500Z"/></g>
  {[[60,1222],[330,1200],[700,1196],[1010,1214]].map(([x,y],i)=><path key={'fgg'+i} d={`M${x} ${y} q10 -34 20 0 q8 -26 16 0 q10 -30 18 0`} fill="#3f8a4a" stroke={INK} strokeWidth={3}/>)}
  <ellipse cx={470} cy={1226} rx={30} ry={13} fill="#55617a" stroke={INK} strokeWidth={3}/>
 </g>;};
export const Flame:React.FC<{x:number;y:number;s:number;tw:number}>=({x,y,s,tw})=><g transform={`translate(${x} ${y}) scale(${s*(1+tw)})`}>
  <path d="M0 -70 Q30 -30 18 0 Q0 18 -18 0 Q-30 -30 0 -70Z" fill="#ff7a1a" stroke={INK} strokeWidth={4}/>
  <path d="M0 -44 Q16 -18 8 0 Q0 8 -8 0 Q-16 -18 0 -44Z" fill="#ffe27a"/></g>;
