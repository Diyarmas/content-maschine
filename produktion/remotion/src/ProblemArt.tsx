import React from 'react';
// Hochwertigere Illustration für „Jedes Problem hat eine Lösung“ (v2): Verläufe, Schatten, Licht, Tiefe, Texturen.
const INK='#1d2540';
export const BR=(x:number)=>600-(x-200)/820*60; // Oberkante Ast
export const Defs:React.FC=()=><defs>
  <linearGradient id="v2sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#14203d"/><stop offset=".38" stopColor="#2f4a78"/><stop offset=".66" stopColor="#8a7fa8"/><stop offset=".8" stopColor="#f2a68a"/><stop offset=".9" stopColor="#ffd2a0"/>
  </linearGradient>
  <radialGradient id="v2sun" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff4d6"/><stop offset=".25" stopColor="#ffd59a" stopOpacity=".9"/><stop offset="1" stopColor="#ffb27a" stopOpacity="0"/></radialGradient>
  <linearGradient id="v2mtFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9aa6c8"/><stop offset="1" stopColor="#c7b9c8"/></linearGradient>
  <linearGradient id="v2mtMid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d6f9c"/><stop offset="1" stopColor="#8d8fb0"/></linearGradient>
  <linearGradient id="v2snowBank" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset="1" stopColor="#c9d8ea"/></linearGradient>
  <linearGradient id="v2ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d8c8"/><stop offset=".12" stopColor="#d9e9f5"/><stop offset=".6" stopColor="#a9cbe6"/><stop offset="1" stopColor="#7fa6cf"/></linearGradient>
  <linearGradient id="v2bark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2e1f16"/><stop offset=".45" stopColor="#5a3d29"/><stop offset=".8" stopColor="#7d5a3e"/><stop offset="1" stopColor="#a07752"/></linearGradient>
  <linearGradient id="v2branch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a6446"/><stop offset=".5" stopColor="#5e4029"/><stop offset="1" stopColor="#36251a"/></linearGradient>
  <linearGradient id="v2stone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d3d6da"/><stop offset=".55" stopColor="#9da3aa"/><stop offset="1" stopColor="#6c737b"/></linearGradient>
  <linearGradient id="v2stoneDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d949b"/><stop offset="1" stopColor="#5c636b"/></linearGradient>
  <linearGradient id="v2croc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f9f5c"/><stop offset="1" stopColor="#3e5a2c"/></linearGradient>
  <linearGradient id="v2mouth" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5b1622"/><stop offset="1" stopColor="#d8576a"/></linearGradient>
  <linearGradient id="v2snake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fbf4a"/><stop offset="1" stopColor="#3d6b1f"/></linearGradient>
  <linearGradient id="v2jacket" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a4fb0"/><stop offset=".6" stopColor="#3d6fe0"/><stop offset="1" stopColor="#7fa6ff"/></linearGradient>
  <linearGradient id="v2skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffdcc0"/><stop offset="1" stopColor="#e8a886"/></linearGradient>
  <linearGradient id="v2icicle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset="1" stopColor="#bfe3ff" stopOpacity=".7"/></linearGradient>
  <linearGradient id="v2brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2d27a"/><stop offset="1" stopColor="#a8822f"/></linearGradient>
  <filter id="v2blur4"><feGaussianBlur stdDeviation="4"/></filter>
  <filter id="v2blur10"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="v2shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#0b1430" floodOpacity=".35"/></filter>
  <filter id="v2glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>;
// Hintergrund mit Parallaxe (p: 0..1 Zeitfortschritt)
export const Backdrop:React.FC<{p:number}>=({p})=><g>
  <rect width={1080} height={1920} fill="url(#v2sky)"/>
  {[...Array(40)].map((_,i)=><circle key={'st'+i} cx={(i*263+40)%1080} cy={40+((i*197)%520)} r={i%5?1.6:2.6} fill="#fff" opacity={.55-((i*197)%520)/1300}/>)}
  <g transform={`translate(${-p*10} 0)`}>
   <circle cx={830} cy={1170} r={260} fill="url(#v2sun)"/>
   <circle cx={830} cy={1170} r={62} fill="#fff1d0" opacity={.95}/>
   <path d="M-40 1250 L120 1060 L230 1150 L380 960 L520 1130 L640 1020 L790 1180 L930 1000 L1120 1230 L1120 1420 L-40 1420Z" fill="url(#v2mtFar)" opacity={.85} filter="url(#v2blur4)"/>
   <path d="M380 960 L340 1010 L365 1005 L390 1030 L415 1000 L440 1012Z M930 1000 L895 1045 L925 1040 L950 1060 L975 1040Z M120 1060 L95 1090 L120 1086 L140 1100Z" fill="#f4f1f6" opacity={.9}/>
  </g>
  <g transform={`translate(${-p*20} 0)`}>
   <path d="M-40 1330 Q100 1190 250 1260 Q400 1170 560 1250 Q720 1160 880 1240 Q1000 1190 1120 1230 L1120 1440 L-40 1440Z" fill="url(#v2mtMid)"/>
   {[...Array(16)].map((_,i)=>{const x=60+i*68,h=60+((i*37)%50),y=1280+((i*53)%40);return <g key={'pn'+i} opacity={.9}><path d={`M${x} ${y-h} L${x-24} ${y} L${x+24} ${y}Z`} fill="#3f4d78"/><path d={`M${x} ${y-h} L${x-10} ${y-h+24} L${x+10} ${y-h+24}Z`} fill="#eef2fa"/></g>;})}
  </g>
  <path d="M-40 1385 Q300 1330 600 1370 Q860 1340 1120 1375 L1120 1450 L-40 1450Z" fill="url(#v2snowBank)"/>
</g>;
export const River:React.FC=()=><g>
  <path d="M0 1410 Q540 1385 1080 1402 L1080 1920 L0 1920Z" fill="url(#v2ice)"/>
  <path d="M0 1410 Q540 1385 1080 1402" stroke="#ffffff" strokeWidth={6} opacity={.9} fill="none"/>
  {/* Lichtstreifen */}
  <path d="M520 1420 L700 1420 L1080 1920 L760 1920Z" fill="#ffe2c4" opacity={.22}/>
  <path d="M600 1420 L660 1420 L900 1920 L820 1920Z" fill="#fff" opacity={.18}/>
  {/* Risse */}
  <g stroke="#ffffff" strokeWidth={4} fill="none" opacity={.75} strokeLinecap="round">
   <path d="M60 1530 l110 36 l50 -26 l130 64 l40 60"/><path d="M640 1760 l110 -26 l80 44 l160 -18"/><path d="M180 1830 l140 -36 l70 54"/><path d="M880 1490 l80 54 l60 -10"/>
  </g>
  <g stroke="#5f86b3" strokeWidth={2} fill="none" opacity={.5}><path d="M64 1534 l110 36 l50 -26 l130 64"/><path d="M644 1764 l110 -26 l80 44"/></g>
  {/* Schneeverwehungen */}
  <ellipse cx={120} cy={1690} rx={150} ry={26} fill="#ffffff" opacity={.85}/><ellipse cx={960} cy={1850} rx={170} ry={30} fill="#ffffff" opacity={.85}/><ellipse cx={540} cy={1900} rx={260} ry={34} fill="#ffffff" opacity={.7}/>
</g>;
export const Tree:React.FC=()=><g>
  {/* Stamm mit Wurzeln */}
  <path d="M-20 1450 Q40 1420 60 1300 Q85 1000 100 780 Q112 520 128 230 L222 230 Q236 520 250 780 Q262 1000 290 1300 Q320 1420 380 1450Z" fill="url(#v2bark)" stroke={INK} strokeWidth={7} filter="url(#v2shadow)"/>
  <g stroke="#2a1b12" strokeWidth={5} fill="none" opacity={.55} strokeLinecap="round">
   <path d="M150 300 Q140 420 158 520 Q170 640 150 760"/><path d="M190 280 Q205 420 196 560"/><path d="M120 860 Q130 1000 112 1140"/><path d="M220 820 Q240 980 226 1120 Q220 1220 240 1320"/><path d="M170 900 Q180 1020 168 1100"/>
  </g>
  <g stroke="#c49a6c" strokeWidth={4} fill="none" opacity={.45}><path d="M232 330 Q240 460 236 560"/><path d="M262 900 Q270 1040 262 1160"/></g>
  <ellipse cx={190} cy={690} rx={20} ry={30} fill="#3a271b" stroke={INK} strokeWidth={4}/>
  {/* Zweige */}
  <path d="M150 300 Q100 220 50 140 M196 262 Q250 170 320 110 M126 430 Q70 390 10 330" stroke="#4a3221" strokeWidth={24} strokeLinecap="round" fill="none"/>
  <path d="M150 300 Q100 220 50 140 M196 262 Q250 170 320 110" stroke="#ffffff" strokeWidth={8} strokeLinecap="round" fill="none" transform="translate(0 -9)" opacity={.95}/>
  <path d="M126 236 Q175 206 224 236" stroke="#fff" strokeWidth={18} strokeLinecap="round" fill="none"/>
</g>;
export const Branch:React.FC=()=><g filter="url(#v2shadow)">
  <path d={`M150 ${BR(180)+22} Q600 ${BR(600)+8} 1060 ${BR(1040)+20}`} stroke={INK} strokeWidth={64} fill="none" strokeLinecap="round"/>
  <path d={`M150 ${BR(180)+22} Q600 ${BR(600)+8} 1060 ${BR(1040)+20}`} stroke="url(#v2branch)" strokeWidth={50} fill="none" strokeLinecap="round"/>
  <path d={`M170 ${BR(180)+30} Q600 ${BR(600)+16} 1050 ${BR(1040)+28}`} stroke="#2a1b12" strokeWidth={4} opacity={.45} fill="none" strokeDasharray="60 30 20 40"/>
  <path d={`M180 ${BR(190)-5} Q600 ${BR(600)-20} 1040 ${BR(1030)-8}`} stroke="#ffffff" strokeWidth={20} fill="none" strokeLinecap="round"/>
  <path d={`M180 ${BR(190)-1} Q600 ${BR(600)-15} 1040 ${BR(1030)-4}`} stroke="#d4e4f2" strokeWidth={5} fill="none" strokeLinecap="round" opacity={.8}/>
  <path d="M900 534 Q930 490 968 456 M952 522 Q990 508 1030 504" stroke="#4a3221" strokeWidth={14} strokeLinecap="round" fill="none"/>
  {[[270,58],[300,34],[575,46],[612,70],[860,52],[900,78],[945,40],[992,62]].map(([x,l],i)=><g key={'ic'+i}>
   <path d={`M${x-10} ${BR(x)+22} Q${x} ${BR(x)+26} ${x+10} ${BR(x)+22} L${x+1} ${BR(x)+22+l} L${x-1} ${BR(x)+22+l}Z`} fill="url(#v2icicle)" stroke="#9cc6e6" strokeWidth={2.5}/>
   <path d={`M${x-3} ${BR(x)+28} L${x-1} ${BR(x)+14+l*.7}`} stroke="#fff" strokeWidth={2} opacity={.9}/>
  </g>)}
</g>;
export const Thermometer:React.FC<{x:number;y:number}>=({x,y})=><g transform={`translate(${x} ${y})`} filter="url(#v2shadow)">
  <rect x={-36} y={-120} width={72} height={232} rx={18} fill="#f7f4ee" stroke={INK} strokeWidth={6}/>
  <circle cx={0} cy={-104} r={6} fill="#888" stroke={INK} strokeWidth={2}/>
  <rect x={-8} y={-92} width={16} height={156} rx={8} fill="#e4e9ee" stroke={INK} strokeWidth={3}/>
  <rect x={-8} y={22} width={16} height={42} rx={8} fill="#2f7be0"/>
  <circle cx={0} cy={78} r={19} fill="#2f7be0" stroke={INK} strokeWidth={4}/><circle cx={-6} cy={72} r={5} fill="#fff" opacity={.7}/>
  {[-80,-56,-32,-8,16,40].map((yy,i)=><line key={'tk'+i} x1={12} y1={yy} x2={26} y2={yy} stroke={INK} strokeWidth={3}/>)}
  <text x={-16} y={-36} textAnchor="end" fontFamily="Fredoka" fontWeight={700} fontSize={16} fill={INK}>0</text>
  <rect x={-44} y={118} width={88} height={48} rx={10} fill="#1d2540"/>
  <text y={152} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={32} fill="#8fd0ff">−8 °C</text>
</g>;
// Liegender Steinlöwe auf Sockel (Profil nach rechts)
export const StoneLion:React.FC=()=><g filter="url(#v2shadow)">
  {/* Sockel */}
  <path d="M60 1268 L480 1268 L470 1300 L70 1300Z" fill="url(#v2stone)" stroke={INK} strokeWidth={6}/>
  <rect x={74} y={1298} width={392} height={118} fill="url(#v2stoneDark)" stroke={INK} strokeWidth={6}/>
  <rect x={196} y={1322} width={148} height={62} rx={6} fill="url(#v2brass)" stroke={INK} strokeWidth={4}/>
  <line x1={214} y1={1344} x2={326} y2={1344} stroke="#6b4f18" strokeWidth={4}/><line x1={226} y1={1362} x2={314} y2={1362} stroke="#6b4f18" strokeWidth={4}/>
  <path d="M92 1320 l26 42 l-8 30 M440 1310 l-18 50" stroke={INK} strokeWidth={3} opacity={.4} fill="none"/>
  <ellipse cx={100} cy={1408} rx={18} ry={8} fill="#6f8f4a" opacity={.8}/><ellipse cx={444} cy={1300} rx={14} ry={6} fill="#6f8f4a" opacity={.8}/>
  {/* Schwanz */}
  <path d="M110 1240 Q60 1250 70 1210 Q78 1186 104 1196" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round"/>
  <path d="M110 1240 Q60 1250 70 1210 Q78 1186 104 1196" stroke="#a9afb6" strokeWidth={13} fill="none" strokeLinecap="round"/>
  {/* Körper liegend */}
  <path d="M100 1270 Q86 1170 170 1140 Q260 1112 340 1126 Q380 1132 392 1180 L400 1270Z" fill="url(#v2stone)" stroke={INK} strokeWidth={7}/>
  {/* Hinterbein */}
  <path d="M120 1270 Q112 1200 170 1192 Q220 1192 228 1250 L232 1270Z" fill="#b3b9bf" stroke={INK} strokeWidth={6}/>
  {/* Vorderpfoten */}
  <path d="M330 1270 L330 1236 Q336 1222 380 1222 L468 1224 Q486 1230 482 1250 Q480 1268 462 1270Z" fill="#b8bec4" stroke={INK} strokeWidth={6}/>
  <path d="M444 1230 v34 M458 1232 v34" stroke={INK} strokeWidth={3} opacity={.6}/>
  {/* Mähne: große gewellte Löwenmähne */}
  <path d={(()=>{const cx=405,cy=1075,n=18;let d='';for(let i=0;i<=n;i++){const a0=(i/n)*Math.PI*2;const r=112+(i%2?0:14);const x=cx+Math.cos(a0)*r*1.02,y=cy+Math.sin(a0)*r*.95;d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)+' ';}return d+'Z';})()} fill="#8a9198" stroke={INK} strokeWidth={7} strokeLinejoin="round"/>
  <g stroke={INK} strokeWidth={4} fill="none" opacity={.5} strokeLinecap="round">
   {[...Array(10)].map((_,i)=>{const a0=Math.PI*.55+i*.16;return <path key={'mn'+i} d={`M${405+Math.cos(a0)*50} ${1075+Math.sin(a0)*50} Q${405+Math.cos(a0+.2)*80} ${1075+Math.sin(a0+.2)*80} ${405+Math.cos(a0)*108} ${1075+Math.sin(a0)*100}`}/>;})}
  </g>
  {/* Gesicht 3/4 nach rechts */}
  <path d="M368 1020 Q420 990 470 1014 Q500 1030 506 1062 Q512 1100 488 1128 Q450 1158 408 1144 Q370 1130 360 1090 Q352 1046 368 1020Z" fill="url(#v2stone)" stroke={INK} strokeWidth={7}/>
  {/* Ohren */}
  <path d="M378 1018 Q368 990 392 984 Q404 1000 396 1018Z" fill="#a3a9b0" stroke={INK} strokeWidth={5}/>
  <path d="M452 1004 Q458 978 482 986 Q482 1008 468 1014Z" fill="#a3a9b0" stroke={INK} strokeWidth={5}/>
  {/* Schnauze */}
  <ellipse cx={474} cy={1100} rx={34} ry={24} fill="#c4c9ce" stroke={INK} strokeWidth={5}/>
  <path d="M470 1072 L500 1072 L486 1090Z" fill="#5e656c" stroke={INK} strokeWidth={4} strokeLinejoin="round"/>
  <path d="M486 1090 L486 1104 M486 1104 Q474 1116 462 1108 M486 1104 Q498 1116 508 1108" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round"/>
  {[[458,1098],[452,1108],[500,1098]].map(([x,y],i)=><circle key={'wh'+i} cx={x} cy={y} r={2.5} fill={INK}/>)}
  {/* leere Steinaugen + ernste Brauen */}
  <path d="M412 1052 Q426 1044 440 1054 Q426 1062 412 1052Z" fill="#d3d7db" stroke={INK} strokeWidth={4}/>
  <path d="M466 1050 Q478 1044 490 1052 Q478 1058 466 1050Z" fill="#d3d7db" stroke={INK} strokeWidth={4}/>
  <path d="M406 1040 Q426 1030 444 1042 M462 1040 Q478 1032 494 1042" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round"/>
  {/* Risse, Moos */}
  <path d="M250 1130 l-10 40 l16 30 M420 1110 l-8 18" stroke={INK} strokeWidth={3} opacity={.5} fill="none"/>
  <ellipse cx={180} cy={1268} rx={22} ry={6} fill="#6f8f4a" opacity={.85}/>
  {/* Schnee */}
  <path d="M150 1150 Q240 1102 340 1124 Q300 1140 250 1138 Q190 1146 150 1150Z" fill="#fff" stroke="#c6d6e6" strokeWidth={3}/>
  <path d="M318 990 Q400 930 492 972 Q440 974 400 984 Q350 994 318 990Z" fill="#fff" stroke="#c6d6e6" strokeWidth={3}/>
  <path d="M342 1222 Q400 1210 472 1222 Q420 1230 342 1222Z" fill="#fff"/>
  <path d="M60 1268 Q270 1246 480 1268 Q470 1276 60 1276Z" fill="#fff"/>
</g>;
export const Croc:React.FC<{x:number;y:number;dir:number;k:number}>=({x,y,dir,k})=><g transform={`translate(${x} ${y}) scale(${dir*k} ${k})`}>
  <ellipse cx={-10} cy={44} rx={150} ry={34} fill="#0b1430" opacity={.18} filter="url(#v2blur10)"/>
  <ellipse cx={-10} cy={36} rx={136} ry={32} fill="#f4fbff" stroke="#8fb8d4" strokeWidth={5}/>
  <path d="M-130 40 Q-10 60 120 38" stroke="#cfe4f3" strokeWidth={6} fill="none"/>
  <g transform="rotate(-28)">
   <ellipse cx={-40} cy={0} rx={64} ry={48} fill="url(#v2croc)" stroke={INK} strokeWidth={6}/>
   <path d="M-40 10 Q40 20 164 40 Q182 46 172 62 Q60 56 -50 44Z" fill="url(#v2croc)" stroke={INK} strokeWidth={6} strokeLinejoin="round"/>
   <path d="M-25 -2 Q90 -34 174 -48 L164 42 Q60 24 -30 14Z" fill="url(#v2mouth)" stroke={INK} strokeWidth={4}/>
   <path d="M40 4 Q100 -6 150 -10" stroke="#f08a9b" strokeWidth={10} strokeLinecap="round" opacity={.7}/>
   {[0,1,2,3,4,5].map(i=><path key={'lt'+i} d={`M${0+i*27} ${22+i*4} l9 -18 l9 19Z`} fill="#fff6e4" stroke={INK} strokeWidth={2.5}/>)}
   <path d="M-54 -28 Q40 -74 176 -74 Q198 -70 188 -48 Q100 -34 -22 -2Z" fill="url(#v2croc)" stroke={INK} strokeWidth={6} strokeLinejoin="round"/>
   {[0,1,2,3,4,5].map(i=><path key={'ut'+i} d={`M${10+i*27} ${-20-i*5} l9 19 l9 -21Z`} fill="#fff6e4" stroke={INK} strokeWidth={2.5}/>)}
   {/* Schuppen */}
   {[0,1,2,3,4].map(i=><rect key={'sc'+i} x={-10+i*34} y={-66+i*-1} width={20} height={10} rx={5} fill="#4f6f38" opacity={.8}/>)}
   {[0,1,2].map(i=><rect key={'sb'+i} x={-80+i*26} y={-38} width={18} height={10} rx={5} fill="#4f6f38" opacity={.8}/>)}
   <circle cx={170} cy={-76} r={9} fill="#6f8f58" stroke={INK} strokeWidth={3}/><circle cx={152} cy={-80} r={8} fill="#6f8f58" stroke={INK} strokeWidth={3}/>
   <circle cx={-14} cy={-60} r={26} fill="url(#v2croc)" stroke={INK} strokeWidth={5}/>
   <circle cx={-10} cy={-64} r={13} fill="#f0d35a" stroke={INK} strokeWidth={3}/><rect x={-12} y={-75} width={5} height={22} rx={2} fill={INK}/><circle cx={-6} cy={-69} r={3} fill="#fff"/>
   {[[40,-54],[90,-62],[-60,-20],[120,42],[-30,22],[140,-70]].map(([a,b],i)=><path key={'fr'+i} d={`M${a-6} ${b} L${a+6} ${b} M${a} ${b-6} L${a} ${b+6}`} stroke="#fff" strokeWidth={2.5}/>)}
  </g>
 </g>;
export const Snake:React.FC=()=>{const by=(x:number)=>BR(x)+14;
 const d=`M290 ${by(290)} C326 ${by(290)-62} 370 ${by(300)+60} 400 ${by(400)} C432 ${by(400)-62} 474 ${by(400)+60} 505 ${by(505)+22}`;
 return <g filter="url(#v2shadow)">
  <path d={d} stroke={INK} strokeWidth={56} fill="none" strokeLinecap="round"/>
  <path d={d} stroke="url(#v2snake)" strokeWidth={44} fill="none" strokeLinecap="round"/>
  <path d={d} stroke="#2f5216" strokeWidth={14} strokeDasharray="12 22" fill="none"/>
  <path d={d} stroke="#d8f0a0" strokeWidth={5} fill="none" opacity={.55} transform="translate(0 -12)"/>
  <g transform={`translate(${548} ${by(505)+42}) rotate(14) scale(1.6)`}>
   <path d="M-38 -22 Q16 -36 46 -6 Q24 24 -38 20Z" fill="url(#v2snake)" stroke={INK} strokeWidth={5} strokeLinejoin="round"/>
   <path d="M-20 -12 Q10 -18 30 -6" stroke="#2f5216" strokeWidth={4} fill="none"/>
   <circle cx={10} cy={-10} r={8} fill="#f3d23c" stroke={INK} strokeWidth={3}/><rect x={8.5} y={-17} width={3.5} height={14} rx={2} fill={INK}/><circle cx={13} cy={-13} r={2} fill="#fff"/>
   <circle cx={38} cy={-6} r={2} fill={INK}/>
  </g>
  {[[312,-14],[350,20],[388,-12],[424,16],[458,-14],[492,24],[524,34]].map(([x,dd],i)=><g key={'rf'+i} stroke="#ffffff" strokeWidth={3}><path d={`M${x-7} ${by(x)+dd} L${x+7} ${by(x)+dd} M${x} ${by(x)+dd-7} L${x} ${by(x)+dd+7}`}/></g>)}
 </g>;};
export const Boy:React.FC<{gx:number;gy:number;mode:'hang'|'fall'|'stand'|'cheer';sway:number;k?:number;shadow?:number}>=({gx,gy,mode,sway,k=1.25,shadow=0})=>{
 const hands=mode==='hang'?[[-58,-200],[52,-204]]:mode==='fall'?[[-80,-120],[80,-120]]:mode==='cheer'?[[-118,-112],[118,-112]]:[[-72,150],[72,150]];
 const scared=mode==='hang'||mode==='fall';
 return <g>
  {shadow>0&&<ellipse cx={gx} cy={gy+k*362} rx={90*shadow} ry={18*shadow} fill="#0b1430" opacity={.25*shadow} filter="url(#v2blur4)"/>}
  <g transform={`translate(${gx} ${gy}) scale(${k}) rotate(${sway} 0 ${mode==='hang'?-200:0})`} filter="url(#v2shadow)">
  {/* Beine */}
  <path d="M-24 186 L-34 334" stroke={INK} strokeWidth={44} strokeLinecap="round"/><path d="M-24 186 L-34 334" stroke="#2b3550" strokeWidth={34} strokeLinecap="round"/>
  <path d="M24 186 L38 330" stroke={INK} strokeWidth={44} strokeLinecap="round"/><path d="M24 186 L38 330" stroke="#36426a" strokeWidth={34} strokeLinecap="round"/>
  {/* Stiefel */}
  <path d="M-62 330 Q-60 310 -30 312 L-12 318 Q-4 352 -20 360 L-64 360 Q-74 350 -62 330Z" fill="#5b3a22" stroke={INK} strokeWidth={5}/><rect x={-68} y={354} width={58} height={10} rx={4} fill="#2a1a10"/>
  <path d="M18 326 Q28 306 54 312 L66 324 Q80 352 62 358 L22 358 Q12 348 18 326Z" fill="#5b3a22" stroke={INK} strokeWidth={5}/><rect x={16} y={352} width={58} height={10} rx={4} fill="#2a1a10"/>
  <path d="M-60 318 Q-40 308 -18 318 M20 314 Q40 304 62 316" stroke="#fff" strokeWidth={6} opacity={.9}/>
  {/* Arme */}
  {hands.map(([hx,hy],i)=><g key={'a'+i}>
   <path d={`M${i?34:-34} 16 L${hx} ${hy}`} stroke={INK} strokeWidth={40} strokeLinecap="round"/><path d={`M${i?34:-34} 16 L${hx} ${hy}`} stroke="url(#v2jacket)" strokeWidth={30} strokeLinecap="round"/>
   <circle cx={hx} cy={hy} r={19} fill="#e4572e" stroke={INK} strokeWidth={5}/><path d={`M${hx-10} ${hy+8} q10 6 20 0`} stroke="#fff" strokeWidth={3} fill="none" opacity={.8}/>
  </g>)}
  {/* Pufferjacke */}
  <path d="M-64 6 Q-70 110 -62 196 Q0 214 62 196 Q70 110 64 6 Q0 -16 -64 6Z" fill="url(#v2jacket)" stroke={INK} strokeWidth={7}/>
  {[54,102,150].map((yy,i)=><path key={'q'+i} d={`M-62 ${yy} Q0 ${yy+12} 62 ${yy}`} stroke="#1f3f94" strokeWidth={4} fill="none" opacity={.7}/>)}
  <line x1={0} y1={10} x2={0} y2={200} stroke="#c9d6ff" strokeWidth={4} opacity={.7}/>
  <path d="M30 20 Q48 80 44 180" stroke="#a9c3ff" strokeWidth={8} opacity={.4} fill="none"/>
  {/* Schal */}
  <path d="M-52 0 Q0 30 52 0 L44 -18 Q0 6 -44 -18Z" fill="#e4572e" stroke={INK} strokeWidth={5}/>
  <path d="M20 6 L28 80 L6 82 L2 10Z" fill="#e4572e" stroke={INK} strokeWidth={4}/>
  <path d="M8 30 l18 -2 M10 52 l18 -2" stroke="#fff" strokeWidth={5} opacity={.85}/>
  {/* Kopf */}
  <circle cx={0} cy={-64} r={56} fill="url(#v2skin)" stroke={INK} strokeWidth={7}/>
  <ellipse cx={-56} cy={-60} rx={10} ry={14} fill="#f0b896" stroke={INK} strokeWidth={4}/><ellipse cx={56} cy={-60} rx={10} ry={14} fill="#f0b896" stroke={INK} strokeWidth={4}/>
  {scared?<>
   <ellipse cx={-20} cy={-66} rx={13} ry={15} fill="#fff" stroke={INK} strokeWidth={4}/><ellipse cx={20} cy={-66} rx={13} ry={15} fill="#fff" stroke={INK} strokeWidth={4}/>
   <circle cx={-18} cy={-62} r={6} fill={INK}/><circle cx={22} cy={-62} r={6} fill={INK}/><circle cx={-16} cy={-65} r={2} fill="#fff"/><circle cx={24} cy={-65} r={2} fill="#fff"/>
   <path d="M-34 -90 Q-22 -98 -8 -88 M8 -88 Q22 -98 34 -90" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round"/>
   <ellipse cx={0} cy={-30} rx={11} ry={14} fill="#7a2a1a" stroke={INK} strokeWidth={4}/>
   <path d="M44 -96 q6 10 0 18 q-6 -8 0 -18Z" fill="#9fd4ff" stroke={INK} strokeWidth={2}/>
  </>:<>
   <path d="M-30 -68 q10 -12 20 0 M10 -68 q10 -12 20 0" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round"/>
   <path d="M-24 -42 Q0 -14 24 -42 Q0 -34 -24 -42Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round"/>
  </>}
  <circle cx={-36} cy={-46} r={10} fill="#ff8a8a" opacity={.55}/><circle cx={36} cy={-46} r={10} fill="#ff8a8a" opacity={.55}/>
  {/* Strickmütze */}
  <path d="M-58 -80 Q-56 -150 0 -152 Q56 -150 58 -80Z" fill="#e4572e" stroke={INK} strokeWidth={6}/>
  {[-36,-12,12,36].map((xx,i)=><path key={'kn'+i} d={`M${xx} -84 Q${xx+4} -116 ${xx} -142`} stroke="#b83c1c" strokeWidth={4} fill="none" opacity={.8}/>)}
  <rect x={-62} y={-96} width={124} height={26} rx={13} fill="#f7f2ea" stroke={INK} strokeWidth={5}/>
  <g>{[[-10,-160],[8,-162],[0,-172],[-6,-150],[10,-150]].map(([a,b],i)=><circle key={'pp'+i} cx={a} cy={b} r={11} fill="#f7f2ea" stroke={INK} strokeWidth={3}/>)}</g>
  {/* Atemwolke */}
  <g opacity={.8}><circle cx={74} cy={-36} r={11} fill="#fff"/><circle cx={92} cy={-46} r={15} fill="#fff"/><circle cx={114} cy={-40} r={10} fill="#fff"/></g>
  </g>
 </g>;};
// Vordergrund-Schneeflocken (statisch, unscharf)
export const FgSnow:React.FC=()=><g>{[...Array(14)].map((_,i)=><circle key={'fg'+i} cx={(i*331+90)%1080} cy={200+((i*487)%1500)} r={i%3?7:12} fill="#fff" opacity={.6} filter="url(#v2blur4)"/>)}</g>;
