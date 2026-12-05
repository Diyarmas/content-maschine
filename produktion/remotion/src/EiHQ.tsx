import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,eio,PB,FONT,CAST,sents,cards,countdown,stamp,qb,tag,fig,cam,flash,vign} from './kit';
import WD from './w_ei_de.json'; import WE from './w_ei_en.json'; import WS from './w_ei_es.json'; import WF from './w_ei_fr.json'; import WP from './w_ei_pt.json';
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
 fr:{W:WF,a:'TONTON PAUL',b:'LÉNA',sol:'SOLUTION',done:'LÉNA PAIE !',m1:'1 MÈTRE : ENTIER ✓',m:'m',
  cards:{0:['PARI :','UN CHOCOLAT'],2:["TOMBER D'1 MÈTRE",'SANS SE CASSER'],3:['PAS DE FILET,','PAS DE COUSSIN'],5:['COMMENT PAUL','GAGNE-T-IL ?'],11:['LÂCHÉ DE','2 MÈTRES'],14:['LE PARI : SEULEMENT','LE 1ER MÈTRE']}},
};
const FL=1450,M=300,RX=800;
const egg=(x:number,y:number,broken=false)=>broken?<g transform={`translate(${x} ${y}) scale(1.6)`}><path d="M-70 0 Q-40 -18 -10 -4 Q20 -20 60 -2 Q30 10 -70 0Z" fill="#fff" stroke={N} strokeWidth={5}/><ellipse cx={0} cy={-4} rx={34} ry={14} fill="#ffb703" stroke={N} strokeWidth={5}/><path d="M-30 -10 l10 -26 l12 18 l10 -22" fill="#fff8e7" stroke={N} strokeWidth={5}/></g>
 :<g><ellipse cx={x} cy={y} rx={26} ry={34} fill="url(#eggG)" stroke="#2a1a10" strokeWidth={5}/><ellipse cx={x-8} cy={y-12} rx={7} ry={11} fill="#fff" opacity={.8}/></g>;
const EiHQ:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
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
    <defs>
     <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1430"/><stop offset=".6" stopColor="#1f2a55"/><stop offset="1" stopColor="#3a2f5a"/></linearGradient>
     <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffd27a" stopOpacity=".9"/><stop offset="1" stopColor="#ffd27a" stopOpacity="0"/></radialGradient>
     <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a3418"/><stop offset=".5" stopColor="#8a5a2e"/><stop offset="1" stopColor="#5a3418"/></linearGradient>
     <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4a24"/><stop offset="1" stopColor="#4a2a12"/></linearGradient>
     <linearGradient id="cob" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b6478"/><stop offset="1" stopColor="#2b2838"/></linearGradient>
     <radialGradient id="eggG" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fffdf5"/><stop offset=".7" stopColor="#f3e2c4"/><stop offset="1" stopColor="#d9bf93"/></radialGradient>
     <radialGradient id="warm" cx=".5" cy=".35" r=".6"><stop offset="0" stopColor="#ffb85c" stopOpacity=".35"/><stop offset="1" stopColor="#ffb85c" stopOpacity="0"/></radialGradient>
     <filter id="b8"><feGaussianBlur stdDeviation="8"/></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#sky)"/>
    {/* Hintergrund-Buden */}
    {[[-60,760,300],[330,700,260],[820,740,320]].map(([x,y,w],k)=><g key={'bg'+k} opacity={.75}><path d={`M${x} ${y} L${x+w/2} ${y-110} L${x+w} ${y}Z`} fill="#3a2a40"/><path d={`M${x} ${y} L${x+w/2} ${y-110} L${x+w} ${y}`} fill="none" stroke="#f4f6ff" strokeWidth={14} strokeLinejoin="round"/><rect x={x+20} y={y} width={w-40} height={260} fill="#2a2036"/><rect x={x+50} y={y+60} width={w-100} height={110} fill="#ffb347" opacity={.75}/><rect x={x+50} y={y+60} width={w-100} height={110} fill="url(#warm)"/></g>)}
    <g transform="translate(540 820)" opacity={.85}>{[0,1,2,3].map(k=><path key={k} d={`M${-150+k*30} ${k*-120} L0 ${-170-k*120} L${150-k*30} ${k*-120}Z`} fill="#1f4d33" stroke="#0f2a1b" strokeWidth={5}/>)}<rect x={-18} y={0} width={36} height={60} fill="#4a2a12"/>{[...Array(14)].map((_,i)=><circle key={i} cx={Math.sin(i*2.3)*(110-i*6)} cy={-30-i*28} r={7} fill={['#ffd166','#ef476f','#7fdfff'][i%3]} opacity={.6+.4*Math.sin(t*3+i)}/>)}<path d="M0 -560 l12 26 l28 4 l-20 18 l6 28 l-26 -14 l-26 14 l6 -28 l-20 -18 l28 -4Z" fill="#ffd166"/></g>
    {[...Array(55)].map((_,i)=><circle key={'sn'+i} cx={(i*113+t*12*(i%3+1))%1080} cy={((i*71)+t*40*(1+i%3))%1500} r={2+(i%3)*2} fill="#fff" opacity={.75}/>)}
    {/* Marktstand */}
    <path d="M70 528 L540 380 L1010 528Z" fill="url(#roof)" stroke="#1d0f05" strokeWidth={8}/>
    <path d="M70 528 L540 380 L1010 528" fill="none" stroke="#f4f6ff" strokeWidth={22} strokeLinejoin="round"/>
    <rect x={90} y={520} width={900} height={70} fill="#c1121f" stroke="#1d0f05" strokeWidth={8}/>{[...Array(9)].map((_,i)=><rect key={i} x={90+i*100} y={520} width={50} height={70} fill="#fff6e8"/>)}
    {[...Array(9)].map((_,i)=><path key={'sc'+i} d={`M${90+i*100} 590 q50 30 100 0`} fill="#c1121f" stroke="#1d0f05" strokeWidth={4}/>)}
    {[...Array(12)].map((_,i)=><g key={'l'+i}><circle cx={110+i*78} cy={640+Math.sin(i)*8} r={30} fill="url(#glow)" opacity={.6+.3*Math.sin(t*3+i)}/><circle cx={110+i*78} cy={640+Math.sin(i)*8} r={11} fill={lights[i%4]} stroke="#1d0f05" strokeWidth={3}/></g>)}
    <path d="M110 632 Q300 655 500 640 T980 640" fill="none" stroke="#1d0f05" strokeWidth={3}/>
    <rect x={120} y={590} width={30} height={FL-590} fill="url(#wood)" stroke="#1d0f05" strokeWidth={6}/><rect x={930} y={590} width={30} height={FL-590} fill="url(#wood)" stroke="#1d0f05" strokeWidth={6}/>
    <rect x={150} y={590} width={780} height={FL-590} fill="url(#warm)"/>
    {/* Boden */}
    <rect y={FL} width={1080} height={1920-FL} fill="url(#cob)" stroke="#1d0f05" strokeWidth={8}/>
    {[...Array(7)].map((_,r)=>[...Array(10)].map((_,c)=><ellipse key={r+'_'+c} cx={(c+(r%2)*.5)*120} cy={FL+30+r*68} rx={52+r*2} ry={22+r*3} fill="#8a8297" opacity={.35-r*.03} stroke="#221f2c" strokeWidth={3}/>))}
    <ellipse cx={540} cy={FL+40} rx={420} ry={50} fill="#ffb85c" opacity={.18} filter="url(#b8)"/>
    <ellipse cx={240} cy={FL+6} rx={90} ry={16} fill="#000" opacity={.45}/><ellipse cx={hx} cy={FL+6} rx={110} ry={18} fill="#000" opacity={.45}/>
    {/* Maßstab */}
    <g><rect x={RX+8} y={FL-2*M-12} width={46} height={2*M+20} fill="#000" opacity={.35}/><rect x={RX} y={FL-2*M-20} width={46} height={2*M+20} fill="url(#wood)" stroke="#1d0f05" strokeWidth={6}/>{[...Array(21)].map((_,k)=><line key={'tk'+k} x1={RX} y1={FL-k*30} x2={RX+(k%5===0?30:16)} y2={FL-k*30} stroke="#ffe7b0" strokeWidth={3}/>)}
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
export const EiHQDE:React.FC=()=><EiHQ lang="de"/>;
export const EiHQEN:React.FC=()=><EiHQ lang="en"/>;
export const EiHQES:React.FC=()=><EiHQ lang="es"/>;
export const EiHQPT:React.FC=()=><EiHQ lang="pt"/>;
export const EiHQFR:React.FC=()=><EiHQ lang="fr"/>;
