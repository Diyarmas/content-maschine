import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,P,PB,FONT,CAST,sents,cards,countdown,stamp,qb,tag,fig,cam,flash,vign} from './kit';
import WD from './w_chili_de.json'; import WE from './w_chili_en.json'; import WS from './w_chili_es.json'; import WF from './w_chili_fr.json'; import WP from './w_chili_pt.json';
// Scharfer Eiswürfel: Chili in Eis gefroren. Mia trinkt in 10 s (Eis fest), Ali 30 min (Eis schmilzt -> scharf).
// 0 Hook,1 Kellner Streich,2 versteckt Soße,3 gleiche Limo/Eis,4 Mia 10s,5 Ali 30min,6 Mia gut,7 Ali rot,8 Flasche normal,9 Frage,10 CTA,11-13 Countdown,14 Lösung:,15 Das Eis,16 eingefroren,17 Mia ungeschmolzen,18 Ali geschmolzen,19 Zeit,20 Outro
const L:any={
 de:{W:WD,sol:'LÖSUNG',done:'DAS EIS!',cards:{0:['NUR EINER','WIRD ROT'],1:['STREICH','VOM KELLNER'],2:['CHILISOSSE','ABER WO?'],3:['GLEICHE LIMO','GLEICHES EIS'],4:['10','SEKUNDEN'],5:['30','MINUTEN'],7:['HUST!','KNALLROT'],8:['LIMO','GANZ NORMAL'],9:['WARUM NUR','ALI?'],16:['CHILI IM','EISWÜRFEL'],17:['EIS NOCH','GEFROREN'],18:['EIS','GESCHMOLZEN'],19:['NUR DIE ZEIT','WAR ANDERS']}},
 en:{W:WE,sol:'ANSWER',done:'THE ICE!',cards:{0:['ONLY ONE','TURNS RED'],1:["THE WAITER'S",'PRANK'],2:['CHILI SAUCE','BUT WHERE?'],3:['SAME LEMONADE','SAME ICE'],4:['10','SECONDS'],5:['30','MINUTES'],7:['COUGH!','BRIGHT RED'],8:['LEMONADE','TOTALLY NORMAL'],9:['WHY ONLY','ALI?'],16:['CHILI IN','THE ICE'],17:['ICE STILL','FROZEN'],18:['ICE','MELTED'],19:['ONLY THE TIME','WAS DIFFERENT']}},
 es:{W:WS,sol:'SOLUCIÓN',done:'¡EL HIELO!',cards:{0:['SOLO UNO','SE PONE ROJO'],1:['LA BROMA','DEL CAMARERO'],2:['SALSA PICANTE','¿PERO DÓNDE?'],3:['MISMA LIMONADA','MISMO HIELO'],4:['10','SEGUNDOS'],5:['30','MINUTOS'],7:['¡COF, COF!','ROJO TOMATE'],8:['LIMONADA','NORMAL'],9:['¿POR QUÉ','SOLO ALI?'],16:['PICANTE','EN EL HIELO'],17:['HIELO AÚN','CONGELADO'],18:['HIELO','DERRETIDO'],19:['SOLO CAMBIÓ','EL TIEMPO']}},
 pt:{W:WP,sol:'SOLUÇÃO',done:'O GELO!',cards:{0:['SÓ UM','FICA VERMELHO'],1:['A PARTIDA','DO EMPREGADO'],2:['MOLHO PICANTE','MAS ONDE?'],3:['MESMA LIMONADA','MESMO GELO'],4:['10','SEGUNDOS'],5:['30','MINUTOS'],7:['COF, COF!','VERMELHO'],8:['LIMONADA','NORMAL'],9:['PORQUE SÓ','O ALI?'],16:['PICANTE','NO GELO'],17:['GELO AINDA','CONGELADO'],18:['GELO','DERRETIDO'],19:['SÓ O TEMPO','MUDOU']}},
 fr:{W:WF,nm:['INÈS','THÉO'],sol:'SOLUTION',done:'LES GLAÇONS !',cards:{0:['UN SEUL','DEVIENT ROUGE'],1:['LA BLAGUE','DU SERVEUR'],2:['SAUCE PIQUANTE','MAIS OÙ ?'],3:['MÊME LIMONADE','MÊMES GLAÇONS'],4:['10','SECONDES'],5:['30','MINUTES'],7:['KOF, KOF !','ROUGE TOMATE'],8:['LIMONADE','NORMALE'],9:['POURQUOI','SEULEMENT THÉO ?'],16:['PIQUANT','DANS LA GLACE'],17:['GLAÇONS ENCORE','GELÉS'],18:['GLAÇONS','FONDUS'],19:['SEUL LE TEMPS','A CHANGÉ']}},
};
const MIA={...CAST.mia},ALI={...CAST.ali},KEM={...CAST.mehmet,c:'#fff',pants:'#1d2540'};
const FY=1820,SC=.72,MX=225,AX=855,GM=400,GA=680,TY=1560;
const head=(x:number,H:number)=>[x,FY+(-H+58)*SC];
const cube=(x:number,y:number,s:number,core:number,k:string)=>s<=0.02?null:<g key={k} transform={`translate(${x} ${y}) rotate(${(x*7)%20-10}) scale(${s})`}>
  <rect x={-24} y={-24} width={48} height={48} rx={9} fill="#e8f6ff" stroke={N} strokeWidth={5} opacity={.95}/>
  <path d="M-14 -14 L-2 -14" stroke="#fff" strokeWidth={5} strokeLinecap="round"/>
  {core>0&&<rect x={-10*core} y={-10*core} width={20*core} height={20*core} rx={4} fill={R}/>}</g>;
const glass=(x:number,lvl:number,ice:number,core:number,tint:number,k:string,op=1)=>{const top=TY-210,h=190;const ly=TY-12-h*lvl;
  const pts=[[-70,top],[70,top],[56,TY],[-56,TY]];const wAt=(y:number)=>70-14*((y-top)/(TY-top));
  const cy=lvl>.15?ly+18:TY-34;
  return <g key={k} opacity={op} transform={`translate(${x} 0)`}>
   {lvl>0&&<path d={`M${-wAt(ly)+6} ${ly} L${wAt(ly)-6} ${ly} L50 ${TY-8} L-50 ${TY-8}Z`} fill={`rgb(${Math.round(255-10*tint)},${Math.round(214-150*tint)},${Math.round(90-40*tint)})`} opacity={.95}/>}
   {tint>0&&lvl>0&&[0,1,2].map(i=><path key={i} d={`M${-30+i*28} ${ly+30} q14 30 -6 60 q-14 30 8 50`} stroke={R} strokeWidth={8} fill="none" opacity={.8*tint} strokeLinecap="round"/>)}
   {[-26,8,30].map((dx,i)=>cube(dx,cy+(i===1?-10:6)+(lvl>.15?0:-i*0),ice*(i===2?.85:1),core,k+'c'+i))}
   <path d={`M${pts.map(p=>p.join(' ')).join(' L')}Z`} fill="#ffffff" fillOpacity={.18} stroke={N} strokeWidth={7}/>
   <path d={`M-52 ${top+20} L-44 ${TY-20}`} stroke="#fff" strokeWidth={8} opacity={.6} strokeLinecap="round"/>
   {lvl>0&&<g><path d={`M20 ${top-60} L34 ${ly+20}`} stroke={R} strokeWidth={10} strokeLinecap="round"/><path d={`M20 ${top-60} L4 ${top-74}`} stroke={R} strokeWidth={10} strokeLinecap="round"/></g>}
  </g>;};
const ChiliHQ:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=s(14),solved=t>=s(15);
  const hook=t<s(1);
  const show=hook||t>=s(3);
  const fillP=hook?1:P(t,s(3)+.5,.6);
  const miaL=hook?1:t<s(4)?fillP:1-cl((t-s(4)-.3)/Math.max(.8,e(4)-s(4)-.3));
  const aliT0=s(5),aliT1=e(7);const aliU=cl((t-aliT0)/(aliT1-aliT0));
  const aliL=hook?.5:t<s(5)?fillP:1-.6*aliU;
  const aliIce=hook?.15:t<s(5)?1:Math.max(0,1-aliU*1.1);
  const core=solved?PB(t,s(16),.4):0;
  const tint=t>=s(18)?P(t,s(18),.6):0;
  const aliRed=hook?.8+.2*Math.sin(t*12):(t>=s(7)&&!solved?P(t,s(7),.4):(solved?.5:0));
  const kemShifty=t>=s(1)&&t<s(3);
  const sauceUp=t>=s(2)&&t<e(2)+.2;
  const clockSpin=t>=s(5)&&t<e(5)+.3?(t-s(5))*9:t>=e(5)+.3?(e(5)+.3-s(5))*9:0;
  const [mhx,mhy]=head(MX,MIA.h),[ahx,ahy]=head(AX,ALI.h);
  const fly=t>=s(3)&&t<s(3)+1.1?cl((t-s(3)-.1)/.8):-1;
  const bigCube=t>=s(15)&&t<s(17)?Math.min(PB(t,s(15),.4),1-P(t,s(17)-.3,.3)):0;
  const bkx=250,bky=1010,bottleX=840;
  return <AbsoluteFill style={{background:'#2b2440'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,sol,540,1300)}>
    {/* Café */}
    <defs>
     <pattern id="tile" width="90" height="46" patternUnits="userSpaceOnUse"><rect width="90" height="46" fill="#dff1f6"/><rect x="2" y="2" width="86" height="20" rx="3" fill="#eef9fc" stroke="#b6d8e2" strokeWidth="2"/><rect x="-43" y="25" width="86" height="19" rx="3" fill="#eef9fc" stroke="#b6d8e2" strokeWidth="2"/><rect x="47" y="25" width="86" height="19" rx="3" fill="#eef9fc" stroke="#b6d8e2" strokeWidth="2"/></pattern>
     <radialGradient id="pl" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffe6a8" stopOpacity=".7"/><stop offset="1" stopColor="#ffe6a8" stopOpacity="0"/></radialGradient>
     <linearGradient id="cw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5e3920"/><stop offset=".5" stopColor="#8f5a33"/><stop offset="1" stopColor="#5e3920"/></linearGradient>
     <linearGradient id="marble" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset=".6" stopColor="#e6e2da"/><stop offset="1" stopColor="#c9c3b8"/></linearGradient>
     <pattern id="chk" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#e9dcc4"/><rect width="60" height="60" fill="#b89f7c"/><rect x="60" y="60" width="60" height="60" fill="#b89f7c"/></pattern>
     <filter id="b9"><feGaussianBlur stdDeviation="9"/></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#tile)"/>
    <rect width={1080} height={1100} fill="#000" opacity={.05}/>
    <rect y={1360} width={1080} height={560} fill="url(#chk)" opacity={.9}/><rect y={1360} width={1080} height={560} fill="#000" opacity={.25}/>
    <g transform="translate(80 360)"><rect width={300} height={200} rx={10} fill="#2f3b36" stroke="#5e3920" strokeWidth={14}/>{[0,1,2].map(k=><path key={k} d={`M30 ${50+k*50} q60 -20 120 0 t120 0`} stroke="#e8efe9" strokeWidth={4} fill="none" opacity={.6}/>)}<circle cx={250} cy={45} r={16} fill="#e63946" opacity={.85}/></g>
    <g>{[...Array(7)].map((_,i)=><g key={'bt'+i} transform={`translate(${560+i*58} ${830})`}><rect x={-14} y={-90} width={28} height={90} rx={8} fill={['#2a9d8f','#e9c46a','#e76f51','#7b2d26','#3d7ea6','#6a994e','#e9c46a'][i]} stroke="#1d1d1d" strokeWidth={4}/><rect x={-6} y={-112} width={12} height={24} fill="#1d1d1d"/><rect x={-8} y={-80} width={6} height={60} rx={3} fill="#fff" opacity={.35}/></g>)}<rect x={520} y={830} width={440} height={18} fill="url(#cw)" stroke="#2a1a10" strokeWidth={4}/></g>
    {[270,810].map((x,k)=><g key={'pl'+k}><line x1={x} y1={120} x2={x} y2={250} stroke="#1d1d1d" strokeWidth={5}/><circle cx={x} cy={300} r={170} fill="url(#pl)"/><path d={`M${x-55} 290 L${x+55} 290 L${x+30} 245 L${x-30} 245Z`} fill="#2a9d8f" stroke="#1d1d1d" strokeWidth={5}/><ellipse cx={x} cy={292} rx={22} ry={9} fill="#fff6d0"/></g>)}
    <rect y={0} width={1080} height={120} fill="#e4572e"/>{[...Array(9)].map((_,i)=><path key={'a'+i} d={`M${i*130} 120 q65 60 130 0`} fill={i%2?'#fff':'#e4572e'} stroke={N} strokeWidth={5}/>)}
    {/* Uhr */}
    <g transform="translate(900 600)"><circle r={78} fill="#fff" stroke={N} strokeWidth={8}/>{[...Array(12)].map((_,i)=><circle key={i} cx={Math.sin(i*Math.PI/6)*60} cy={-Math.cos(i*Math.PI/6)*60} r={5} fill={N}/>)}
     <line x1={0} y1={0} x2={Math.sin(clockSpin)*52} y2={-Math.cos(clockSpin)*52} stroke={R} strokeWidth={7} strokeLinecap="round"/>
     <line x1={0} y1={0} x2={Math.sin(clockSpin/12+1)*34} y2={-Math.cos(clockSpin/12+1)*34} stroke={N} strokeWidth={9} strokeLinecap="round"/><circle r={8} fill={N}/></g>
    {/* Kellner hinter Tresen */}
    {fig(540,1250,'chili_kem_'+lang,KEM,'KEMAL',.88,{arm:sauceUp?'up':'down',grin:kemShifty,shifty:kemShifty})}
    {sauceUp&&(()=>{const hx=540+97*.88,hy=1250+(-KEM.h+120-80)*.88;const hide=P(t,e(2)-.5,.5);return <g transform={`translate(${hx} ${hy-40}) scale(${PB(t,s(2),.35)*(1-hide)})`}>
      <rect x={-26} y={-70} width={52} height={100} rx={14} fill={R} stroke={N} strokeWidth={6}/><rect x={-12} y={-100} width={24} height={34} fill="#2a9d8f" stroke={N} strokeWidth={5}/>
      <path d="M-14 -30 q14 -26 28 0 q-14 34 -28 0Z" fill="#ffc93c" stroke={N} strokeWidth={3}/></g>;})()}
    {t>=e(2)-.3&&t<s(3)+.3&&qb(t,540,1250+(-KEM.h)*.88-70,.8)}
    <rect x={0} y={1060} width={1080} height={300} fill="url(#cw)" stroke="#2a1a10" strokeWidth={8}/><rect x={-10} y={1040} width={1100} height={40} rx={10} fill="url(#marble)" stroke="#2a1a10" strokeWidth={7}/><rect x={0} y={1080} width={1080} height={22} fill="#000" opacity={.25}/>
    {[...Array(6)].map((_,i)=><rect key={i} x={30+i*180} y={1110} width={140} height={210} rx={12} fill="none" stroke="#4a2c18" strokeWidth={6}/>)}<rect y={1360} width={1080} height={40} fill="#000" opacity={.25} filter="url(#b9)"/>
    {/* Eiseimer */}
    <g opacity={t>=s(3)-.3||hook?1:.9}><path d={`M${bkx-80} ${bky-60} L${bkx+80} ${bky-60} L${bkx+64} ${bky+30} L${bkx-64} ${bky+30}Z`} fill="#c9d3dc" stroke={N} strokeWidth={7}/>
     {[-50,-15,20,52].map((dx,i)=>cube(bkx+dx,bky-72+(i%2)*8,.8,solved?core:0,'bk'+i))}
     {t>=s(3)&&t<s(4)&&<circle cx={bkx} cy={bky-30} r={110} fill="none" stroke={Y} strokeWidth={8} opacity={1-P(t,e(3),.4)}/>}</g>
    {/* Limoflasche */}
    <g><rect x={bottleX-38} y={880} width={76} height={160} rx={22} fill="#ffd65a" stroke={N} strokeWidth={7}/><rect x={bottleX-16} y={830} width={32} height={56} fill="#ffd65a" stroke={N} strokeWidth={6}/><rect x={bottleX-20} y={815} width={40} height={20} rx={5} fill={G} stroke={N} strokeWidth={5}/>
     <rect x={bottleX-38} y={930} width={76} height={50} fill="#fff" stroke={N} strokeWidth={5}/><text x={bottleX} y={965} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={N}>LIMO</text>
     {t>=s(8)&&t<s(9)+.2&&<g><circle cx={bottleX} cy={930} r={130} fill="none" stroke={G} strokeWidth={9}/><g transform={`translate(${bottleX+95} 820) scale(${PB(t,s(8)+.3,.3)})`}><circle r={40} fill={G} stroke={N} strokeWidth={6}/><path d="M-18 0 L-4 14 L20 -14" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round"/></g></g>}</g>
    <g transform="translate(540 1900) scale(1.22) translate(-540 -1900)">
    {/* Gäste */}
    {fig(MX,FY,'chili_mia_'+lang,MIA,(L as any)[lang].nm?.[0]||'MIA',SC,{grin:t>=s(6)&&!(t>=s(9)&&t<s(15))})}
    {fig(AX,FY,'chili_ali_'+lang,ALI,(L as any)[lang].nm?.[1]||'ALI',SC,{sad:t>=s(7)&&!hook})}
    {aliRed>0&&<g><circle cx={ahx} cy={ahy} r={46} fill="#ff2a1a" opacity={.7*aliRed}/>
      {[0,1].map(i=><path key={'st'+i} d={`M${ahx-25+i*50} ${ahy-60-((t*80+i*40)%60)} q-12 -16 0 -30 q12 -14 0 -28`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={aliRed*.9}/>)}
      {[0,1,2].map(i=><path key={i} d={`M${ahx-60-i*18} ${ahy+10+i*16} q-20 -10 -34 4`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={aliRed*(.5+.5*Math.sin(t*14+i))}/>)}
      {[0,1].map(i=><path key={'s'+i} d={`M${ahx+44+i*20} ${ahy-40+((t*60+i*30)%50)} q-8 14 0 18 q8 -4 0 -18Z`} fill="#7fb7e6" stroke={N} strokeWidth={3} opacity={aliRed}/>)}</g>}
    {t>=s(6)&&t<s(7)&&<g transform={`translate(${mhx} ${mhy-110}) scale(${PB(t,s(6),.3)})`}><circle r={40} fill={G} stroke={N} strokeWidth={6}/><path d="M-18 0 L-4 14 L20 -14" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round"/></g>}
    {/* Tisch + Gläser */}
    <ellipse cx={560} cy={TY+300} rx={170} ry={24} fill="#000" opacity={.35}/><rect x={525} y={TY+40} width={30} height={260} fill="#3a3a3a" stroke="#111" strokeWidth={6}/><ellipse cx={540} cy={TY+24} rx={300} ry={40} fill="#a39d92"/><ellipse cx={540} cy={TY+10} rx={300} ry={40} fill="url(#marble)" stroke="#2a1a10" strokeWidth={8}/>
    {show&&glass(GM,miaL*(t>=s(3)||hook?1:0),1,core,0,'gm',hook?1:P(t,s(3),.3))}
    {show&&glass(GA,aliL,aliIce,core,tint,'ga',hook?1:P(t,s(3),.3))}
    {fly>=0&&fly<1&&[GM,GA].map((gx,j)=>[0,1,2].map(i=>{const u=fly;const x=bkx+(gx-30+i*28-bkx)*u,y=bky-80+(TY-120-bky+80)*u-Math.sin(u*Math.PI)*260;return cube(x,y,.8,0,'f'+j+i);}))}
    {t>=s(4)&&t<s(5)&&<g transform={`translate(${GM} ${TY-300}) scale(${PB(t,s(4),.3)})`}>{tag(0,0,'10 s','#fff',N,44)}</g>}
    {t>=s(5)&&t<s(6)&&<g transform={`translate(${GA} ${TY-300}) scale(${PB(t,s(5),.3)})`}>{tag(0,0,'30 MIN','#fff',N,44)}</g>}
    {solved&&t>=s(17)&&t<s(18)+.1&&<circle cx={GM} cy={TY-100} r={150} fill="none" stroke={G} strokeWidth={10}/>}
    {solved&&t>=s(18)&&<circle cx={GA} cy={TY-100} r={150} fill="none" stroke={R} strokeWidth={10}/>}
    {t>=s(9)&&t<s(15)&&[[mhx,mhy],[ahx,ahy]].map(([x,y],i)=><g key={'q'+i}>{qb(t,x,y-130,.8)}</g>)}
    </g>
    </g>
    {bigCube>0&&<g><rect width={1080} height={1920} fill="#0b0a1a" opacity={.5*bigCube}/>
      <g transform={`translate(540 860) scale(${bigCube*4.2})`}>{cube(0,0,1,core,'big')}</g>
      {core>0&&[...Array(6)].map((_,i)=><circle key={i} cx={540+Math.cos(i+t*2)*170} cy={860+Math.sin(i+t*2)*170} r={10} fill="#bfe8ff" opacity={.7*bigCube}/>)}</g>}
    {vign}
    {cards(t,S,X.cards,[9])}
    {countdown(t,S,[11,12,13])}
    {stamp(t,sol,.9,X.sol)}
    {stamp(t,s(15),Math.min(1.4,s(16)-s(15)),X.done)}
    {stamp(t,e(19)+.1,2.2,X.done,660,100)}
    {flash(t,s(15))}
   </svg>
  </AbsoluteFill>;
};
export const ChiliHQDE:React.FC=()=><ChiliHQ lang="de"/>;
export const ChiliHQEN:React.FC=()=><ChiliHQ lang="en"/>;
export const ChiliHQES:React.FC=()=><ChiliHQ lang="es"/>;
export const ChiliHQPT:React.FC=()=><ChiliHQ lang="pt"/>;
export const ChiliHQFR:React.FC=()=><ChiliHQ lang="fr"/>;
