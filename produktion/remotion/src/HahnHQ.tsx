import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,P,PB,FONT,CAST,sents,cards,countdown,stamp,qb,tag,fig,cam,flash,vign,bubble} from './kit';
import WD from './w_hahn_de.json'; import WE from './w_hahn_en.json'; import WS from './w_hahn_es.json'; import WF from './w_hahn_fr.json'; import WP from './w_hahn_pt.json';
// Der Zauberhahn: Schüssel mit Ruß, Unschuldige fassen an (schwarze Hände), nur der Dieb nicht (saubere Hände).
// Satz-Indizes (alle Sprachen gleich): 0 Hook,1 Kekse leer,2 Schüssel,3 Zauberhahn,4 Ruß,5 allein rein,6 kräht nie,7 schwarze Hände,8 saubere Hände,9 Frage,10 CTA,11-13 Countdown,14 Lösung:,15 Name,16 kein Hahn,17 Unschuldige Ruß,18 Dieb Angst,19 sauber,20 Abschluss
const L:any={
 de:{W:WD,names:['IGOR','ZEYNEP','LARS'],opa:'OPA HANS',sol:'LÖSUNG',done:'LARS WAR ES!',say:{3:['DARUNTER SITZT','MEIN ZAUBERHAHN!']},
  cards:{0:['EIN HAHN','ÜBERFÜHRT DEN DIEB'],1:['KEKSDOSE','LEER!'],4:['HEIMLICH:','RUSS'],6:['KEIN','KIKERIKI'],7:['SCHWARZE','HÄNDE'],8:['SAUBERE','HÄNDE'],9:['WER WAR','ES?'],16:['NIE EIN','HAHN!'],19:['NUR ER HAT','NICHT ANGEFASST']}},
 en:{W:WE,names:['IGOR','ZEYNEP','LEO'],opa:'GRANDPA BILL',sol:'ANSWER',done:'IT WAS LEO!',say:{3:['MY MAGIC ROOSTER','IS UNDER THERE!']},
  cards:{0:['A ROOSTER','CATCHES THE THIEF'],1:['COOKIE JAR','EMPTY!'],4:['SECRETLY:','SOOT'],6:['NO','COCK-A-DOODLE'],7:['BLACK','HANDS'],8:['CLEAN','HANDS'],9:['WHO','DID IT?'],16:['NO ROOSTER','AT ALL!'],19:['ONLY HE','NEVER TOUCHED']}},
 es:{W:WS,names:['IGOR','ZEYNEP','MATEO'],opa:'ABUELO',sol:'SOLUCIÓN',done:'¡FUE MATEO!',say:{3:['¡AQUÍ DEBAJO ESTÁ','MI GALLO MÁGICO!']},
  cards:{0:['UN GALLO','ATRAPA AL LADRÓN'],1:['¡GALLETAS','VACÍAS!'],4:['A ESCONDIDAS:','HOLLÍN'],6:['NI UN','QUIQUIRIQUÍ'],7:['MANOS','NEGRAS'],8:['MANOS','LIMPIAS'],9:['¿QUIÉN','FUE?'],16:['¡NUNCA HUBO','GALLO!'],19:['SOLO ÉL','NO LO TOCÓ']}},
 pt:{W:WP,names:['IGOR','ZEYNEP','TIAGO'],opa:'AVÔ',sol:'SOLUÇÃO',done:'FOI O TIAGO!',say:{3:['AQUI DEBAIXO ESTÁ','O MEU GALO MÁGICO!']},
  cards:{0:['UM GALO','APANHA O LADRÃO'],1:['BOLACHAS','DESAPARECIDAS!'],4:['ÀS ESCONDIDAS:','FULIGEM'],6:['NEM UM','CÓCÓRÓCÓ'],7:['MÃOS','PRETAS'],8:['MÃOS','LIMPAS'],9:['QUEM','FOI?'],16:['NUNCA HOUVE','GALO!'],19:['SÓ ELE','NÃO TOCOU']}},
 fr:{W:WF,names:['THÉO','CHLOÉ','LUCAS'],opa:'PAPI',sol:'SOLUTION',done:"C'EST LUCAS !",say:{3:['LÀ-DESSOUS, IL Y A','MON COQ MAGIQUE !']},
  cards:{0:['UN COQ','DÉMASQUE LE VOLEUR'],1:['BISCUITS','DISPARUS !'],4:['EN CACHETTE :','DE LA SUIE'],6:['PAS UN SEUL','COCORICO'],7:['MAINS','NOIRES'],8:['MAINS','PROPRES'],9:['QUI','EST-CE ?'],16:["IL N'Y A JAMAIS",'EU DE COQ !'],19:['LUI SEUL',"N'A PAS TOUCHÉ"]}},
};
const B=[{...CAST.igor},{...CAST.zeynep},{...CAST.lars}];
const XS=[220,540,860],FY=1700,SC=.72;
const rooster=(x:number,y:number,s=1,op=1)=><g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
  <path d="M40 10 Q110 -40 90 40 Q70 30 50 40Z" fill="#2a9d8f" stroke={N} strokeWidth={6}/>
  <ellipse cx={0} cy={20} rx={70} ry={55} fill="#fff" stroke={N} strokeWidth={7}/>
  <circle cx={-50} cy={-30} r={34} fill="#fff" stroke={N} strokeWidth={7}/>
  <path d="M-70 -62 q8 -26 18 -4 q8 -26 18 -2 q10 -22 16 6" fill={R} stroke={N} strokeWidth={5}/>
  <path d="M-84 -32 L-112 -22 L-84 -14Z" fill={Y} stroke={N} strokeWidth={5}/>
  <path d="M-72 -10 q-6 18 6 22" fill={R} stroke={N} strokeWidth={4}/>
  <circle cx={-56} cy={-36} r={6} fill={N}/>
  <path d="M-10 74 v26 M20 74 v26" stroke={Y} strokeWidth={8} strokeLinecap="round"/></g>;
const HahnHQ:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=s(14),solved=t>=s(15);
  const soot=cl((t-s(4))/1.2);              // Schüssel wird schwarz
  const dark=t>=s(5)&&t<s(7)?Math.min(P(t,s(5),.5),1-P(t,s(7)-.4,.4)):0;
  const turn=t>=s(5)&&t<s(6)?Math.min(2,Math.floor((t-s(5))/((s(6)-s(5))/3))):-1;
  const handsUp=t>=s(7);
  const lift=solved?P(t,s(16),.6):0;
  const talk=Object.entries(X.say).find(([k])=>t>=s(+k)-.1&&t<e(+k)+.4);
  const bx=540,by=1010;
  // Hand-Position (rechte Hand, Arm hoch) einer skalierten Figur
  const hand=(i:number)=>{const H=B[i].h,top=-H+120;return [XS[i]+97*SC,FY+(top-80)*SC];};
  return <AbsoluteFill style={{background:'#2b2440'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,sol,540,1000)}>
    {/* Wohnzimmer */}
    <defs>
     <linearGradient id="wp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9c39a"/><stop offset="1" stopColor="#c4a97c"/></linearGradient>
     <pattern id="wpp" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="url(#wp)"/><path d="M45 18 q10 14 0 28 q-10 -14 0 -28Z M0 63 q10 14 0 28 M90 63 q-10 14 0 28" fill="#b8996a" opacity=".55"/></pattern>
     <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9b6a42"/><stop offset="1" stopColor="#5a3820"/></linearGradient>
     <linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6a3f22"/><stop offset=".5" stopColor="#9a6236"/><stop offset="1" stopColor="#6a3f22"/></linearGradient>
     <radialGradient id="fire" cx=".5" cy=".9" r=".9"><stop offset="0" stopColor="#ffd36b" stopOpacity=".95"/><stop offset=".45" stopColor="#ff7a2b" stopOpacity=".55"/><stop offset="1" stopColor="#ff7a2b" stopOpacity="0"/></radialGradient>
     <radialGradient id="lampw" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffe2a0" stopOpacity=".55"/><stop offset="1" stopColor="#ffe2a0" stopOpacity="0"/></radialGradient>
     <radialGradient id="rug" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#b23a48"/><stop offset=".7" stopColor="#8c2a37"/><stop offset="1" stopColor="#5e1a24"/></radialGradient>
     <filter id="b10"><feGaussianBlur stdDeviation="10"/></filter>
    </defs>
    <rect width={1080} height={1240} fill="url(#wpp)"/>
    <rect y={900} width={1080} height={340} fill="#7b4f2e"/>{[...Array(8)].map((_,i)=><rect key={'w'+i} x={20+i*135} y={930} width={110} height={280} rx={6} fill="none" stroke="#5a371f" strokeWidth={6}/>)}<rect y={890} width={1080} height={20} fill="#5a371f"/>
    <g transform="translate(400 300)"><rect x={-110} y={-130} width={220} height={260} rx={8} fill="#1d2a4d" stroke="#3b2414" strokeWidth={16}/><circle cx={50} cy={-60} r={22} fill="#fff3c4"/>{[...Array(8)].map((_,i)=><circle key={i} cx={-80+i*23} cy={-100+(i*37)%180} r={2.5} fill="#fff" opacity={.8}/>)}<line x1={0} y1={-130} x2={0} y2={130} stroke="#3b2414" strokeWidth={10}/><line x1={-110} y1={0} x2={110} y2={0} stroke="#3b2414" strokeWidth={10}/><path d="M-140 -150 Q-120 0 -150 150 L-110 150 L-110 -150Z M140 -150 Q120 0 150 150 L110 150 L110 -150Z" fill="#8c2a37" stroke="#3b2414" strokeWidth={5}/></g>
    <g transform="translate(640 330)"><rect x={-60} y={-75} width={120} height={150} fill="#e8d9b5" stroke="#5a371f" strokeWidth={12}/><circle cx={0} cy={-10} r={26} fill="#c9a36a"/><path d="M-36 50 q36 -40 72 0" fill="#c9a36a"/></g>
    <circle cx={150} cy={330} r={160} fill="url(#lampw)"/><g transform="translate(150 300)"><path d="M-50 0 L50 0 L30 -60 L-30 -60Z" fill="#f0d08a" stroke="#3b2414" strokeWidth={6}/><line x1={0} y1={0} x2={0} y2={60} stroke="#3b2414" strokeWidth={6}/></g>
    <rect y={1240} width={1080} height={680} fill="url(#fl)" stroke="#2a1a10" strokeWidth={8}/>
    {[...Array(9)].map((_,i)=><line key={i} x1={0} y1={1240+i*80} x2={1080} y2={1240+i*80} stroke="#4a2c18" strokeWidth={4} opacity={.6}/>)}
    {[...Array(9)].map((_,i)=>[...Array(4)].map((_,k)=><line key={i+'_'+k} x1={(k*300+(i%2)*150)%1080} y1={1240+i*80} x2={(k*300+(i%2)*150)%1080} y2={1320+i*80} stroke="#4a2c18" strokeWidth={4} opacity={.5}/>))}
    <ellipse cx={540} cy={1560} rx={500} ry={170} fill="url(#rug)" stroke="#3b1018" strokeWidth={6}/><ellipse cx={540} cy={1560} rx={430} ry={130} fill="none" stroke="#e9c46a" strokeWidth={6} strokeDasharray="20 14" opacity={.7}/>
    {/* Kamin rechts */}
    <g><rect x={800} y={560} width={250} height={680} fill="#a5553c" stroke="#2a1a10" strokeWidth={8}/>
     {[...Array(17)].map((_,r)=>[...Array(4)].map((_,c)=><rect key={r+'_'+c} x={806+c*62+(r%2)*31-31} y={566+r*40} width={58} height={36} rx={3} fill={(r+c)%3?'#b8644a':'#9c4c35'} opacity={.9}/>))}
     <rect x={780} y={540} width={290} height={40} rx={8} fill="url(#wd)" stroke="#2a1a10" strokeWidth={6}/>
     {[860,1000].map((x,k)=><g key={'cd'+k}><rect x={x-8} y={490} width={16} height={50} fill="#f3ead8" stroke="#2a1a10" strokeWidth={3}/><path d={`M${x} 470 q8 12 0 20 q-8 -8 0 -20Z`} fill="#ffcf5a"/><circle cx={x} cy={482} r={24} fill="url(#lampw)"/></g>)}
     <g transform="translate(930 505)"><circle r={30} fill="#f3ead8" stroke="#2a1a10" strokeWidth={5}/><line x1={0} y1={0} x2={0} y2={-18} stroke="#2a1a10" strokeWidth={4}/><line x1={0} y1={0} x2={13} y2={4} stroke="#2a1a10" strokeWidth={4}/></g>
     <path d="M850 1240 L850 960 Q925 880 1000 960 L1000 1240Z" fill="#14111a" stroke="#2a1a10" strokeWidth={8}/>
     <ellipse cx={925} cy={1180} rx={120} ry={110} fill="url(#fire)" opacity={.9+.1*Math.sin(t*9)}/>
     {[0,1,2].map(i=><path key={i} d={`M${880+i*30} 1230 q-14 -${40+i*12+Math.sin(t*8+i)*8} 10 -${70+i*14} q22 30 4 ${70+i*14}Z`} fill={i===1?'#ffd36b':'#ff7a2b'} opacity={.95}/>)}
     <rect x={860} y={1222} width={130} height={14} rx={6} fill="#4a2c18"/></g>
    <ellipse cx={900} cy={1290} rx={260} ry={60} fill="#ff9a3c" opacity={.18} filter="url(#b10)"/>
    {/* Regal mit Keksdose links */}
    <g><rect x={40} y={620} width={260} height={22} fill="url(#wd)" stroke="#2a1a10" strokeWidth={6}/><rect x={46} y={642} width={248} height={10} fill="#000" opacity={.25}/>
     <g opacity={P(t,s(1)-.1,.4)}><rect x={90} y={500} width={140} height={120} rx={20} fill="#e9c46a" stroke={N} strokeWidth={7}/>
      <ellipse cx={210} cy={520} rx={50} ry={16} fill="#e9c46a" stroke={N} strokeWidth={6} transform="rotate(25 210 520)"/>
      <text x={160} y={578} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={lang==='es'||lang==='pt'||lang==='fr'?26:34} fill={N}>{lang==='en'?'COOKIES':lang==='de'?'KEKSE':lang==='es'?'GALLETAS':lang==='fr'?'BISCUITS':'BOLACHAS'}</text>
      {[0,1,2,3].map(i=><circle key={i} cx={110+i*34} cy={612} r={6} fill="#8a4b2a"/>)}</g></g>
    {/* Tisch + Schüssel */}
    <g opacity={P(t,s(2)-.2,.4)}>
     <ellipse cx={556} cy={1400} rx={300} ry={40} fill="#000" opacity={.3} filter="url(#b10)"/><ellipse cx={540} cy={1134} rx={330} ry={46} fill="#4a2c18"/><ellipse cx={540} cy={1120} rx={330} ry={46} fill="url(#wd)" stroke="#2a1a10" strokeWidth={8}/><ellipse cx={480} cy={1108} rx={180} ry={14} fill="#fff" opacity={.12}/>
     <rect x={300} y={1120} width={30} height={240} fill="#6a3f27" stroke={N} strokeWidth={6}/><rect x={750} y={1120} width={30} height={240} fill="#6a3f27" stroke={N} strokeWidth={6}/>
     {lift>0&&<g opacity={lift}><ellipse cx={bx} cy={by+90} rx={130} ry={18} fill="#5a3a26"/>{t>=s(16)&&qb(t,bx,by+30,.9)}</g>}
     <g transform={`translate(0 ${-lift*260})`}>
      <path d={`M${bx-150} ${by+92} Q${bx-150} ${by-90} ${bx} ${by-96} Q${bx+150} ${by-90} ${bx+150} ${by+92}Z`} fill={soot>0?`rgb(${Math.round(127-100*soot)},${Math.round(183-150*soot)},${Math.round(230-195*soot)})`:'#7fb7e6'} stroke={N} strokeWidth={8}/>
      <ellipse cx={bx} cy={by+92} rx={150} ry={14} fill={N}/>
      {soot>0&&soot<1&&[...Array(8)].map((_,i)=><circle key={i} cx={bx-110+i*32} cy={by-30+Math.sin(i*2+t*9)*40} r={9} fill="#222" opacity={1-soot}/>)}
     </g>
     {/* gedachter Hahn */}
     {t>=s(3)&&t<s(7)&&<g opacity={.85*(1-P(t,s(7)-.5,.5))}>{rooster(bx,by-230+Math.sin(t*3)*8,.9*PB(t,s(3),.4))}<circle cx={bx-10} cy={by-220} r={140} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 12"/></g>}
     {t>=s(6)&&t<s(7)&&<g transform={`translate(${bx} ${by-230}) scale(${PB(t,s(6),.3)})`}><path d="M-120 -120 L120 120 M120 -120 L-120 120" stroke={R} strokeWidth={24} strokeLinecap="round"/></g>}
     {solved&&t>=s(18)&&t<s(19)&&<g>{rooster(bx,by-260,.8,.6)}<path d={`M${bx-110} ${by-370} L${bx+110} ${by-150} M${bx+110} ${by-370} L${bx-110} ${by-150}`} stroke={R} strokeWidth={22} strokeLinecap="round"/></g>}
    </g>
    {/* Opa reibt Ruß */}
    {t>=s(2)-.2&&t<s(5)&&<g opacity={P(t,s(2)-.2,.4)}>{fig(t>=s(4)?720:880,1330,'hahn_opa_'+lang,{...CAST.hans},X.opa,.8,{arm:t>=s(4)&&t<s(4)+2.2?'up':'down'})}
      {t>=s(4)&&t<s(4)+2.2&&<g>{[...Array(6)].map((_,i)=><circle key={i} cx={680+Math.sin(t*12+i)*30} cy={980+i*12} r={8} fill="#222"/>)}</g>}</g>}
    {/* Kinder */}
    {[0,1,2].map(i=>{const hi=solved&&i===2,op=(solved&&i!==2)?.45:(turn>=0&&turn!==i?.35:1);
      return <g key={i}>{fig(XS[i],FY,'hahn_'+lang+i,B[i],X.names[i],SC,{arm:handsUp&&(i<2||t>=s(8))?'up':'down',grin:hi},op)}
        {hi&&<circle cx={XS[i]} cy={FY-200} r={190} fill="none" stroke={G} strokeWidth={12}/>}
        {turn===i&&<g><path d={`M${XS[i]} ${FY-420} L${bx} ${by+120}`} stroke="#fff" strokeWidth={6} strokeDasharray="16 14" opacity={.8}/></g>}</g>;})}
    {/* Hände */}
    {handsUp&&[0,1,2].map(i=>{if(i===2&&t<s(8))return null;const [hx,hy]=hand(i);const black=i<2;const p=PB(t,i<2?s(7):s(8),.35);
      return <g key={'h'+i} transform={`translate(${hx} ${hy}) scale(${p})`}><circle r={30} fill={black?'#1b1b1b':'#f1c7a3'} stroke={N} strokeWidth={6}/>
       {black&&[...Array(5)].map((_,j)=><circle key={j} cx={Math.cos(j*1.3)*40} cy={Math.sin(j*1.3)*40} r={5} fill="#333"/>)}
       {!black&&[0,1,2,3].map(j=><path key={j} d={`M${Math.cos(j*1.57+t*2)*48} ${Math.sin(j*1.57+t*2)*48} l6 -14 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6Z`} fill={Y} stroke={N} strokeWidth={2}/>)}
       {((solved&&t>=s(17)&&t<s(19)&&black)||(solved&&t>=s(19)&&!black))&&<circle r={52} fill="none" stroke={black?R:G} strokeWidth={8}/>}</g>;})}
    {t>=s(9)&&t<s(15)&&XS.map((x,i)=><g key={'q'+i}>{qb(t,x,FY-460,.8)}</g>)}
    {[0,1,2].map(i=><g key={'t'+i}>{tag(XS[i],FY+62,X.names[i],(solved&&i!==2)?'#bbb':'#fff',N,36)}</g>)}
    </g>
    {dark>0&&<rect width={1080} height={1920} fill="#0b0a1a" opacity={.55*dark}/>}
    {talk&&bubble(540,640,talk[1],PB(t,s(+talk[0])-.1,.3),lang==='de'||lang==='en'?50:44)}
    {vign}
    {cards(t,S,X.cards,[9])}
    {countdown(t,S,[11,12,13])}
    {stamp(t,sol,.9,X.sol)}
    {stamp(t,e(19)+.1,2.2,X.done,820,90)}
    {flash(t,s(15))}
   </svg>
  </AbsoluteFill>;
};
export const HahnHQDE:React.FC=()=><HahnHQ lang="de"/>;
export const HahnHQEN:React.FC=()=><HahnHQ lang="en"/>;
export const HahnHQES:React.FC=()=><HahnHQ lang="es"/>;
export const HahnHQPT:React.FC=()=><HahnHQ lang="pt"/>;
export const HahnHQFR:React.FC=()=><HahnHQ lang="fr"/>;
