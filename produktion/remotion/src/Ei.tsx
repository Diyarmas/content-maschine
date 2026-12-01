import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,eio,PB,FONT,CAST,sents,cards,countdown,stamp,qb,tag,fig,cam,flash,vign} from './kit';
import WD from './w_ei_de.json'; import WE from './w_ei_en.json'; import WS from './w_ei_es.json'; import WP from './w_ei_pt.json';
// Wette: Ei 1 Meter fallen lassen, ohne dass es kaputtgeht -> aus 2 m fallen lassen, der erste Meter übersteht es.
const L:any={
 de:{W:WD,a:'ONKEL HANS',b:'MIA',sol:'LÖSUNG',done:'MIA ZAHLT!',m1:'1 METER: GANZ ✓',m:'m',
  cards:{0:['WETTE UM','EINEN GLÜHWEIN'],2:['1 METER FALLEN –','OHNE ZU ZERBRECHEN'],3:['KEIN NETZ,','KEIN KISSEN'],5:['WIE GEWINNT','HANS?'],11:['VON 2 METERN','FALLEN LASSEN'],14:['GEWETTET: NUR','DER ERSTE METER']}},
 en:{W:WE,a:'UNCLE HARRY',b:'AVA',sol:'ANSWER',done:'AVA PAYS!',m1:'1 METRE: FINE ✓',m:'m',
  cards:{0:['BET: A CUP OF','MULLED WINE'],2:['DROP IT 1 METRE –','WITHOUT BREAKING'],3:['NO NET,','NO CUSHION'],5:['HOW DOES','HARRY WIN?'],11:['DROP IT FROM','2 METRES'],14:['THE BET: ONLY','THE FIRST METRE']}},
 es:{W:WS,a:'TÍO PACO',b:'SOFÍA',sol:'SOLUCIÓN',done:'¡SOFÍA PAGA!',m1:'1 METRO: ENTERO ✓',m:'m',
  cards:{0:['APUESTA:','UN CHOCOLATE'],2:['CAER 1 METRO','SIN ROMPERSE'],3:['SIN RED,','SIN COJÍN'],5:['¿CÓMO GANA','PACO?'],11:['SOLTARLO DESDE','2 METROS'],14:['LA APUESTA: SOLO','EL PRIMER METRO']}},
 pt:{W:WP,a:'TIO ZECA',b:'BIA',sol:'SOLUÇÃO',done:'BIA PAGA!',m1:'1 METRO: INTEIRO ✓',m:'m',
  cards:{0:['APOSTA:','UM QUENTÃO'],2:['CAIR 1 METRO','SEM QUEBRAR'],3:['SEM REDE,','SEM ALMOFADA'],5:['COMO O ZECA','GANHA?'],11:['SOLTAR DE','2 METROS'],14:['A APOSTA: SÓ','O PRIMEIRO METRO']}},
};
const FL=1450,M=300,RX=800;
const egg=(x:number,y:number,broken=false)=>broken?<g transform={`translate(${x} ${y}) scale(1.6)`}><path d="M-70 0 Q-40 -18 -10 -4 Q20 -20 60 -2 Q30 10 -70 0Z" fill="#fff" stroke={N} strokeWidth={5}/><ellipse cx={0} cy={-4} rx={34} ry={14} fill="#ffb703" stroke={N} strokeWidth={5}/><path d="M-30 -10 l10 -26 l12 18 l10 -22" fill="#fff8e7" stroke={N} strokeWidth={5}/></g>
 :<ellipse cx={x} cy={y} rx={26} ry={34} fill="#fff8e7" stroke={N} strokeWidth={6}/>;
const Ei:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=s(10),solved=t>=s(11);
  const hx=470,handY=1180;
  // Ei-Position
  let ey=handY,ex=hx+70,broken=false;
  if(solved){const up=eio(cl((t-s(11))/1.0));ey=handY+(FL-2*M-handY)*up;ex=hx+70+(RX-60-hx-70)*up;
    const ft=t-(s(12)-.1);if(ft>0){const d=Math.min(.5*2600*ft*ft,2*M);ey=FL-2*M+d;if(d>=2*M)broken=true;}}
  const pass1=solved&&ey>=FL-M;
  const lights=['#ffd166','#ef476f','#06d6a0','#118ab2'];
  return <AbsoluteFill style={{background:'#0b132b'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,sol,540,1100)}>
    <rect width={1080} height={1920} fill="#1c2541"/>
    {[...Array(40)].map((_,i)=><circle key={i} cx={(i*113+t*12*(i%3+1))%1080} cy={((i*71)+t*40*(1+i%3))%1500} r={3+(i%3)*2} fill="#fff" opacity={.6}/>)}
    {/* Marktstand */}
    <rect x={90} y={520} width={900} height={70} fill="#c1121f" stroke={N} strokeWidth={8}/>{[...Array(9)].map((_,i)=><rect key={i} x={90+i*100} y={520} width={50} height={70} fill="#fff"/>)}
    <path d="M90 520 L540 400 L990 520Z" fill="#8d5524" stroke={N} strokeWidth={8}/>
    {[...Array(12)].map((_,i)=><circle key={i} cx={110+i*78} cy={610+Math.sin(i)*8} r={12} fill={lights[i%4]} stroke={N} strokeWidth={3}/>)}
    <rect x={120} y={590} width={30} height={FL-590} fill="#6b4226" stroke={N} strokeWidth={6}/><rect x={930} y={590} width={30} height={FL-590} fill="#6b4226" stroke={N} strokeWidth={6}/>
    {/* Boden */}
    <rect y={FL} width={1080} height={1920-FL} fill="#8d99ae" stroke={N} strokeWidth={8}/>
    {[...Array(9)].map((_,i)=><line key={i} x1={i*130} y1={FL} x2={i*130-40} y2={1920} stroke="#6c757d" strokeWidth={5}/>)}
    {/* Maßstab */}
    <g><rect x={RX} y={FL-2*M-20} width={46} height={2*M+20} fill="#ffd166" stroke={N} strokeWidth={6}/>
     {[0,1,2].map(k=><g key={k}><line x1={RX} y1={FL-k*M} x2={RX+70} y2={FL-k*M} stroke={N} strokeWidth={7}/><text x={RX+82} y={FL-k*M+16} fontFamily={FONT} fontWeight={700} fontSize={44} fill="#fff">{k} {X.m}</text></g>)}
     {pass1&&<g>{tag(540,1600,X.m1,G,'#fff',46)}<line x1={RX-60} y1={FL-M} x2={RX-20} y2={FL-M} stroke={G} strokeWidth={10}/></g>}</g>
    {fig(240,FL,'ei_b'+lang,{...CAST.mia},X.b,.85,{look:8})}
    {fig(hx,FL,'ei_a'+lang,{...CAST.hans},X.a,1.0,{look:8,arm:solved&&t<s(12)+.2?'up':'down'})}
    {egg(ex,ey,broken)}
    </g>
    {t>=s(5)&&t<s(10)&&qb(t,ex,ey-110,.9)}
    {vign}
    {cards(t,S,X.cards,[5])}
    {countdown(t,S,[7,8,9])}
    {stamp(t,sol,.8,X.sol)}
    {stamp(t,e(15)+.1,2.2,X.done,600,100)}
    {flash(t,s(11))}
   </svg>
  </AbsoluteFill>;
};
export const EiDE:React.FC=()=><Ei lang="de"/>;
export const EiEN:React.FC=()=><Ei lang="en"/>;
export const EiES:React.FC=()=><Ei lang="es"/>;
export const EiPT:React.FC=()=><Ei lang="pt"/>;
