import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,G,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,qb,flash,vign,tag} from './kit';
import WD from './w_uhr_de.json'; import WE from './w_uhr_en.json'; import WS from './w_uhr_es.json'; import WP from './w_uhr_pt.json';
// Uhrzeiger-Winkel um 15:15: Minutenzeiger auf 3 (90°), Stundenzeiger 90° + 15/60*30° = 97,5° -> 7,5°.
// 14 Sätze: 0 Frage · 1 Falle 0° · 2 stimmt das? · 3 Kommentar · 4-6 Countdown · 7 Lösung: · 8 7,5° · 9 Minutenzeiger · 10 Stundenzeiger · 11 30/4 · 12 Hattest du's · 13 Folge
const L:any={
 de:{W:WD,sol:'LÖSUNG',ans:'7,5°',mh:'MINUTENZEIGER: GENAU AUF 3',hh:'STUNDENZEIGER: SCHON WEITER',eq:'30° ÷ 4 = 7,5°',save:'🔖 SPEICHERN, WENN DU RICHTIG LAGST',cards:{0:['15:15 UHR','WELCHER WINKEL?'],1:['FAST ALLE SAGEN','0°'],3:['DEINE ANTWORT','IN DIE KOMMENTARE!'],12:['HATTEST DU ES?']}},
 en:{W:WE,sol:'ANSWER',ans:'7.5°',mh:'MINUTE HAND: EXACTLY ON 3',hh:'HOUR HAND: ALREADY MOVED',eq:'30° ÷ 4 = 7.5°',save:'🔖 SAVE IT IF YOU GOT IT RIGHT',cards:{0:['3:15','WHAT ANGLE?'],1:['ALMOST EVERYONE','SAYS 0°'],3:['YOUR ANSWER','IN THE COMMENTS!'],12:['DID YOU GET IT?']}},
 es:{W:WS,sol:'SOLUCIÓN',ans:'7,5°',mh:'MINUTERO: JUSTO EN EL 3',hh:'HORARIO: YA AVANZÓ',eq:'30° ÷ 4 = 7,5°',save:'🔖 GUÁRDALO SI ACERTASTE',cards:{0:['15:15','¿QUÉ ÁNGULO?'],1:['CASI TODOS','DICEN 0°'],3:['TU RESPUESTA','EN LOS COMENTARIOS'],12:['¿LO ACERTASTE?']}},
 pt:{W:WP,sol:'SOLUÇÃO',ans:'7,5°',mh:'MINUTOS: EXATAMENTE NO 3',hh:'HORAS: JÁ AVANÇOU',eq:'30° ÷ 4 = 7,5°',save:'🔖 GUARDA SE ACERTASTE',cards:{0:['15:15','QUE ÂNGULO?'],1:['QUASE TODOS','DIZEM 0°'],3:['A TUA RESPOSTA','NOS COMENTÁRIOS'],12:['ACERTASTE?']}},
};
const CX=540,CY=900,RR=330;
const pt=(a:number,r:number)=>[CX+r*Math.sin(a*Math.PI/180),CY-r*Math.cos(a*Math.PI/180)];
const wedge=(a0:number,a1:number,r:number)=>{const [x0,y0]=pt(a0,r),[x1,y1]=pt(a1,r);return `M${CX} ${CY} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z`;};
const hand=(a:number,len:number,w:number,col:string,glow=0)=>{const [x,y]=pt(a,len);const [bx,by]=pt(a+180,len*.18);return <g>
  {glow>0&&<line x1={bx} y1={by} x2={x} y2={y} stroke={col} strokeWidth={w+26} strokeLinecap="round" opacity={.35*glow}/>}
  <line x1={bx+6} y1={by+8} x2={x+6} y2={y+8} stroke="#000" strokeWidth={w} strokeLinecap="round" opacity={.18}/>
  <line x1={bx} y1={by} x2={x} y2={y} stroke={N} strokeWidth={w} strokeLinecap="round"/>
  <line x1={bx} y1={by} x2={x} y2={y} stroke={col} strokeWidth={w-10} strokeLinecap="round" opacity={glow}/></g>;};
const Uhr:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;const dur=(X.W as any).duration;
  // Zeiger: 15:00 -> 15:15 in den ersten 2,4 s; bei Satz 10 Stundenzeiger nochmal von 90 auf 97,5 wandern lassen
  const u0=eio(cl((t-.3)/2.1));
  const replay=t>=s(10)&&t<s(11)?eio(cl((t-s(10)-.4)/1.6)):1;
  const mA=90*u0, hA=90+7.5*u0*(t>=s(10)&&t<s(11)?replay:1);
  // Kamera: Zoom auf den Bereich zwischen 3 und 4 ab Lösung, raus zum Schluss
  const zin=eio(cl((t-s(8))/.9)), zout=eio(cl((t-s(12)+.2)/.8));const z=1+.85*zin*(1-zout);
  const fx=CX+(185-CX+CX)*0, fxx=CX+175*zin*(1-zout), fyy=CY+30*zin*(1-zout);
  const camT=`translate(540 ${960}) scale(${z*(1+.03*eio(t/dur))}) translate(${-fxx} ${-(fyy+60*(1-zin*(1-zout)))})`;
  void fx;
  const g9=t>=s(9)&&t<s(12)?cl((t-s(9))/.4):0, g10=t>=s(10)&&t<s(12)?cl((t-s(10))/.4):0;
  return <AbsoluteFill style={{background:'#2b2140'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <linearGradient id="uwall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3e4f7a"/><stop offset="1" stopColor="#1f2742"/></linearGradient>
     <radialGradient id="ulamp" cx=".18" cy=".12" r=".9"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".55"/><stop offset=".5" stopColor="#ffb86b" stopOpacity=".12"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
     <radialGradient id="udial" cx=".42" cy=".35" r=".8"><stop offset="0" stopColor="#fffaf0"/><stop offset="1" stopColor="#e9dcc0"/></radialGradient>
     <linearGradient id="urim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c08a52"/><stop offset=".5" stopColor="#8a5a2e"/><stop offset="1" stopColor="#5a3818"/></linearGradient>
     <linearGradient id="ufloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b4a2c"/><stop offset="1" stopColor="#3a2614"/></linearGradient>
     <filter id="ublur"><feGaussianBlur stdDeviation="14"/></filter>
     <filter id="ugrain"><feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .07 0"/></filter>
    </defs>
    <g transform={camT}>
     <rect x={-600} y={-400} width={2280} height={2700} fill="url(#uwall)"/>
     {[...Array(16)].map((_,i)=><rect key={i} x={-600+i*150} y={-400} width={70} height={2100} fill="#fff" opacity={.025}/>)}
     <rect x={-600} y={1600} width={2280} height={700} fill="url(#ufloor)"/>
     <rect x={-600} y={1585} width={2280} height={24} fill="#2a1a0c"/>
     {/* Sideboard mit Pflanze und Buechern */}
     <rect x={150} y={1380} width={780} height={60} rx={10} fill="#7a5230" stroke={N} strokeWidth={6}/>
     <rect x={175} y={1440} width={730} height={150} fill="#5e3d22" stroke={N} strokeWidth={6}/>
     <line x1={540} y1={1440} x2={540} y2={1590} stroke={N} strokeWidth={5}/><circle cx={505} cy={1515} r={9} fill="#e6c38a"/><circle cx={575} cy={1515} r={9} fill="#e6c38a"/>
     <path d="M230 1380 L250 1300 L330 1300 L350 1380Z" fill="#c4633f" stroke={N} strokeWidth={6}/>
     {[[-40,-150],[-10,-190],[25,-160],[55,-120],[-65,-100]].map(([dx,dy],k)=><ellipse key={k} cx={290+dx*.6} cy={1300+dy*.6} rx={22} ry={60} fill={k%2?'#4f9d69':'#3f8758'} stroke={N} strokeWidth={4} transform={`rotate(${dx*.7} ${290+dx*.6} ${1300+dy*.6})`}/>)}
     {[['#e4572e',60],['#ffc93c',48],['#2a9d8f',70],['#f3ead8',52]].map(([c,h],k)=><rect key={'b'+k} x={700+k*42} y={1380-(h as number)*1.6} width={36} height={(h as number)*1.6} rx={4} fill={c as string} stroke={N} strokeWidth={4}/>)}
     {/* Uhr */}
     <circle cx={CX+22} cy={CY+34} r={RR+48} fill="#000" opacity={.45} filter="url(#ublur)"/>
     <circle cx={CX} cy={CY} r={RR+44} fill="url(#urim)" stroke={N} strokeWidth={8}/>
     <circle cx={CX} cy={CY} r={RR+8} fill="#4a2e14"/>
     <circle cx={CX} cy={CY} r={RR} fill="url(#udial)" stroke={N} strokeWidth={5}/>
     <circle cx={CX} cy={CY} r={RR} filter="url(#ugrain)"/>
     {[...Array(60)].map((_,i)=>{const a=i*6;const big=i%5===0;const [x0,y0]=pt(a,RR-14),[x1,y1]=pt(a,RR-(big?52:30));return <line key={'t'+i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={N} strokeWidth={big?9:4} strokeLinecap="round"/>;})}
     {[...Array(12)].map((_,i)=>{const n=i===0?12:i;const [x,y]=pt(i*30,RR-100);return <text key={'n'+i} x={x} y={y+26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={74} fill={N}>{n}</text>;})}
     {/* Erklaerung: Keil 3->4 in Vierteln */}
     {t>=s(11)-.1&&t<s(12)&&(()=>{const p=cl((t-s(11)+.1)/.6);return <g opacity={p}>
       <path d={wedge(90,120,RR-20)} fill="#ffc93c" opacity={.35}/>
       {[97.5,105,112.5].map((a,k)=>{const [x,y]=pt(a,RR-20);return <line key={k} x1={CX} y1={CY} x2={x} y2={y} stroke="#b8860b" strokeWidth={3} strokeDasharray="10 8"/>;})}
       <path d={wedge(90,97.5,RR-20)} fill="#e63946" opacity={.75}/></g>;})()}
     {/* Winkel-Keil zwischen den Zeigern */}
     {t>=s(8)-.05&&t<s(11)-.1&&<path d={wedge(mA,hA,RR-60)} fill="#e63946" opacity={.7*cl((t-s(8))/.4)}/>}
     {t>=s(10)&&t<s(11)&&<g opacity={.5}>{(()=>{const [x,y]=pt(90,RR*.55);return <line x1={CX} y1={CY} x2={x} y2={y} stroke={N} strokeWidth={14} strokeDasharray="16 12" strokeLinecap="round"/>;})()}</g>}
     {hand(hA,RR*.55,30,'#ff9f1c',g10)}
     {hand(mA,RR*.82,20,'#4cc9f0',g9)}
     <circle cx={CX} cy={CY} r={26} fill={N}/><circle cx={CX} cy={CY} r={10} fill="#ffc93c"/>
     {/* Glas-Reflex */}
     <path d={`M${CX-RR*.75} ${CY-RR*.35} A${RR} ${RR} 0 0 1 ${CX+RR*.2} ${CY-RR*.9} L${CX+RR*.05} ${CY-RR*.72} A${RR*.8} ${RR*.8} 0 0 0 ${CX-RR*.58} ${CY-RR*.25}Z`} fill="#fff" opacity={.22}/>
     {t>=s(8)&&t<s(12)&&(()=>{return <g transform={`translate(${CX+125} ${CY-95}) scale(${PB(t,s(8)+.2,.35)*.55})`}><rect x={-120} y={-62} width={240} height={110} rx={20} fill="#e63946" stroke={N} strokeWidth={7}/><text y={30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={84} fill="#fff">{X.ans}</text></g>;})()}
     <rect x={-600} y={-400} width={2280} height={2700} fill="url(#ulamp)"/>
    </g>
    {vign}
    {t>=s(2)&&t<s(4)&&qb(t,880,560,1.1)}
    {!(t>=s(4)-.05&&t<s(7))&&cards(t,S,X.cards,[0,12])}
    {countdown(t,S,[4,5,6])}
    {stamp(t,s(7),.9,X.sol)}
    {stamp(t,s(8),1.4,X.ans,420,140)}
    {flash(t,s(8))}
    {t>=s(9)&&t<s(12)&&<g transform={`scale(${1})`}>{tag(540,1560,X.mh,'#4cc9f0',N,46)}</g>}
    {t>=s(10)&&t<s(12)&&tag(540,1680,X.hh,'#ff9f1c',N,46)}
    {t>=s(11)&&t<s(12)&&<g transform={`translate(540 1800) scale(${PB(t,s(11),.35)})`}>{tag(0,0,X.eq,'#e63946','#fff',60)}</g>}
   </svg>
  </AbsoluteFill>;
};
export const UhrDE:React.FC=()=><Uhr lang="de"/>;
export const UhrEN:React.FC=()=><Uhr lang="en"/>;
export const UhrES:React.FC=()=><Uhr lang="es"/>;
export const UhrPT:React.FC=()=><Uhr lang="pt"/>;
