import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,G,C,cl,PB,FONT,sents,cards,stamp,cam,flash,vign} from './kit';
import {VK} from './k5voices';
// Kinder-5-Sek. Tafel (4 Rätsel). Sätze: 0 Frage,1 Kinder,2 Setup,3 Kommentar,[5 s],4 Zeit um,5 Lösung:,6-7 Erklärung,8 Antwort,9 CTA
const LK:any={
 de:{kids:['KINDER: 5 SEKUNDEN','ERWACHSENE: EWIG'],com:['ANTWORT IN DIE','KOMMENTARE!'],up:['ZEIT IST UM!'],sol:'LÖSUNG',cta:'TIPPE DOPPELT!',pre:'',
  q:{eins:['WENN 1 = 5','IST 5 = ?'],zahlwort:['WELCHER BUCHSTABE','KOMMT ALS NÄCHSTES?'],monate:['WIE VIELE MONATE','HABEN 28 TAGE?'],quadrate:['WIE VIELE QUADRATE','SIEHST DU?']},
  words:['EINS','ZWEI','DREI','VIER','FÜNF','SECHS','SIEBEN','ACHT'],mon:['JAN','FEB','MÄR','APR','MAI','JUN','JUL','AUG','SEP','OKT','NOV','DEZ']},
 en:{kids:['KIDS: 5 SECONDS','ADULTS: FOREVER'],com:['COMMENT','YOUR ANSWER!'],up:["TIME'S UP!"],sol:'ANSWER',cta:'DOUBLE TAP!',pre:'',
  q:{eins:['IF 1 = 5','THEN 5 = ?'],zahlwort:['WHICH LETTER','COMES NEXT?'],monate:['HOW MANY MONTHS','HAVE 28 DAYS?'],quadrate:['HOW MANY SQUARES','DO YOU SEE?']},
  words:['ONE','TWO','THREE','FOUR','FIVE','SIX','SEVEN','EIGHT'],mon:['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']},
 es:{kids:['NIÑOS: 5 SEGUNDOS','ADULTOS: UNA ETERNIDAD'],com:['¡RESPUESTA EN','LOS COMENTARIOS!'],up:['¡SE ACABÓ EL TIEMPO!'],sol:'SOLUCIÓN',cta:'¡TOCA DOS VECES!',pre:'¡',
  q:{eins:['SI 1 = 5','¿5 = ?'],zahlwort:['¿QUÉ LETRA','VA DESPUÉS?'],monate:['¿CUÁNTOS MESES','TIENEN 28 DÍAS?'],quadrate:['¿CUÁNTOS CUADRADOS','VES?']},
  words:['UNO','DOS','TRES','CUATRO','CINCO','SEIS','SIETE','OCHO'],mon:['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC']},
 pt:{kids:['CRIANÇAS: 5 SEGUNDOS','ADULTOS: UMA ETERNIDADE'],com:['RESPOSTA NOS','COMENTÁRIOS!'],up:['ACABOU O TEMPO!'],sol:'SOLUÇÃO',cta:'TOCA DUAS VEZES!',pre:'',
  q:{eins:['SE 1 = 5','5 = ?'],zahlwort:['QUE LETRA','VEM A SEGUIR?'],monate:['QUANTOS MESES','TÊM 28 DIAS?'],quadrate:['QUANTOS QUADRADOS','VÊS?']},
  words:['UM','DOIS','TRÊS','QUATRO','CINCO','SEIS','SETE','OITO'],mon:['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ']},
 fr:{kids:['ENFANTS : 5 SECONDES','ADULTES : UNE ÉTERNITÉ'],com:['TA RÉPONSE','EN COMMENTAIRE !'],up:['TEMPS ÉCOULÉ !'],sol:'SOLUTION',cta:'TAPE DEUX FOIS !',pre:'',
  q:{eins:['SI 1 = 5','5 = ?'],zahlwort:['QUELLE LETTRE','VIENT ENSUITE ?'],monate:['COMBIEN DE MOIS','ONT 28 JOURS ?'],quadrate:['COMBIEN DE CARRÉS','VOIS-TU ?']},
  words:['UN','DEUX','TROIS','QUATRE','CINQ','SIX','SEPT','HUIT'],mon:['JAN','FÉV','MAR','AVR','MAI','JUIN','JUIL','AOÛT','SEP','OCT','NOV','DÉC']},
};
const ANS:any={eins:()=> '1',zahlwort:(X:any)=>X.words[7][0],monate:()=> '12',quadrate:()=> '14'};
const chalk='#f2f0e6';
const T=(s:string,x:number,y:number,size:number,fill=chalk,op=1,anchor='middle')=><text x={x} y={y} textAnchor={anchor as any} fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} opacity={op}>{s}</text>;
const Kinder5:React.FC<{lang:string,v:string}>=({lang,v})=>{
 const f=useCurrentFrame(),t=f/30,X=LK[lang],W=VK[v+'_'+lang],S=sents(W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=W.duration,gap=W.gap;
 const sol=s(5),ans=t>=s(8);const A=ANS[v](X);
 const board=()=>{
  if(v==='eins'){const R=[['1','5'],['2','25'],['3','125'],['4','625']];const ys=[640,790,940,1090],y5=1280;
   const arrow=t>=s(7);const ring=t>=s(7)+.2;
   return <g>{R.map(([a,b],i)=>{const at=i===0?s(0):s(2)+i*.55;if(t<at)return null;const p=PB(t,at,.3);return <g key={i} opacity={cl((t-at)/.15)} transform={`translate(${540*(1-p)} ${ys[i]*(1-p)}) scale(${p})`}>{T(a,420,ys[i],110,chalk,1,'end')}{T('=',500,ys[i],110)}{T(b,580,ys[i],110,chalk,1,'start')}</g>;})}
    {ring&&<rect x={310} y={ys[0]-100} width={470} height={130} rx={24} fill="none" stroke={Y} strokeWidth={8} opacity={.9}/>}
    <line x1={180} x2={900} y1={1160} y2={1160} stroke={chalk} strokeWidth={4} opacity={.35}/>
    {T('5',420,y5,130,Y,1,'end')}{T('=',500,y5,130,Y)}
    {!ans&&t<s(6)&&T('?',580,y5,130,Y,1,'start')}
    {t>=s(6)&&!ans&&<g>{T('3125',580,y5,120,'#ff6b6b',1,'start')}{t>=s(7)&&<line x1={570} x2={880} y1={y5-40} y2={y5-40} stroke="#ff6b6b" strokeWidth={12} strokeLinecap="round"/>}</g>}
    {arrow&&<path d={`M790 ${ys[0]-30} Q960 ${(ys[0]+y5)/2} 800 ${y5-50}`} fill="none" stroke={Y} strokeWidth={9} strokeDasharray="1400" strokeDashoffset={1400*(1-cl((t-s(7)-.3)/.8))} strokeLinecap="round"/>}
    {ans&&<g transform={`translate(640 ${y5-44}) scale(${PB(t,s(8),.3)})`}>{T('1',0,44,150,Y)}</g>}</g>;}
  if(v==='zahlwort'){const L=X.words.map((w:string)=>w[0]);
   return <g>{L.map((ch:string,i:number)=>{const x=200+(i%4)*227,y=i<4?720:1080;const last=i===7;const at=last?s(0):s(2)+i*.3;if(t<Math.min(at,s(0)+.1+i*.12))return null;
    const p=PB(t,Math.min(at,s(0)+.1+i*.12),.3);const wd=t>=s(6)+i*.18&&(!last||t>=s(7));
    return <g key={i} transform={`translate(${x} ${y}) scale(${p})`}><rect x={-95} y={-140} width={190} height={190} rx={18} fill="none" stroke={last?Y:chalk} strokeWidth={5} opacity={.55}/>
     {T(last?(ans?ch:'?'):ch,0,10,last?(ans?150:150):150,last?Y:chalk)}
     {wd&&<g opacity={cl((t-(last?s(7):s(6)+i*.18))/.25)}><text x={0} y={120} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={X.words[i].length>5?40:48}><tspan fill={Y}>{X.words[i][0]}</tspan><tspan fill={chalk}>{X.words[i].slice(1)}</tspan></text></g>}</g>;})}</g>;}
  if(v==='monate'){const D=[31,28,31,30,31,30,31,31,30,31,30,31];
   return <g>{X.mon.map((m:string,i:number)=>{const x=250+(i%3)*290,y=600+Math.floor(i/3)*200;const at=s(0)+.1+i*.06;const p=PB(t,at,.3);const ok=t>=s(6)+.2+i*.16;const feb=i===1;
    return <g key={i} transform={`translate(${x} ${y}) scale(${p})`}><rect x={-125} y={-80} width={250} height={165} rx={16} fill={ok?'#2d6a4f':'#ffffff10'} stroke={feb&&!ok?Y:chalk} strokeWidth={feb&&!ok?8:4} opacity={.95}/>
     {T(m,0,-12,50,feb&&!ok?Y:chalk)}{T(ok?'28 ✓':String(D[i]),0,58,ok?52:46,ok?'#b7f5c8':chalk,ok?1:.85)}</g>;})}</g>;}
  // quadrate
  const x0=210,y0=560,Q=220;const lines=[0,1,2,3];
  const med=[[0,0],[1,0],[0,1],[1,1]],mc=['#ff6b6b','#4cc9f0','#b5e48c','#ffb703'];
  return <g>{lines.map(i=><g key={i}><line x1={x0+i*Q} x2={x0+i*Q} y1={y0} y2={y0+3*Q} stroke={chalk} strokeWidth={10} strokeLinecap="round"/><line y1={y0+i*Q} y2={y0+i*Q} x1={x0} x2={x0+3*Q} stroke={chalk} strokeWidth={10} strokeLinecap="round"/></g>)}
   {[...Array(9)].map((_,k)=>{const a=s(6)+.1+k*.16;if(t<a)return null;return <g key={'n'+k} transform={`translate(${x0+(k%3)*Q+Q/2} ${y0+Math.floor(k/3)*Q+Q/2})`}><rect x={-Q/2+16} y={-Q/2+16} width={Q-32} height={Q-32} rx={8} fill="#ffffff14" opacity={cl((t-a)/.2)}/>{T(String(k+1),0,26,76,chalk,cl((t-a)/.2))}</g>;})}
   {med.map(([c,r],k)=>{const a=s(6)+1.8+k*.45;if(t<a)return null;const ins=18+k*9;return <rect key={'m'+k} x={x0+c*Q+ins} y={y0+r*Q+ins} width={2*Q-2*ins} height={2*Q-2*ins} rx={14} fill="none" stroke={mc[k]} strokeWidth={9} opacity={cl((t-a)/.2)}/>})}
   {t>=s(7)&&<rect x={x0-22} y={y0-22} width={3*Q+44} height={3*Q+44} rx={20} fill="none" stroke={Y} strokeWidth={12} opacity={cl((t-s(7))/.25)}/>}
   {t>=s(8)&&<g transform={`translate(540 1330) scale(${PB(t,s(8),.3)})`}>{T('9 + 4 + 1 = 14',0,0,84,Y)}</g>}</g>;};
 const tl=Math.max(0,Math.min(Math.round(gap[1]-gap[0]),Math.ceil(gap[1]-t-1e-6)));
 return <AbsoluteFill style={{background:'#e9dcc3'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1e4c9"/><stop offset="1" stopColor="#d9c7a3"/></linearGradient>
    <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8703f"/><stop offset="1" stopColor="#6e4423"/></linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9b6a40"/><stop offset="1" stopColor="#5e3b1f"/></linearGradient>
    <radialGradient id="board" cx=".45" cy=".35" r=".9"><stop offset="0" stopColor="#3f6b52"/><stop offset="1" stopColor="#24402f"/></radialGradient>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .10 0"/></filter>
    <filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>
   </defs>
   <g transform={cam(t,dur,sol,540,960)}>
    <rect width={1080} height={1920} fill="url(#wall)"/>
    {[...Array(12)].map((_,i)=><rect key={i} x={i*96} y={0} width={4} height={1560} fill="#c9b48e" opacity={.35}/>)}
    <rect y={1560} width={1080} height={360} fill="url(#floor)"/>
    <rect y={1540} width={1080} height={26} fill="#7a5230"/>
    <rect x={52} y={452} width={976} height={1010} rx={18} fill="#000" opacity={.3} filter="url(#blur6)" transform="translate(12 16)"/>
    <rect x={40} y={440} width={1000} height={1010} rx={18} fill="url(#wood)" stroke={N} strokeWidth={7}/>
    <rect x={70} y={470} width={940} height={950} rx={8} fill="url(#board)" stroke="#1b2e22" strokeWidth={5}/>
    <rect x={70} y={470} width={940} height={950} filter="url(#grain)"/>
    <rect x={90} y={1440} width={900} height={30} rx={8} fill="#8a5a32" stroke={N} strokeWidth={5}/>
    <rect x={180} y={1426} width={80} height={18} rx={8} fill="#fff" stroke={N} strokeWidth={3}/><rect x={300} y={1428} width={60} height={16} rx={8} fill="#ffd166" stroke={N} strokeWidth={3}/>
    {board()}
   </g>
   {vign}
   {cards(t,S,{0:X.q[v],1:X.kids,3:X.com,4:X.up},[0])}
   {t>=gap[0]&&t<gap[1]+.2&&<g transform={`translate(540 300) scale(${PB(t,gap[0],.3)})`}><circle r={92} fill={C} stroke={N} strokeWidth={8}/><circle r={78} fill="none" stroke="#e63946" strokeWidth={12} strokeDasharray={`${2*Math.PI*78*cl((gap[1]-t)/(gap[1]-gap[0]))} 999`} transform="rotate(-90)"/><text y={38} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={104} fill={N}>{tl}</text></g>}
   {stamp(t,sol,1.0,X.sol)}
   {stamp(t,s(8),Math.max(1.6,s(9)-s(8)+.1),`${X.pre}${A}!`,420,140)}
   {t>=s(9)-.1&&<g transform={`translate(540 300) scale(${PB(t,s(9)-.1,.3)})`}><rect x={-330} y={-60} width={660} height={120} rx={60} fill="#e63946" stroke="#fff" strokeWidth={7}/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={52} fill="#fff">{'❤ '+X.cta}</text></g>}
   {flash(t,sol)}
  </svg>
 </AbsoluteFill>;
};
export const K5:React.FC<{lang:string,v:string}>=(p)=><Kinder5 {...p}/>;
