import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot, staticFile} from 'remotion';
import {Y,R,C,cl,PB,FONT} from './kit';
// „Finde alle 10 Enten“ – Ententreppe (Diyar 15.12., nur Vorschau, keine Auflösung)
// Fundstellen (nur intern, siehe COO.md): 5 auf der Treppe, Brüstung oben, hinter linkem Topf, Hortensie rechts, Fenstersims links, Farn hinten, Gartenweg rechts.
const INK='#1d2540', BG=staticFile('ententreppe/bg.png');
type D={x:number;y:number;h:number;flip?:boolean;f:number;ph:number;kind?:number};
const DUCKS:D[]=[
 {x:335,y:1490,h:210,f:1.3,ph:0},          // Treppe 1
 {x:300,y:1205,h:140,f:1.1,ph:1.7,flip:true},
 {x:345,y:1012,h:96,f:1.5,ph:3.1},
 {x:925,y:1092,h:62,f:1.2,ph:.6,flip:true},  // Gartenweg rechts unten
 {x:330,y:694,h:40,f:1.4,ph:2.2},           // Treppe oben (Podest)
 {x:478,y:632,h:34,f:.9,ph:4.0,flip:true},  // auf der Brüstung
 {x:250,y:598,h:50,f:1.0,ph:5.1,kind:1},    // hinter dem Topf links (verdeckt)
 {x:985,y:688,h:38,f:1.25,ph:2.9,flip:true},// in der Hortensie rechts
 {x:58,y:186,h:36,f:1.1,ph:1.1},            // auf dem Fenstersims links
 {x:545,y:540,h:30,f:1.35,ph:3.7,flip:true},// im Farn hinten
];
const Duck=({d,t}:{d:D;t:number})=>{
 const w=t*d.f*6.283+d.ph, s=d.h/100;
 const rock=6*Math.sin(w), bob=-3*Math.abs(Math.sin(w)), head=8*Math.sin(w*.5+1), step=Math.sin(w)>0;
 return <g transform={`translate(${d.x} ${d.y}) scale(${(d.flip?-1:1)*s} ${s})`}>
  <ellipse cx={0} cy={2} rx={34} ry={7} fill="#000" opacity={.28}/>
  <g transform={`translate(0 ${bob}) rotate(${rock} 0 -10)`}>
   {/* Füße */}
   <path d={`M-14 -6 L-14 ${step?0:-2} L-26 ${step?2:0} L-4 ${step?2:0}Z`} fill="#f08a24" stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
   <path d={`M10 -6 L10 ${step?-2:0} L-2 ${step?0:2} L20 ${step?0:2}Z`} fill="#f08a24" stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
   {/* Körper */}
   <path d="M-30 -30 Q-34 -6 -6 -6 L18 -6 Q40 -8 36 -34 Q44 -40 40 -50 Q30 -44 20 -46 Q10 -58 0 -50 L-14 -48 Q-30 -48 -30 -30Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round"/>
   <path d="M-6 -36 Q8 -30 20 -38" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round"/>
   {/* Kopf */}
   <g transform={`rotate(${head} -14 -52)`}>
    <path d="M-24 -50 Q-30 -70 -18 -82 Q-4 -92 6 -80 Q12 -70 4 -54 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round"/>
    <path d="M-24 -72 Q-42 -70 -44 -64 Q-36 -60 -22 -63Z" fill="#ffb020" stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
    <circle cx={-12} cy={-74} r={3.6} fill={INK}/><circle cx={-11} cy={-75.5} r={1.1} fill="#fff"/>
   </g>
  </g>
 </g>;};
const T:any={de:{pill:'🦆 ADLERAUGEN-TEST',t1:'FINDE ALLE ',t2:' ENTEN',sub:'SCHAFFST DU ALLE?',cta:"WIE VIELE HAST DU? SCHREIB'S 👇",fs:86,pw:230},es:{pill:'🦆 TEST DE OJO DE ÁGUILA',t1:'ENCUENTRA LOS ',t2:' PATOS',sub:'¿LOS ENCUENTRAS TODOS?',cta:'¿CUÁNTOS ENCONTRASTE? ¡ESCRÍBELO! 👇',fs:74,pw:280}};
const Ente:React.FC<{lang?:string}>=({lang='de'})=>{const L=T[lang];
 const f=useCurrentFrame(),t=f/30,D=12;
 const left=Math.max(0,Math.ceil(D-t)),u=cl(t/D),circ=2*Math.PI*44;
 return <AbsoluteFill style={{background:'#000'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <clipPath id="pot"><path d="M203 574 Q248 566 294 574 L292 592 L284 600 L276 656 Q248 666 220 656 L212 600 L204 592Z"/></clipPath>
    <linearGradient id="top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1530" stopOpacity=".55"/><stop offset="1" stopColor="#0b1530" stopOpacity="0"/></linearGradient>
   </defs>
   <image href={BG} width={1080} height={1920}/>
   {DUCKS.map((d,i)=><Duck key={i} d={d} t={t}/>)}
   {/* Vordergrund: Topf verdeckt die Ente dahinter */}
   <image href={BG} width={1080} height={1920} clipPath="url(#pot)"/>
   <rect width={1080} height={420} fill="url(#top)"/>
   <g transform={`translate(540 110) scale(${PB(t,0,.3)})`}><rect x={-L.pw} y={-38} width={L.pw*2} height={70} rx={35} fill={R} stroke={INK} strokeWidth={6}/><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill="#fff">{L.pill}</text></g>
   <text x={540} y={250} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={L.fs} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">{L.t1}<tspan fill={Y}>10</tspan>{L.t2}</text>
   <text x={540} y={330} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={Y} stroke={INK} strokeWidth={11} paintOrder="stroke">{L.sub}</text>
   <g transform="translate(990 430)"><circle r={56} fill={C} stroke={INK} strokeWidth={6}/><circle r={44} fill="none" stroke={u>.7?R:'#2a9d8f'} strokeWidth={11} strokeDasharray={`${circ*(1-u)} ${circ}`} transform="rotate(-90)" strokeLinecap="round"/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill={INK}>{left}</text></g>
   <g transform={`translate(540 1790) scale(${.96+.04*Math.sin(t*5)})`}><rect x={-440} y={-50} width={880} height={100} rx={50} fill={Y} stroke={INK} strokeWidth={7}/><text y={15} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={lang==='es'?36:42} fill={INK}>{L.cta}</text></g>
  </svg>
 </AbsoluteFill>;
};
const Root:React.FC=()=><><Composition id="EntenDE" component={Ente} durationInFrames={375} fps={30} width={1080} height={1920} defaultProps={{lang:'de'}}/><Composition id="EntenES" component={Ente} durationInFrames={375} fps={30} width={1080} height={1920} defaultProps={{lang:'es'}}/></>;
registerRoot(Root);
