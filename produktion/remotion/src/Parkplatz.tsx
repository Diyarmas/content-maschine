import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,qb,tag,cam,flash,vign} from './kit';
import WD from './w_park_de.json'; import WE from './w_park_en.json'; import WS from './w_park_es.json'; import WP from './w_park_pt.json';
// Parkplatz-Klassiker: 16 06 68 88 [Auto] 98 -> umgedreht 86 [87] 88 89 90 91.
const L:any={
 de:{W:WD,sol:'LÖSUNG',done:'87!',cards:{0:['KINDER LÖSEN DAS','IN 5 SEKUNDEN'],2:['AUF WELCHER NUMMER','STEHT DAS AUTO?'],8:['DREH DAS BILD','EINFACH UM!'],10:['DAS AUTO STEHT','AUF DER 87']}},
 en:{W:WE,sol:'ANSWER',done:'87!',cards:{0:['KIDS SOLVE THIS','IN 5 SECONDS'],2:['WHAT NUMBER IS','THE CAR PARKED ON?'],8:['JUST TURN THE','PICTURE AROUND!'],10:['THE CAR IS','PARKED ON 87']}},
 es:{W:WS,sol:'SOLUCIÓN',done:'¡87!',cards:{0:['LOS NIÑOS LO','RESUELVEN EN 5 S'],2:['¿EN QUÉ NÚMERO','ESTÁ EL COCHE?'],8:['¡DALE LA VUELTA','A LA IMAGEN!'],10:['EL COCHE ESTÁ','EN EL 87']}},
 pt:{W:WP,sol:'SOLUÇÃO',done:'87!',cards:{0:['CRIANÇAS RESOLVEM','EM 5 SEGUNDOS'],2:['EM QUE NÚMERO','ESTÁ O CARRO?'],8:['É SÓ VIRAR','A IMAGEM!'],10:['O CARRO ESTÁ','NA VAGA 87']}},
};
const NUMS=['16','06','68','88','','98'];const SW=130,X0=540-3*SW,Y0=760,SH=420;
const car=(x:number,y:number)=><g transform={`translate(${x} ${y})`}><rect x={-48} y={-150} width={96} height={300} rx={34} fill="#e63946" stroke={N} strokeWidth={7}/><rect x={-36} y={-96} width={72} height={70} rx={14} fill="#bde0fe" stroke={N} strokeWidth={5}/><rect x={-36} y={40} width={72} height={52} rx={12} fill="#bde0fe" stroke={N} strokeWidth={5}/>{[-1,1].map(s=>[-90,90].map(v=><rect key={s+'_'+v} x={s*48-(s>0?0:14)} y={v-26} width={14} height={52} rx={5} fill="#222"/>))}</g>;
const Parkplatz:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=s(7),solved=t>=s(8);
  const rot=solved?eio(cl((t-s(8)-.2)/1.4))*180:0;
  const reveal=t>=s(10);
  return <AbsoluteFill style={{background:'#1b263b'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,sol,540,970)}>
    <rect width={1080} height={1920} fill="#2b2d42"/>
    {[...Array(18)].map((_,i)=><circle key={i} cx={(i*197)%1080} cy={(i*331)%1920} r={4} fill="#3d405b"/>)}
    <g transform={`rotate(${rot} 540 ${Y0+SH/2})`}>
     <rect x={X0-30} y={Y0-30} width={6*SW+60} height={SH+60} rx={20} fill="#495057" stroke={N} strokeWidth={8}/>
     {[...Array(7)].map((_,i)=><rect key={i} x={X0+i*SW-5} y={Y0} width={10} height={SH} fill="#fff"/>)}
     <rect x={X0} y={Y0+SH-10} width={6*SW} height={10} fill="#fff"/>
     {NUMS.map((n,i)=>n&&<text key={i} x={X0+i*SW+SW/2} y={Y0+90} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={70} fill="#fff">{n}</text>)}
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
export const ParkDE:React.FC=()=><Parkplatz lang="de"/>;
export const ParkEN:React.FC=()=><Parkplatz lang="en"/>;
export const ParkES:React.FC=()=><Parkplatz lang="es"/>;
export const ParkPT:React.FC=()=><Parkplatz lang="pt"/>;
