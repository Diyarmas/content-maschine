import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot} from 'remotion';
import {N,Y,R,C,cl,PB,FONT} from './kit';
// „Ein Weihnachtsmann ist eingefroren – findest du ihn?“ – Knobelzeit-Konzentrationstest (Diyar 15.12., Lösung bleibt offen)
// 10 Spalten (A–J) × 15 Reihen (1–15) = 150 Weihnachtsmänner. Eingefroren: geheim, siehe COO.md (nicht im Video zeigen).
const COLS=10,ROWS=15,X0=112,DX=95,Y0=548,DY=62;
const FROZEN=[2,9]; // Spalte C, Reihe 10 (nur intern)
const INK='#1d2540';
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const Santa=({x,y,i,t,still}:{x:number;y:number;i:number;t:number;still:boolean})=>{
 // Bewegung: jeder bewegt sich dauerhaft, aber unterschiedlich (Wackeln, Winken, Hüpfen) – Amplituden mit Untergrenze, damit es lösbar bleibt
 const k=Math.floor(rnd(i+5)*3),f=1.1+rnd(i+9)*1.3,ph=rnd(i+13)*6.28,w=t*f*6.28+ph;
 const sway=still?0:(k===0?5.5:2.2)*Math.sin(w);
 const bob=still?0:(k===2?-7*Math.abs(Math.sin(w)):-2*Math.abs(Math.sin(w*.5)));
 const arm=still?0:(k===1?26:9)*Math.sin(w*1.3);
 const sack=rnd(i+21)<.28,flip=rnd(i+31)<.5?-1:1;
 return <g transform={`translate(${x} ${y+bob}) rotate(${sway}) scale(${flip*.92} .92)`}>
  <ellipse cx={0} cy={44-bob} rx={30} ry={7} fill="#000" opacity={.22}/>
  {sack&&<g transform="translate(-30 8) rotate(-12)"><ellipse rx={17} ry={21} fill="#8a5a33" stroke={INK} strokeWidth={3}/><path d="M-7 -19 Q0 -27 7 -19" stroke={INK} strokeWidth={3} fill="none"/></g>}
  {/* Beine/Stiefel */}
  <rect x={-17} y={22} width={13} height={18} fill="#c8102e" stroke={INK} strokeWidth={3}/><rect x={4} y={22} width={13} height={18} fill="#c8102e" stroke={INK} strokeWidth={3}/>
  <rect x={-21} y={36} width={18} height={9} rx={4} fill={INK}/><rect x={3} y={36} width={18} height={9} rx={4} fill={INK}/>
  {/* Körper */}
  <path d="M-27 26 Q-29 -10 0 -12 Q29 -10 27 26 Z" fill="#d7192f" stroke={INK} strokeWidth={3.5}/>
  <rect x={-27} y={14} width={54} height={8} fill={INK}/><rect x={-6} y={13} width={12} height={10} rx={2} fill={Y} stroke={INK} strokeWidth={2}/>
  <rect x={-3} y={-10} width={6} height={24} fill="#fff" opacity={.9}/>
  {/* Arme */}
  <g transform={`translate(-24 -4) rotate(${20+arm*.3})`}><rect x={-6} y={0} width={12} height={24} rx={6} fill="#d7192f" stroke={INK} strokeWidth={3}/><circle cy={26} r={6} fill="#fff" stroke={INK} strokeWidth={2.5}/></g>
  <g transform={`translate(24 -4) rotate(${-20-arm})`}><rect x={-6} y={0} width={12} height={24} rx={6} fill="#d7192f" stroke={INK} strokeWidth={3}/><circle cy={26} r={6} fill="#fff" stroke={INK} strokeWidth={2.5}/></g>
  {/* Kopf + Bart */}
  <circle cy={-24} r={15} fill="#f1c7a3" stroke={INK} strokeWidth={3}/>
  <path d="M-16 -22 Q-18 0 0 4 Q18 0 16 -22 Q8 -14 0 -16 Q-8 -14 -16 -22Z" fill="#fff" stroke={INK} strokeWidth={2.5}/>
  <circle cx={-5} cy={-27} r={2.4} fill={INK}/><circle cx={5} cy={-27} r={2.4} fill={INK}/><circle cy={-21} r={3} fill="#e98a7a"/>
  {/* Mütze */}
  <path d="M-16 -33 Q-6 -58 18 -50 L12 -36 Z" fill="#d7192f" stroke={INK} strokeWidth={3}/>
  <rect x={-18} y={-38} width={34} height={8} rx={4} fill="#fff" stroke={INK} strokeWidth={2.5}/><circle cx={19} cy={-51} r={5.5} fill="#fff" stroke={INK} strokeWidth={2.5}/>
 </g>;};
const Tree=({x,y,s}:{x:number;y:number;s:number})=><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -120 L50 -40 L30 -40 L65 20 L-65 20 L-30 -40 L-50 -40Z" fill="#1f6e4a" stroke={INK} strokeWidth={5}/><rect x={-10} y={20} width={20} height={22} fill="#6b4a2e" stroke={INK} strokeWidth={4}/><path d="M-30 -40 Q0 -30 30 -40 M-45 18 Q0 30 45 18" stroke="#fff" strokeWidth={6} fill="none" opacity={.85}/></g>;
const SantaV:React.FC=()=>{
 const f=useCurrentFrame(),t=f/30,D=15;
 const left=Math.max(0,Math.ceil(D-.3-t)),u=cl(t/(D-.3)),circ=2*Math.PI*44;
 return <AbsoluteFill style={{background:'#16234a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0e1838"/><stop offset=".55" stopColor="#24356e"/><stop offset="1" stopColor="#3b4f8f"/></linearGradient></defs>
   <rect width={1080} height={1920} fill="url(#sky)"/>
   {[...Array(40)].map((_,i)=><circle key={'st'+i} cx={rnd(i+70)*1080} cy={rnd(i+90)*460} r={1.5+rnd(i+3)*2.5} fill="#fff" opacity={.4+.4*Math.sin(t*2+i)}/>)}
   <path d="M0 520 Q270 470 540 505 Q810 540 1080 490 L1080 1920 L0 1920Z" fill="#dfe9f7"/>
   <Tree x={80} y={1600} s={1.1}/><Tree x={1000} y={1590} s={1.05}/>
   <path d="M0 1560 Q300 1520 540 1550 Q800 1580 1080 1540 L1080 1920 L0 1920Z" fill="#f3f7fd"/>
   {/* Raster-Beschriftung für Kommentare */}
   {[...Array(COLS)].map((_,c)=><text key={'c'+c} x={X0+c*DX} y={Y0-84} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">{'ABCDEFGHIJ'[c]}</text>)}
   {[...Array(ROWS)].map((_,r)=><text key={'r'+r} x={X0-78} y={Y0+r*DY+12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#fff" stroke={INK} strokeWidth={7} paintOrder="stroke">{r+1}</text>)}
   {[...Array(ROWS)].map((_,r)=>[...Array(COLS)].map((_,c)=>{const i=r*COLS+c;const off=0;
     return <Santa key={i} x={X0+c*DX+off+(rnd(i+51)-.5)*8} y={Y0+r*DY+(rnd(i+61)-.5)*8} i={i} t={t} still={c===FROZEN[0]&&r===FROZEN[1]}/>;}))}
   {/* fallender Schnee */}
   {[...Array(55)].map((_,i)=>{const sp=40+rnd(i+200)*50;const y=((rnd(i+210)*1920+t*sp)%1920);const x=rnd(i+220)*1080+Math.sin(t+i)*14;return <circle key={'sn'+i} cx={x} cy={y} r={2.5+rnd(i+230)*3} fill="#fff" opacity={.75}/>;})}
   {/* Titel */}
   <g transform={`translate(540 132) scale(${PB(t,0,.3)})`}><rect x={-250} y={-38} width={500} height={70} rx={35} fill={R} stroke={INK} strokeWidth={6}/><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill="#fff">🎄 KONZENTRATIONSTEST</text></g>
   <text x={540} y={268} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={66} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">EIN WEIHNACHTSMANN</text>
   <text x={540} y={350} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={66} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">IST <tspan fill="#8fd8ff">EINGEFROREN</tspan> ❄️</text>
   <text x={540} y={428} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={Y} stroke={INK} strokeWidth={11} paintOrder="stroke">FINDEST DU IHN?</text>
   {/* Timer */}
   <g transform="translate(990 300)"><circle r={56} fill={C} stroke={INK} strokeWidth={6}/><circle r={44} fill="none" stroke={u>.7?R:'#2a9d8f'} strokeWidth={11} strokeDasharray={`${circ*(1-u)} ${circ}`} transform="rotate(-90)" strokeLinecap="round"/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill={INK}>{left}</text></g>
   {/* unten */}
   <text x={540} y={1650} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={INK}>150 WEIHNACHTSMÄNNER · NUR EINER BEWEGT SICH NICHT</text>
   <g transform={`translate(540 1760) scale(${.96+.04*Math.sin(t*5)})`}><rect x={-470} y={-48} width={940} height={96} rx={48} fill={Y} stroke={INK} strokeWidth={7}/><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={38} fill={INK}>SCHREIB DIE KOORDINATE IN DIE KOMMENTARE 👇</text></g>
  </svg>
 </AbsoluteFill>;
};
const Root:React.FC=()=><Composition id="SantaDE" component={SantaV} durationInFrames={450} fps={30} width={1080} height={1920}/>;
registerRoot(Root);
