import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,eio,PB,P,FONT,CAST,sents,cards,countdown,stamp,qb,tag,fig,cam,flash,vign,bubble} from './kit';
import WD from './w_pferde_de.json'; import WE from './w_pferde_en.json'; import WS from './w_pferde_es.json'; import WP from './w_pferde_pt.json';
const L={
 de:{W:WD,dad:'BAUER HUBERT',a:'LUKAS',b:'FELIX',sol:'LÖSUNG',done:'TAUSCHT PFERDE!',day:'TAG',goal:'ZIEL',rule:['LETZTES PFERD','ERBT DEN HOF'],swap:['TAUSCHT','PFERDE!'],
  cards:{0:['WER VERLIERT,','GEWINNT DEN HOF'],1:['ZWEI SÖHNE,','EIN HOF'],2:['JEDER BEKOMMT','EIN PFERD'],5:['BEIDE REITEN','SUPER LANGSAM'],6:['TAGELANG','STILLSTAND'],7:['NUR','ZWEI WORTE…'],8:['PLÖTZLICH','RASEN BEIDE!'],9:['WELCHE ZWEI','WORTE?'],15:['„TAUSCHT','PFERDE!"'],16:['JEDER REITET DAS','PFERD DES ANDEREN'],17:['ERSTER IM ZIEL =','EIGENES PFERD LETZTES']}},
 en:{W:WE,dad:'FARMER RAJESH',a:'ARJUN',b:'ROHAN',sol:'ANSWER',done:'SWAP HORSES!',day:'DAY',goal:'FINISH',rule:['LAST HORSE','INHERITS THE FARM'],swap:['SWAP','HORSES!'],
  cards:{0:['WHOEVER LOSES','WINS THE FARM'],1:['TWO SONS,','ONE FARM'],2:['EACH GETS','A HORSE'],5:['BOTH RIDE','SUPER SLOWLY'],6:['DAYS OF','STANDSTILL'],7:['JUST','TWO WORDS…'],8:['SUDDENLY','BOTH RACE!'],9:['WHICH TWO','WORDS?'],15:['"SWAP','HORSES!"'],16:['EACH RIDES THE','OTHER\'S HORSE'],17:['FIRST TO FINISH =','OWN HORSE LAST']}},
 pt:{W:WP,dad:'SEU ANTÔNIO',a:'PEDRO',b:'LUCAS',sol:'SOLUÇÃO',done:'TROQUEM!',day:'DIA',goal:'CHEGADA',rule:['ÚLTIMO CAVALO','HERDA A FAZENDA'],swap:['TROQUEM DE','CAVALO!'],
  cards:{0:['QUEM PERDE,','GANHA A FAZENDA'],1:['DOIS FILHOS,','UMA FAZENDA'],2:['CADA UM GANHA','UM CAVALO'],5:['OS DOIS VÃO','SUPER DEVAGAR'],6:['DIAS SEM','SAIR DO LUGAR'],7:['SÓ','DUAS PALAVRAS…'],8:['DE REPENTE','OS DOIS DISPARAM!'],9:['QUAIS DUAS','PALAVRAS?'],15:['"TROQUEM DE','CAVALO!"'],16:['CADA UM MONTA','O DO OUTRO'],17:['QUEM CHEGA ANTES =','SEU CAVALO É ÚLTIMO']}},
 es:{W:WS,dad:'DON RAMÓN',a:'DIEGO',b:'ANDRÉS',sol:'SOLUCIÓN',done:'¡CAMBIAD!',day:'DÍA',goal:'META',rule:['ÚLTIMO CABALLO','HEREDA LA GRANJA'],swap:['¡INTERCAMBIAD','CABALLOS!'],
  cards:{0:['QUIEN PIERDE,','GANA LA GRANJA'],1:['DOS HIJOS,','UNA GRANJA'],2:['CADA UNO','RECIBE UN CABALLO'],5:['LOS DOS VAN','SÚPER DESPACIO'],6:['DÍAS SIN','MOVERSE'],7:['SOLO','DOS PALABRAS…'],8:['¡DE REPENTE','CORREN LOS DOS!'],9:['¿QUÉ DOS','PALABRAS?'],15:['«INTERCAMBIAD','CABALLOS»'],16:['CADA UNO MONTA','EL DEL OTRO'],17:['PRIMERO EN META =','SU CABALLO ÚLTIMO']}},
};
const DAD={n:'',c:'#8a5a32',hair:'bald',hc:'#cfcfcf',skin:'#d9a37a',h:500,beard:'#e0e0e0'};
const FR={n:'',c:'#577590',hair:'short',hc:'#ddd',skin:'#e8b48a',h:490,glasses:1};
const horse=(x:number,y:number,body:string,mane:string,saddle:string,t:number,speed:number)=>{const g=Math.sin(t*speed*14)*speed;const dk='rgba(0,0,0,.13)';
 const leg=(lx:number,i:number)=>{const sw=(i%2?1:-1)*g*22;return <g key={i}><path d={`M${lx-11} 0 L${lx+sw-9} 112 L${lx+sw+11} 112 L${lx+11} 0Z`} fill={body} stroke={N} strokeWidth={7} strokeLinejoin="round"/><rect x={lx+sw-13} y={108} width={26} height={20} rx={5} fill="#2b2b2b" stroke={N} strokeWidth={6}/></g>;};
 return <g transform={`translate(${x} ${y})`}>
  <path d={`M-140 -50 C-185 -40 -200 20 ${-185+g*10} 70`} stroke={N} strokeWidth={30} fill="none" strokeLinecap="round"/>
  <path d={`M-140 -50 C-185 -40 -200 20 ${-185+g*10} 70`} stroke={mane} strokeWidth={18} fill="none" strokeLinecap="round"/>
  {[-95,85].map((lx,i)=>leg(lx+18,i+1))}
  <path d="M-150 -40 C-150 -95 -60 -100 20 -92 C90 -86 135 -80 145 -30 C150 15 110 35 40 35 L-90 35 C-140 35 -150 10 -150 -40Z" fill={body} stroke={N} strokeWidth={8} strokeLinejoin="round"/>
  <path d="M-140 0 C-120 30 100 35 135 -5 C120 30 60 35 40 35 L-90 35 C-125 35 -140 20 -140 0Z" fill={dk}/>
  {[-110,65].map((lx,i)=>leg(lx,i*2))}
  <path d="M95 -80 C115 -120 135 -160 160 -185 L205 -170 C180 -130 165 -80 148 -35Z" fill={body} stroke={N} strokeWidth={8} strokeLinejoin="round"/>
  <path d="M150 -192 C185 -210 222 -190 252 -150 C265 -132 255 -112 235 -112 C215 -112 190 -128 168 -142 C150 -152 140 -175 150 -192Z" fill={body} stroke={N} strokeWidth={8} strokeLinejoin="round"/>
  <circle cx={242} cy={-128} r={5} fill={N}/>
  <circle cx={190} cy={-172} r={11} fill="#fff" stroke={N} strokeWidth={4}/><circle cx={193} cy={-171} r={5} fill={N}/>
  <path d="M160 -192 L166 -228 L184 -198Z" fill={body} stroke={N} strokeWidth={6} strokeLinejoin="round"/>
  <path d="M158 -196 C140 -170 128 -140 112 -112 C104 -98 96 -86 88 -78" stroke={N} strokeWidth={30} fill="none" strokeLinecap="round"/>
  <path d="M158 -196 C140 -170 128 -140 112 -112 C104 -98 96 -86 88 -78" stroke={mane} strokeWidth={18} fill="none" strokeLinecap="round"/>
  <path d="M-55 -96 C-50 -110 40 -110 50 -94 L48 -76 L-52 -78Z" fill={saddle} stroke={N} strokeWidth={6} strokeLinejoin="round"/>
  <line x1={0} y1={-78} x2={0} y2={-20} stroke={N} strokeWidth={5}/><rect x={-12} y={-22} width={24} height={10} rx={4} fill="#777" stroke={N} strokeWidth={4}/>
 </g>;};
const rider=(x:number,y:number,col:string,skin:string,hair:string)=><g transform={`translate(${x} ${y})`}><path d="M-30 0 L-36 -100 L36 -100 L30 0Z" fill={col} stroke={N} strokeWidth={7}/><circle cy={-140} r={44} fill={skin} stroke={N} strokeWidth={7}/><path d="M-44 -150 Q-40 -196 0 -192 Q40 -196 44 -150 Q20 -170 -44 -150Z" fill={hair} stroke={N} strokeWidth={5}/><circle cx={14} cy={-144} r={6} fill={N}/><line x1={-20} y1={0} x2={-40} y2={60} stroke="#2b3150" strokeWidth={20} strokeLinecap="round"/></g>;
const Pferde:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=s(14);
  const slow=t>=s(5)&&t<s(8)?(t-s(5))*6:0;
  const race1=t>=s(8)?eio(cl((t-s(8))/(e(8)-s(8)+.3))):0;
  const race2=t>=s(17)?eio(cl((t-s(17))/(e(18)-s(17)))):0;
  const reset=t>=s(14);
  const hx=reset?300+380*race2:300+slow+race1*400*(t<s(9)?1:0);
  const hx2=reset?300+360*race2:300+slow*.9+race1*380*(t<s(9)?1:0);
  const swap=t>=s(15)+.3?eio(cl((t-s(15)-.3)/.9)):0;
  const LA=1120,LB=1660;
  const ra=LA+(LB-LA)*swap, rb=LB+(LA-LB)*swap;
  const sp=(t>=s(8)&&t<s(9))||(t>=s(17)&&t<e(18))?1:t>=s(5)&&t<s(8)?.15:0;
  const dayN=t>=s(5)&&t<s(8)?Math.min(30,1+Math.floor((t-s(5))*4)):0;
  const rxa=hx-15+(reset?(hx2-hx)*swap:0), rxb=hx2-15+(reset?(hx-hx2)*swap:0);
  const leg=(x:number,y:number,c:string)=><g><path d={`M${x-6} ${y-4} L${x+14} ${y+62}`} stroke={N} strokeWidth={30} strokeLinecap="round"/><path d={`M${x-6} ${y-4} L${x+14} ${y+62}`} stroke={c} strokeWidth={20} strokeLinecap="round"/><ellipse cx={x+24} cy={y+70} rx={20} ry={11} fill="#1d2340"/></g>;
  return <AbsoluteFill style={{background:'#9ad1ff'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,sol,540,1350)}>
    <rect width={1080} height={1920} fill="#a8dcff"/>
    <circle cx={880} cy={220} r={90} fill="#ffe27a" stroke={N} strokeWidth={6}/>
    <path d="M0 760 Q270 640 540 740 Q810 640 1080 760 L1080 900 L0 900Z" fill="#7fbf6a" stroke={N} strokeWidth={6}/>
    <g transform="translate(160 640)"><rect x={-90} y={-60} width={180} height={150} fill="#c0392b" stroke={N} strokeWidth={7}/><path d="M-110 -60 L0 -150 L110 -60Z" fill="#8a2a20" stroke={N} strokeWidth={7}/><rect x={-30} y={20} width={60} height={70} fill="#fff" stroke={N} strokeWidth={5}/></g>
    <rect y={880} width={1080} height={1040} fill="#9fd07a"/>
    <rect y={1345} width={1080} height={18} fill="#fff" opacity={.7}/><rect y={1885} width={1080} height={18} fill="#fff" opacity={.7}/>
    <rect x={930} y={950} width={26} height={910} fill="#fff" stroke={N} strokeWidth={5}/>
    {[...Array(10)].map((_,i)=><rect key={i} x={930} y={950+i*91} width={26} height={45} fill={N}/>)}
    {tag(943,920,X.goal,Y,N,40)}
    {t<s(5)&&fig(720,1100,'dad_'+lang,{...CAST.hans},X.dad,1.15,{look:-6})}
    {t>=s(7)&&t<s(8)+.4&&fig(620,1090,'fr_'+lang,{...CAST.peter},'',1.0,{look:-6})}
    {t>=s(7)&&t<s(8)&&bubble(620,470,['…'],PB(t,s(7),.3),90)}
    {t>=s(3)&&t<e(4)+.05&&bubble(600,420,X.rule,PB(t,s(3),.3),66,-120)}
    <defs><clipPath id="cra"><rect x={0} y={0} width={1080} height={ra-2}/></clipPath><clipPath id="crb"><rect x={0} y={0} width={1080} height={rb-2}/></clipPath></defs>
    <g clipPath="url(#cra)">{fig(rxa,ra+135,'ra_'+lang,{...CAST.tom},'',0.74,{look:6})}</g>
    <g clipPath="url(#crb)">{fig(rxb,rb+135,'rb_'+lang,{...CAST.lars},'',0.74,{look:6})}</g>
    {horse(hx,LA+80,'#9c6b3f','#3e2614','#3d7ea6',t,sp)}{horse(hx2,LB+80,'#f3efe6','#6b6b6b','#e63946',t,sp)}
    {leg(rxa,ra,'#2b3150')}{leg(rxb,rb,'#2b3150')}
    {tag(hx-10+(reset?(hx2-hx)*swap:0),ra-285,X.a,'#3d7ea6','#fff',34)}{tag(hx2-10+(reset?(hx-hx2)*swap:0),rb-285,X.b,'#e63946','#fff',34)}
    {dayN>0&&tag(800,1120,X.day+' '+dayN,'#fff',N,48)}
    </g>
    {t>=s(9)&&t<s(14)&&qb(t,540,800,1.2)}
    {t>=s(15)&&t<s(16)&&bubble(540,800,X.swap,PB(t,s(15),.3),80)}
    {vign}
    {cards(t,S,X.cards,[9])}
    {countdown(t,S,[11,12,13])}
    {stamp(t,sol,1.0,X.sol)}
    {stamp(t,e(18)+.2,2.4,X.done,820,96)}
    {flash(t,s(15))}
   </svg>
  </AbsoluteFill>;
};
export const PferdeDE:React.FC=()=><Pferde lang="de"/>;
export const PferdeEN:React.FC=()=><Pferde lang="en"/>;
export const PferdeES:React.FC=()=><Pferde lang="es"/>;
export const PferdePT:React.FC=()=><Pferde lang="pt"/>;
