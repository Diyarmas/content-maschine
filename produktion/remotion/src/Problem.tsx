import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,cam,flash,vign} from './kit';
import WD from './w_pr_de.json'; import WE from './w_pr_en.json'; import WS from './w_pr_es.json'; import WP from './w_pr_pt.json'; import WF from './w_pr_fr.json';
// „Jedes Problem hat eine Lösung“ – eigene Winter-Version: Junge am Ast, Schlange, Löwe, Krokodile.
// Lösung: Er lässt los. Löwe = Steinstatue (Sockel, leere Augen), −8 °C (Thermometer am Stamm): Fluss zugefroren, Krokodile stecken im Eis, Schlange in Kältestarre.
// 20 Sätze: 0 Problem/Lösung · 1 Wie raus · 2 Schlange · 3 Löwe · 4 Krokodile · 5 Schau hin · 6 Lösung im Bild · 7 Kommentare · 8-10 Countdown · 11 Die Lösung: · 12 Lässt los · 13 Stein · 14 eiskalt · 15 Krokodile Eis · 16 Schlange Kältestarre · 17 kleiner · 18 Hattest du · 19 tippe doppelt
const L:any={
 de:{W:WD,dz:['SCHLANGE','LÖWE','KROKODILE'],ok:['AUS STEIN','−8 °C','IM EIS FEST','KÄLTESTARRE'],ans:'ER LÄSST LOS!',sol:'LÖSUNG',heart:'TIPPE DOPPELT!',
  cards:{0:['JEDES PROBLEM','HAT EINE LÖSUNG'],1:['WIE KOMMT ER','LEBEND RAUS?'],5:['SCHAU GENAU HIN!'],6:['DIE LÖSUNG','STECKT IM BILD'],7:['SCHREIB SIE IN','DIE KOMMENTARE!'],13:['DER LÖWE','IST AUS STEIN'],14:['EISKALT:','FLUSS ZUGEFROREN'],15:['KROKODILE','STECKEN IM EIS'],16:['SCHLANGE IN','KÄLTESTARRE'],17:['DAS PROBLEM WAR','KLEINER ALS GEDACHT'],18:["HATTEST DU'S?"]}},
 en:{W:WE,dz:['SNAKE','LION','CROCODILES'],ok:['STONE','−8 °C','STUCK IN ICE','TOO COLD'],ans:'HE LETS GO!',sol:'ANSWER',heart:'DOUBLE TAP!',
  cards:{0:['EVERY PROBLEM','HAS A SOLUTION'],1:['HOW DOES HE','GET OUT ALIVE?'],5:['LOOK CLOSELY!'],6:['THE ANSWER IS','IN THE PICTURE'],7:['COMMENT','YOUR ANSWER!'],13:['THE LION IS','MADE OF STONE'],14:['FREEZING:','RIVER IS FROZEN'],15:['CROCODILES','STUCK IN ICE'],16:['SNAKE TOO STIFF','TO MOVE'],17:['SMALLER PROBLEM','THAN IT LOOKED'],18:['DID YOU GET IT?']}},
 es:{W:WS,dz:['SERPIENTE','LEÓN','COCODRILOS'],ok:['PIEDRA','−8 °C','EN EL HIELO','ENTUMECIDA'],ans:'¡SE SUELTA!',sol:'SOLUCIÓN',heart:'¡TOCA DOS VECES!',
  cards:{0:['TODO PROBLEMA','TIENE SOLUCIÓN'],1:['¿CÓMO SALE','VIVO DE AQUÍ?'],5:['¡MIRA BIEN!'],6:['LA SOLUCIÓN ESTÁ','EN LA IMAGEN'],7:['¡ESCRÍBELA EN LOS','COMENTARIOS!'],13:['EL LEÓN','ES DE PIEDRA'],14:['FRÍO HELADOR:','RÍO CONGELADO'],15:['COCODRILOS','ATRAPADOS'],16:['SERPIENTE','ENTUMECIDA'],17:['EL PROBLEMA ERA','MÁS PEQUEÑO'],18:['¿LO ACERTASTE?']}},
 pt:{W:WP,dz:['COBRA','LEÃO','CROCODILOS'],ok:['PEDRA','−8 °C','NO GELO','ENTORPECIDA'],ans:'ELE LARGA!',sol:'SOLUÇÃO',heart:'TOCA DUAS VEZES!',
  cards:{0:['TODO O PROBLEMA','TEM SOLUÇÃO'],1:['COMO É QUE ELE','SAI DAQUI VIVO?'],5:['OLHA BEM!'],6:['A SOLUÇÃO ESTÁ','NA IMAGEM'],7:['ESCREVE-A NOS','COMENTÁRIOS!'],13:['O LEÃO','É DE PEDRA'],14:['FRIO DE RACHAR:','RIO CONGELADO'],15:['CROCODILOS','PRESOS NO GELO'],16:['COBRA','ENTORPECIDA'],17:['O PROBLEMA ERA','MAIS PEQUENO'],18:['ACERTASTE?']}},
 fr:{W:WF,dz:['SERPENT','LION','CROCODILES'],ok:['PIERRE','−8 °C','DANS LA GLACE','ENGOURDI'],ans:'IL LÂCHE !',sol:'SOLUTION',heart:'TAPE DEUX FOIS !',
  cards:{0:['CHAQUE PROBLÈME','A UNE SOLUTION'],1:["COMMENT S'EN",'SORT-IL VIVANT ?'],5:['REGARDE BIEN !'],6:['LA SOLUTION EST',"DANS L'IMAGE"],7:['ÉCRIS-LA','EN COMMENTAIRE !'],13:['LE LION','EST EN PIERRE'],14:['IL GÈLE :','RIVIÈRE GELÉE'],15:['CROCODILES','COINCÉS'],16:['SERPENT','ENGOURDI'],17:['LE PROBLÈME ÉTAIT','PLUS PETIT'],18:["TU L'AS EU ?"]}},
};
const BR=(x:number)=>600-(x-200)/820*60; // Ast-Oberkante
const BROWN='#6b4a2e', SNOW='#ffffff', ICE='#d6ecf7', STONE='#a3a9b0', STONED='#7d848c';
const icicle=(x:number,l:number,k:number)=><path key={'i'+k} d={`M${x-9} ${BR(x)+18} L${x+9} ${BR(x)+18} L${x} ${BR(x)+18+l}Z`} fill="#eaf6ff" stroke="#8fb8d4" strokeWidth={3}/>;
const croc=(x:number,y:number,dir:number,k=1.25)=><g transform={`translate(${x} ${y}) scale(${dir*k} ${k})`}>
  <ellipse cx={-10} cy={36} rx={130} ry={30} fill="#f4fbff" stroke="#8fb8d4" strokeWidth={6}/>
  <g transform="rotate(-28)">
   <ellipse cx={-40} cy={0} rx={62} ry={46} fill="#5d7a4a" stroke={N} strokeWidth={7}/>
   <path d="M-40 10 Q40 20 160 40 Q178 46 168 60 Q60 54 -50 42Z" fill="#5d7a4a" stroke={N} strokeWidth={7} strokeLinejoin="round"/>
   <path d="M-25 -2 Q90 -34 172 -48 L162 42 Q60 24 -30 14Z" fill="#b8323c" stroke={N} strokeWidth={5}/>
   {[0,1,2,3,4].map(i=><path key={'lt'+i} d={`M${10+i*30} ${22+i*4} l10 -16 l10 18Z`} fill="#fff" stroke={N} strokeWidth={3}/>)}
   <path d="M-52 -28 Q40 -72 172 -72 Q194 -68 184 -48 Q100 -34 -22 -2Z" fill="#6f8f58" stroke={N} strokeWidth={7} strokeLinejoin="round"/>
   {[0,1,2,3,4].map(i=><path key={'ut'+i} d={`M${20+i*30} ${-20-i*5} l10 18 l10 -20Z`} fill="#fff" stroke={N} strokeWidth={3}/>)}
   <circle cx={168} cy={-74} r={9} fill="#6f8f58" stroke={N} strokeWidth={4}/><circle cx={150} cy={-78} r={8} fill="#6f8f58" stroke={N} strokeWidth={4}/>
   <circle cx={-14} cy={-58} r={24} fill="#6f8f58" stroke={N} strokeWidth={6}/><circle cx={-10} cy={-62} r={12} fill="#e9d36a" stroke={N} strokeWidth={4}/><rect x={-12} y={-72} width={5} height={20} rx={2} fill={N}/>
   {[[40,-52],[90,-60],[-60,-20],[120,40],[-30,20]].map(([a,b],i)=><circle key={'f'+i} cx={a} cy={b} r={5} fill="#fff" opacity={.95}/>)}
  </g>
 </g>;
const lion=(p:number)=><g>
  {/* Sockel */}
  <rect x={95} y={1250} width={340} height={150} rx={10} fill={STONED} stroke={N} strokeWidth={8}/>
  <rect x={80} y={1235} width={370} height={34} rx={8} fill={STONE} stroke={N} strokeWidth={7}/>
  <rect x={185} y={1300} width={160} height={58} rx={8} fill="#c9a548" stroke={N} strokeWidth={5}/>
  <line x1={205} y1={1322} x2={325} y2={1322} stroke={N} strokeWidth={4} opacity={.6}/><line x1={215} y1={1338} x2={315} y2={1338} stroke={N} strokeWidth={4} opacity={.6}/>
  <path d="M120 1275 l30 40 l-10 30 M400 1260 l-20 50" stroke={N} strokeWidth={3} opacity={.45} fill="none"/>
  {/* Körper sitzend */}
  <path d="M150 1235 Q140 1120 230 1080 L330 1080 Q400 1120 395 1235Z" fill={STONE} stroke={N} strokeWidth={8}/>
  <rect x={175} y={1150} width={40} height={88} rx={18} fill={STONE} stroke={N} strokeWidth={7}/><rect x={330} y={1150} width={40} height={88} rx={18} fill={STONE} stroke={N} strokeWidth={7}/>
  {/* Mähne */}
  <path d={[...Array(14)].map((_,i)=>{const a=i/14*Math.PI*2,r=i%2?118:96;return `${i?'L':'M'}${272+Math.cos(a)*r} ${985+Math.sin(a)*r}`;}).join(' ')+'Z'} fill={STONED} stroke={N} strokeWidth={8} strokeLinejoin="round"/>
  <circle cx={272} cy={990} r={70} fill={STONE} stroke={N} strokeWidth={7}/>
  {/* leere Steinaugen */}
  <ellipse cx={248} cy={968} rx={13} ry={9} fill="#c3c8cd" stroke={N} strokeWidth={4}/><ellipse cx={296} cy={968} rx={13} ry={9} fill="#c3c8cd" stroke={N} strokeWidth={4}/>
  <ellipse cx={272} cy={1006} rx={44} ry={28} fill="#c3c8cd" stroke={N} strokeWidth={5}/><path d="M256 990 L288 990 L272 1008Z" fill="#5e656c" stroke={N} strokeWidth={4} strokeLinejoin="round"/><circle cx={252} cy={1010} r={3} fill={N}/><circle cx={292} cy={1010} r={3} fill={N}/><path d="M262 940 l-20 -40 l-20 34Z M282 940 l20 -40 l20 34Z" fill={STONE} stroke={N} strokeWidth={0}/>
  <path d="M246 1030 Q272 1066 298 1030 Q272 1040 246 1030Z" fill="#6a7178" stroke={N} strokeWidth={5}/>
  {/* Risse + Moos */}
  <path d="M310 1110 l-12 40 l14 30 M200 1010 l20 30" stroke={N} strokeWidth={3} opacity={.5} fill="none"/>
  <circle cx={370} cy={1225} r={10} fill="#7a9a5a" opacity={.8}/><circle cx={160} cy={1228} r={8} fill="#7a9a5a" opacity={.8}/>
  {/* Schneekappe */}
  <path d="M190 905 Q272 860 354 905 Q330 920 272 915 Q215 920 190 905Z" fill={SNOW} stroke="#b9cfdf" strokeWidth={4}/>
  <path d="M235 1082 Q285 1060 330 1082 Q300 1092 235 1082Z" fill={SNOW} stroke="#b9cfdf" strokeWidth={4}/>
  
 </g>;
const snake=(t:number,stiff:boolean)=>{const pts=[[310,0],[350,-1],[390,1],[430,-1],[470,0]];
 const by=(x:number)=>BR(x)+14;
 return <g>
  <path d={`M300 ${by(300)} C330 ${by(300)-55} 370 ${by(300)+55} 400 ${by(400)} C430 ${by(400)-55} 470 ${by(400)+55} 500 ${by(500)+20}`} stroke={N} strokeWidth={54} fill="none" strokeLinecap="round"/>
  <path d={`M300 ${by(300)} C330 ${by(300)-55} 370 ${by(300)+55} 400 ${by(400)} C430 ${by(400)-55} 470 ${by(400)+55} 500 ${by(500)+20}`} stroke="#5f8a3a" strokeWidth={40} fill="none" strokeLinecap="round"/>
  <path d={`M300 ${by(300)} C330 ${by(300)-55} 370 ${by(300)+55} 400 ${by(400)} C430 ${by(400)-55} 470 ${by(400)+55} 500 ${by(500)+20}`} stroke="#3f6a22" strokeWidth={8} strokeDasharray="10 18" fill="none"/>
  {/* Kopf */}
  <g transform={`translate(${545} ${by(500)+38}) rotate(14) scale(1.5)`}>
   <path d="M-36 -22 Q20 -34 44 -4 Q22 24 -36 20Z" fill="#5f8a3a" stroke={N} strokeWidth={7} strokeLinejoin="round"/>
   <circle cx={10} cy={-10} r={8} fill="#f3d23c" stroke={N} strokeWidth={3}/><rect x={8} y={-17} width={4} height={14} rx={2} fill={N}/>
   <path d="M44 -2 l20 -6 M44 -2 l20 6" stroke="#c0392b" strokeWidth={4}/>
  </g>
  {/* Raureif */}
  {[[318,-8],[352,18],[388,-10],[420,14],[455,-12],[490,22],[520,30]].map(([x,d],i)=><circle key={'r'+i} cx={x} cy={by(x)+d} r={5} fill="#fff" opacity={.95}/>)}
  {stiff&&<g opacity={cl((t%1.6)/0.3)*(1-cl(((t%1.6)-1.2)/0.4))}>{tagLite(560,760,'z z z')}</g>}
 </g>;};
const tagLite=(x:number,y:number,s:string)=><text x={x} y={y} fontFamily={FONT} fontWeight={700} fontSize={44} fill="#8fb8d4" stroke={N} strokeWidth={2}>{s}</text>;
const boy=(gx:number,gy:number,mode:'hang'|'fall'|'stand'|'cheer',sway:number,k=1.25)=>{const sx=0,sy=0;
 const hands=mode==='hang'?[[sx-58,sy-200],[sx+52,sy-204]]:mode==='fall'?[[sx-80,sy-110],[sx+80,sy-110]]:mode==='cheer'?[[sx-115,sy-110],[sx+115,sy-110]]:[[sx-70,sy+150],[sx+70,sy+150]];
 const scared=mode==='hang'||mode==='fall';
 return <g transform={`translate(${gx} ${gy}) scale(${k}) rotate(${sway} 0 ${mode==='hang'?-200:0})`}>
  {/* Beine */}
  <path d={`M${sx-26} ${sy+190} L${sx-36} ${sy+350}`} stroke="#2d3a5a" strokeWidth={36} strokeLinecap="round"/>
  <path d={`M${sx+26} ${sy+190} L${sx+40} ${sy+346}`} stroke="#2d3a5a" strokeWidth={36} strokeLinecap="round"/>
  <ellipse cx={sx-40} cy={sy+358} rx={30} ry={14} fill="#5b3a22" stroke={N} strokeWidth={5}/><ellipse cx={sx+46} cy={sy+354} rx={30} ry={14} fill="#5b3a22" stroke={N} strokeWidth={5}/>
  {/* Arme */}
  {hands.map(([hx,hy],i)=><g key={'a'+i}><path d={`M${sx+(i?32:-32)} ${sy+12} L${hx} ${hy}`} stroke={N} strokeWidth={34} strokeLinecap="round"/><path d={`M${sx+(i?32:-32)} ${sy+12} L${hx} ${hy}`} stroke="#3a6fd8" strokeWidth={24} strokeLinecap="round"/><circle cx={hx} cy={hy} r={16} fill="#f1c7a3" stroke={N} strokeWidth={5}/></g>)}
  {/* Jacke */}
  <rect x={sx-62} y={sy-6} width={124} height={205} rx={34} fill="#3a6fd8" stroke={N} strokeWidth={7}/>
  <line x1={sx} y1={sy+20} x2={sx} y2={sy+195} stroke={N} strokeWidth={4} opacity={.5}/>
  <path d={`M${sx-50} ${sy+4} Q${sx} ${sy+30} ${sx+50} ${sy+4} L${sx+40} ${sy-14} Q${sx} ${sy+6} ${sx-40} ${sy-14}Z`} fill={R} stroke={N} strokeWidth={5}/>
  <rect x={sx+18} y={sy+8} width={22} height={60} rx={8} fill={R} stroke={N} strokeWidth={4}/>
  {/* Kopf */}
  <circle cx={sx} cy={sy-62} r={52} fill="#f1c7a3" stroke={N} strokeWidth={7}/>
  {scared?<><circle cx={sx-18} cy={sy-66} r={11} fill="#fff" stroke={N} strokeWidth={4}/><circle cx={sx+18} cy={sy-66} r={11} fill="#fff" stroke={N} strokeWidth={4}/><circle cx={sx-18} cy={sy-64} r={4} fill={N}/><circle cx={sx+18} cy={sy-64} r={4} fill={N}/><ellipse cx={sx} cy={sy-34} rx={9} ry={12} fill="#7a2a1a" stroke={N} strokeWidth={3}/></>
   :<><path d={`M${sx-26} ${sy-66} q8 -9 16 0 M${sx+10} ${sy-66} q8 -9 16 0`} stroke={N} strokeWidth={5} fill="none" strokeLinecap="round"/><path d={`M${sx-20} ${sy-42} Q${sx} ${sy-20} ${sx+20} ${sy-42}`} stroke={N} strokeWidth={6} fill="#fff" strokeLinejoin="round"/></>}
  <circle cx={sx-34} cy={sy-48} r={8} fill="#f08080" opacity={.6}/><circle cx={sx+34} cy={sy-48} r={8} fill="#f08080" opacity={.6}/>
  {/* Mütze */}
  <path d={`M${sx-54} ${sy-78} Q${sx-50} ${sy-140} ${sx} ${sy-142} Q${sx+50} ${sy-140} ${sx+54} ${sy-78}Z`} fill={R} stroke={N} strokeWidth={6}/>
  <rect x={sx-58} y={sy-92} width={116} height={24} rx={12} fill={SNOW} stroke={N} strokeWidth={5}/>
  <circle cx={sx} cy={sy-148} r={16} fill={SNOW} stroke={N} strokeWidth={5}/>
  {/* Atemwolke (statisch) */}
  <g opacity={.85}><circle cx={sx+78} cy={sy-40} r={12} fill="#fff"/><circle cx={sx+96} cy={sy-50} r={15} fill="#fff"/><circle cx={sx+116} cy={sy-44} r={11} fill="#fff"/></g>
 </g>;};
const Problem:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;const dur=(X.W as any).duration;
  // Junge: hängt bis s(12), fällt 0,55 s, steht, jubelt ab s(17)
  const fa=s(12)+.15, fallU=cl((t-fa)/.55);
  const sy=816+297*(fallU*fallU);
  const mode=t<fa?'hang':fallU<1?'fall':t>=s(17)?'cheer':'stand';
  const sway=t<fa?Math.sin(t*1.4)*1.6:0;
  const land=t>=fa+.55?Math.max(0,1-(t-fa-.55)/.25):0;
  const sh=land>0?Math.sin(land*Math.PI)*10:0;
  const dzOn=(k:number)=>t>=s(2+k)&&t<s(8)-.05;
  const okA=[s(13),s(14),s(15),s(16)];
  return <AbsoluteFill style={{background:'#e6eef4'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9cfe2"/><stop offset="1" stopColor="#eef4f8"/></linearGradient>
     <linearGradient id="pice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e3f2fb"/><stop offset="1" stopColor="#bfdcee"/></linearGradient>
    </defs>
    <g transform={`translate(0 ${sh}) ${cam(t,dur,s(11),540,1150)}`}>
     <rect width={1080} height={1920} fill="url(#psky)"/>
     {/* ferne Hügel */}
     <path d="M0 1260 Q180 1130 380 1220 Q560 1110 760 1210 Q920 1140 1080 1200 L1080 1420 L0 1420Z" fill="#f3f7fa" stroke="#b9cfdf" strokeWidth={6}/>
     {/* Schneeflocken statisch */}
     {[...Array(26)].map((_,i)=><circle key={'s'+i} cx={(i*197+60)%1080} cy={140+((i*331)%980)} r={i%3?5:8} fill="#fff" opacity={.9}/>)}
     {/* Baumstamm */}
     <path d="M30 1430 Q70 1200 95 900 Q110 600 130 220 L215 220 Q230 600 245 900 Q262 1200 300 1430Z" fill={BROWN} stroke={N} strokeWidth={8}/>
     <path d="M150 300 Q100 220 60 150 M190 260 Q240 180 300 130 M120 420 Q60 380 20 330" stroke={BROWN} strokeWidth={22} strokeLinecap="round" fill="none"/>
     <path d="M140 230 Q170 205 205 230" stroke={SNOW} strokeWidth={14} strokeLinecap="round" fill="none"/>
     <path d="M140 700 q20 30 0 60 M200 1100 q-20 40 5 80" stroke={N} strokeWidth={4} opacity={.4} fill="none"/>
     {/* Thermometer am Stamm */}
     <g transform="translate(112 1000)">
      <rect x={-30} y={-110} width={60} height={210} rx={14} fill="#fff" stroke={N} strokeWidth={6}/>
      <rect x={-7} y={-92} width={14} height={150} rx={7} fill="#e8edf1" stroke={N} strokeWidth={3}/>
      <rect x={-7} y={18} width={14} height={40} rx={7} fill="#3a6fd8"/>
      <circle cx={0} cy={70} r={16} fill="#3a6fd8" stroke={N} strokeWidth={4}/>
      {[-80,-55,-30,-5,20,45].map((y,i)=><line key={'tk'+i} x1={10} y1={y} x2={22} y2={y} stroke={N} strokeWidth={3}/>)}
      <rect x={-34} y={110} width={68} height={40} rx={8} fill={C} stroke={N} strokeWidth={4}/>
      <text y={140} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill="#3a6fd8">−8°</text>
     </g>
     {/* Ast */}
     <path d={`M180 ${BR(180)+20} Q600 ${BR(600)+6} 1040 ${BR(1040)+18}`} stroke={N} strokeWidth={60} fill="none" strokeLinecap="round"/>
     <path d={`M180 ${BR(180)+20} Q600 ${BR(600)+6} 1040 ${BR(1040)+18}`} stroke={BROWN} strokeWidth={46} fill="none" strokeLinecap="round"/>
     <path d={`M190 ${BR(190)-4} Q600 ${BR(600)-18} 1030 ${BR(1030)-6}`} stroke={SNOW} strokeWidth={16} fill="none" strokeLinecap="round"/>
     <path d="M900 530 l60 -70 M960 520 l50 -20" stroke={BROWN} strokeWidth={14} strokeLinecap="round"/>
     {[[260,52],[575,40],[610,62],[860,48],[905,70],[960,44],[1010,58]].map(([x,l],i)=>icicle(x,l,i))}
     {/* Eisfluss */}
     <path d="M0 1410 Q540 1380 1080 1405 L1080 1920 L0 1920Z" fill="url(#pice)" stroke="#8fb8d4" strokeWidth={6}/>
     <path d="M80 1520 l120 40 l60 -30 l140 70 M640 1740 l120 -30 l90 50 l170 -20 M200 1800 l150 -40 l80 60 M900 1480 l90 60" stroke="#8fb8d4" strokeWidth={4} fill="none" opacity={.9}/>
     <ellipse cx={120} cy={1680} rx={120} ry={22} fill="#fff" opacity={.8}/><ellipse cx={940} cy={1830} rx={150} ry={26} fill="#fff" opacity={.8}/>
     {/* linkes Ufer mit Schnee unter dem Sockel */}
     <path d="M0 1380 Q260 1360 520 1400 Q420 1460 0 1470Z" fill="#f7fbfd" stroke="#b9cfdf" strokeWidth={5}/>
     <g transform="translate(330 1400) scale(1.15) translate(-265 -1400)">{lion(0)}</g>{t>=okA[0]&&<rect x={70} y={770} width={520} height={650} rx={30} fill="none" stroke="#2f9e44" strokeWidth={10} opacity={PB(t,okA[0],.3)} strokeDasharray="26 14"/>}
     {croc(440,1770,1,1.1)}{croc(945,1790,-1,1.1)}
     {snake(t,t>=okA[3])}
     {boy(705,sy,mode as any,sway)}
     {/* Gefahr-Labels */}
     {dzOn(0)&&tag(440,700,X.dz[0],R,'#fff',50)}
     {dzOn(1)&&tag(330,1480,X.dz[1],R,'#fff',50)}
     {dzOn(2)&&tag(700,1860,X.dz[2],R,'#fff',50)}
     {/* Lösungs-Labels */}
     {t>=okA[0]&&<g transform={`translate(330 1480) scale(${PB(t,okA[0],.3)})`}>{tag(0,0,X.ok[0],'#2f9e44','#fff',50)}</g>}
     {t>=okA[1]&&<g><circle cx={112} cy={1015} r={150} fill="none" stroke="#2f9e44" strokeWidth={10} strokeDasharray="24 12" opacity={PB(t,okA[1],.3)}/><g transform={`translate(140 820) scale(${PB(t,okA[1],.3)})`}>{tag(0,0,X.ok[1],'#2f9e44','#fff',50)}</g></g>}
     {t>=okA[2]&&<g transform={`translate(700 1860) scale(${PB(t,okA[2],.3)})`}>{tag(0,0,X.ok[2],'#2f9e44','#fff',50)}</g>}
     {t>=okA[3]&&<g transform={`translate(440 700) scale(${PB(t,okA[3],.3)})`}>{tag(0,0,X.ok[3],'#2f9e44','#fff',50)}</g>}
    </g>
    {vign}
    {t<s(8)-.05&&cards(t,S,X.cards,[1,5])}
    {t>=s(13)&&cards(t,S,X.cards,[])}
    {countdown(t,S,[8,9,10])}
    {stamp(t,s(11),Math.max(.9,s(12)-s(11)),X.sol)}
    {t>=s(12)&&t<s(13)&&(()=>{const p=PB(t,s(12),.35);const w=X.ans.length*100*.6+120;return <g transform={`translate(540 300) rotate(-5) scale(${p})`}><rect x={-w/2} y={-100} width={w} height={200} rx={28} fill="#2f9e44" stroke={N} strokeWidth={12}/><text y={38} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={100} fill="#fff">{X.ans}</text></g>;})()}
    {flash(t,fa+.55)}
    {t>=s(19)&&(()=>{const p=PB(t,s(19),.35);return <g transform={`translate(540 330) scale(${p})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/>{tag(0,150,X.heart,C,N,52)}</g>;})()}
   </svg>
  </AbsoluteFill>;
};
export const PR:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=><Problem lang={lang}/>;
