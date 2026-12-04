import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,qb,tag,cam,flash,vign} from './kit';
import WD from './w_park_de.json'; import WE from './w_park_en.json'; import WS from './w_park_es.json'; import WP from './w_park_pt.json'; import WF from './w_park_fr.json';
// Parkplatz-Klassiker: 16 06 68 88 [Auto] 98 -> umgedreht 86 [87] 88 89 90 91.
const L:any={
 de:{W:WD,sol:'LÖSUNG',done:'87!',cards:{0:['KINDER LÖSEN DAS','IN 5 SEKUNDEN'],2:['AUF WELCHER NUMMER','STEHT DAS AUTO?'],8:['DREH DAS BILD','EINFACH UM!'],10:['DAS AUTO STEHT','AUF DER 87']}},
 en:{W:WE,sol:'ANSWER',done:'87!',cards:{0:['KIDS SOLVE THIS','IN 5 SECONDS'],2:['WHAT NUMBER IS','THE CAR PARKED ON?'],8:['JUST TURN THE','PICTURE AROUND!'],10:['THE CAR IS','PARKED ON 87']}},
 es:{W:WS,sol:'SOLUCIÓN',done:'¡87!',cards:{0:['LOS NIÑOS LO','RESUELVEN EN 5 S'],2:['¿EN QUÉ NÚMERO','ESTÁ EL COCHE?'],8:['¡DALE LA VUELTA','A LA IMAGEN!'],10:['EL COCHE ESTÁ','EN EL 87']}},
 fr:{W:WF,sol:'SOLUTION',done:'87 !',cards:{0:['LES ENFANTS TROUVENT','EN 5 SECONDES'],2:['SUR QUEL NUMÉRO','EST GARÉE LA VOITURE ?'],8:["RETOURNE","L'IMAGE !"],10:['LA VOITURE EST','SUR LE 87']}},
 pt:{W:WP,sol:'SOLUÇÃO',done:'87!',cards:{0:['CRIANÇAS RESOLVEM','EM 5 SEGUNDOS'],2:['EM QUE NÚMERO','ESTÁ O CARRO?'],8:['É SÓ VIRAR','A IMAGEM!'],10:['O CARRO ESTÁ','NA VAGA 87']}},
};
const NUMS=['16','06','68','88','','98'];const SW=130,X0=540-3*SW,Y0=760,SH=420;
const car=(x:number,y:number,col='#e63946',id='c')=><g transform={`translate(${x} ${y})`}>
 <rect x={-44} y={-140} width={104} height={300} rx={38} fill="#000" opacity={.35} transform="translate(10 14)" filter="url(#blur6)"/>
 {[-1,1].map(sx=>[-88,88].map(v=><rect key={sx+'_'+v} x={sx*50-(sx>0?0:16)} y={v-28} width={16} height={56} rx={6} fill="#151515"/>))}
 <rect x={-50} y={-152} width={100} height={304} rx={38} fill={`url(#body${id})`} stroke="#1a1010" strokeWidth={6}/>
 <rect x={-30} y={-148} width={60} height={20} rx={8} fill="#fff" opacity={.25}/>
 <path d="M-38 -98 Q0 -122 38 -98 L32 -38 Q0 -46 -32 -38Z" fill="url(#glass)" stroke="#1a1010" strokeWidth={4}/>
 <rect x={-34} y={-30} width={68} height={70} rx={12} fill={col} stroke="#1a1010" strokeWidth={3} opacity={.9}/>
 <path d="M-34 52 Q0 44 34 52 L30 96 Q0 104 -30 96Z" fill="url(#glass)" stroke="#1a1010" strokeWidth={4}/>
 <path d="M-26 -90 L-6 -96 L-20 -50Z" fill="#fff" opacity={.55}/>
 {[-1,1].map(sx=><g key={'m'+sx}><ellipse cx={sx*30} cy={-146} rx={12} ry={6} fill="#fff8c8" stroke="#1a1010" strokeWidth={3}/><rect x={sx*30-10} y={140} width={20} height={9} rx={3} fill="#c1121f" stroke="#1a1010" strokeWidth={2}/><ellipse cx={sx*56} cy={-62} rx={9} ry={6} fill={col} stroke="#1a1010" strokeWidth={3}/></g>)}
</g>;
const tree=(x:number,y:number,r:number,k:number)=><g key={k} transform={`translate(${x} ${y})`}><circle r={r} fill="#000" opacity={.3} cx={14} cy={18} filter="url(#blur6)"/><circle r={r} fill="url(#leaf)" stroke="#1d3b1a" strokeWidth={5}/>{[0,1,2,3,4].map(i=><circle key={i} cx={Math.cos(i*1.3)*r*.45} cy={Math.sin(i*1.3)*r*.45} r={r*.38} fill="#5fa04e" opacity={.55}/>)}</g>;
const ParkplatzHQ:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=s(7),solved=t>=s(8);
  const rot=solved?eio(cl((t-s(8)-.2)/1.4))*180:0;
  const reveal=t>=s(10);
  return <AbsoluteFill style={{background:'#1b263b'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,sol,540,970)}>
    <defs>
     <linearGradient id="bodyc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9b1d26"/><stop offset=".35" stopColor="#ef4b55"/><stop offset=".6" stopColor="#e63946"/><stop offset="1" stopColor="#8e1a22"/></linearGradient>
     <linearGradient id="bodyb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1d3d6b"/><stop offset=".4" stopColor="#3f7cc4"/><stop offset="1" stopColor="#1b3560"/></linearGradient>
     <linearGradient id="bodyy" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a4801c"/><stop offset=".4" stopColor="#f3c94e"/><stop offset="1" stopColor="#9c7a18"/></linearGradient>
     <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8f0ff"/><stop offset=".5" stopColor="#7fb2d6"/><stop offset="1" stopColor="#3a5c7a"/></linearGradient>
     <radialGradient id="leaf" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#7cc263"/><stop offset="1" stopColor="#2f6b2a"/></radialGradient>
     <radialGradient id="pool" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff3c2" stopOpacity=".35"/><stop offset="1" stopColor="#fff3c2" stopOpacity="0"/></radialGradient>
     <linearGradient id="asph" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4f57"/><stop offset=".5" stopColor="#565b63"/><stop offset="1" stopColor="#40454c"/></linearGradient>
     <filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>
     <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .22 0"/></filter>
    </defs>
    <rect width={1080} height={1920} fill="#6ea85a"/>
    <rect width={1080} height={1920} filter="url(#grain)" opacity={.6}/>
    <rect x={0} y={560} width={1080} height={820} fill="url(#asph)"/>
    <rect x={0} y={560} width={1080} height={820} filter="url(#grain)"/>
    <rect x={0} y={540} width={1080} height={24} fill="#b9b4a8" stroke="#3a3630" strokeWidth={4}/><rect x={0} y={1376} width={1080} height={24} fill="#b9b4a8" stroke="#3a3630" strokeWidth={4}/>
    <rect x={0} y={1400} width={1080} height={120} fill="#d8d2c4"/>{[...Array(10)].map((_,i)=><line key={i} x1={i*120} y1={1400} x2={i*120} y2={1520} stroke="#a9a294" strokeWidth={4}/>)}
    <rect x={0} y={380} width={1080} height={160} fill="#d8d2c4"/>{[...Array(10)].map((_,i)=><line key={'t'+i} x1={i*120+60} y1={380} x2={i*120+60} y2={540} stroke="#a9a294" strokeWidth={4}/>)}
    {[[90,280,95],[330,250,80],[980,300,100],[760,240,70],[120,1640,110],[480,1700,90],[900,1660,105]].map(([x,y,r],k)=>tree(x,y,r,k))}
    {[[180,1560],[860,1560]].map(([x,y],k)=><g key={'l'+k}><ellipse cx={x} cy={y-120} rx={230} ry={150} fill="url(#pool)"/><circle cx={x} cy={y} r={16} fill="#2a2d33" stroke="#111" strokeWidth={4}/></g>)}
    <g transform="translate(170 1290) rotate(90) scale(.85)">{car(0,0,'#3f7cc4','b')}</g>
    {[[300,1020],[760,1170],[530,640]].map(([x,y],k)=><ellipse key={'o'+k} cx={x} cy={y} rx={46} ry={20} fill="#2c3035" opacity={.35}/>)}
    <g transform={`rotate(${rot} 540 ${Y0+SH/2})`}>
     <rect x={X0-30} y={Y0-30} width={6*SW+60} height={SH+60} rx={20} fill="#3c4148" opacity={.55}/>
     {[...Array(7)].map((_,i)=><rect key={i} x={X0+i*SW-6} y={Y0} width={12} height={SH} fill="#f4f1e8" opacity={.92}/>)}
     <rect x={X0-6} y={Y0+SH-12} width={6*SW+12} height={12} fill="#f4f1e8" opacity={.92}/><rect x={X0-6} y={Y0} width={6*SW+12} height={SH} filter="url(#grain)" opacity={.8}/>
     {NUMS.map((n,i)=>n&&<text key={i} x={X0+i*SW+SW/2} y={Y0+90} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={70} fill="#f4f1e8" opacity={.95}>{n}</text>)}
     <g transform={`translate(${X0+4*SW+SW/2} ${Y0+285}) scale(.8)`}>{car(0,0)}</g>
     {reveal&&<g transform={`rotate(180 ${X0+4*SW+SW/2} ${Y0+90})`}><text x={X0+4*SW+SW/2} y={Y0+110} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={76} fill={Y} stroke={N} strokeWidth={3}>87</text></g>}
    </g>
    </g>
    {t>=s(2)&&t<s(7)&&qb(t,X0+4*SW+SW/2,Y0-90,1.0)}
    {vign}
    {cards(t,S,X.cards,[2])}
    {countdown(t,S,[4,5,6])}
    {stamp(t,sol,.8,X.sol)}
    {stamp(t,e(10)+.1,2.2,X.done,420,140)}
    {flash(t,s(8))}
   </svg>
  </AbsoluteFill>;
};
export const ParkHQDE:React.FC=()=><ParkplatzHQ lang="de"/>;
export const ParkHQEN:React.FC=()=><ParkplatzHQ lang="en"/>;
export const ParkHQES:React.FC=()=><ParkplatzHQ lang="es"/>;
export const ParkHQPT:React.FC=()=><ParkplatzHQ lang="pt"/>;
export const ParkHQFR:React.FC=()=><ParkplatzHQ lang="fr"/>;
