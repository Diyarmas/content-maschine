import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,cl,eio,PB,FONT,sents,cards,countdown,vign,tag} from './kit';
import WD from './w_sm_de.json'; import WE from './w_sm_en.json'; import WS from './w_sm_es.json'; import WP from './w_sm_pt.json'; import WF from './w_sm_fr.json';
// Kurzrätsel „Sachen in der Pfütze“ → geschmolzener Schneemann. 18 Sätze: 0 niemand · 1 trotzdem · 2 Gegenstände · 3 Pfütze · 4 gestern/heute · 5 was passiert · 6 5 Sek · 7-11 Countdown · 12 Schneemann · 13 geschmolzen · 14 übrig · 15 hattest du's · 16/17 Emoji
const L:any={
 de:{W:WD,night:'GESTERN ABEND',day:'HEUTE MORGEN',emo:'⛄️ = GEWUSST · 🌞 = NICHT',cards:{0:['WER HAT DAS','HIER HINGELEGT?'],4:['GESTERN: EISKALT','HEUTE: SONNE'],5:['WAS IST','PASSIERT?'],6:['5 SEKUNDEN!'],12:['HIER STAND EIN','SCHNEEMANN!'],13:['DIE SONNE HAT IHN','GESCHMOLZEN'],15:['HATTEST DU’S?']}},
 en:{W:WE,night:'LAST NIGHT',day:'THIS MORNING',emo:'⛄️ = GOT IT · 🌞 = NOPE',cards:{0:['WHO PUT','THESE HERE?'],4:['YESTERDAY: FREEZING','TODAY: SUNNY'],5:['WHAT','HAPPENED?'],6:['5 SECONDS!'],12:['A SNOWMAN','STOOD HERE!'],13:['THE SUN','MELTED HIM'],15:['DID YOU GET IT?']}},
 es:{W:WS,night:'ANOCHE',day:'ESTA MAÑANA',emo:'⛄️ = LO SABÍA · 🌞 = NO',cards:{0:['¿QUIÉN DEJÓ','ESTO AQUÍ?'],4:['AYER: HELADO','HOY: SOL'],5:['¿QUÉ HA','PASADO?'],6:['¡5 SEGUNDOS!'],12:['¡AQUÍ HABÍA UN','MUÑECO DE NIEVE!'],13:['EL SOL','LO DERRITIÓ'],15:['¿LO SABÍAS?']}},
 pt:{W:WP,night:'ONTEM À NOITE',day:'ESTA MANHÃ',emo:'⛄️ = ACERTEI · 🌞 = NÃO',cards:{0:['QUEM PÔS','ISTO AQUI?'],4:['ONTEM: GELADO','HOJE: SOL'],5:['O QUE','ACONTECEU?'],6:['5 SEGUNDOS!'],12:['AQUI ESTAVA UM','BONECO DE NEVE!'],13:['O SOL','DERRETEU-O'],15:['ACERTASTE?']}},
 fr:{W:WF,night:'HIER SOIR',day:'CE MATIN',emo:'⛄️ = TROUVÉ · 🌞 = RATÉ',cards:{0:['QUI A MIS','ÇA ICI ?'],4:['HIER : IL GELAIT','AUJOURD’HUI : SOLEIL'],5:['QUE S’EST-IL','PASSÉ ?'],6:['5 SECONDES !'],12:['ICI, IL Y AVAIT UN','BONHOMME DE NEIGE !'],13:['LE SOLEIL','L’A FAIT FONDRE'],15:['TU AVAIS TROUVÉ ?']}},
};
const lerp=(a:number,b:number,u:number)=>a+(b-a)*u;
const PX=540,PY=1520; // Pfütze
// Positionen [Pfütze, Schneemann]
const POS:any={c1:[[455,1470],[512,1000]],c2:[[545,1490],[568,1000]],car:[[640,1475],[575,1030]],hat:[[330,1530],[540,918]],sc:[[760,1555],[540,1092]]};
const coal=(x:number,y:number,k:string)=><path key={k} d={`M${x-16} ${y-4} L${x-6} ${y-16} L${x+12} ${y-12} L${x+17} ${y+4} L${x+4} ${y+15} L${x-13} ${y+11}Z`} fill="#222" stroke={N} strokeWidth={4}/>;
const carrot=(x:number,y:number,rot:number,lv=true)=><g transform={`translate(${x} ${y}) rotate(${rot})`}><path d="M-8 -14 L70 0 L-8 14Z" fill="#f77f00" stroke={N} strokeWidth={5} strokeLinejoin="round"/><path d="M10 -9 L12 9 M28 -6 L30 6" stroke="#c05f00" strokeWidth={3}/>{lv&&<path d="M-8 -6 L-30 -22 M-8 0 L-34 0 M-8 6 L-30 22" stroke="#2f9e44" strokeWidth={7} strokeLinecap="round"/>}</g>;
const hat=(x:number,y:number,rot:number)=><g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-80} y={-8} width={160} height={22} rx={10} fill="#1d1d2b" stroke={N} strokeWidth={5}/><rect x={-52} y={-110} width={104} height={106} rx={8} fill="#1d1d2b" stroke={N} strokeWidth={5}/><rect x={-52} y={-34} width={104} height={20} fill={R}/></g>;
const scarf=(x:number,y:number,rot:number,on:boolean)=><g transform={`translate(${x} ${y}) rotate(${rot})`}>{on?<g><path d="M-100 -18 Q0 22 100 -18 L100 14 Q0 54 -100 14Z" fill={R} stroke={N} strokeWidth={5}/><path d="M50 14 L70 110 L36 112 L28 24Z" fill={R} stroke={N} strokeWidth={5}/>{[0,1,2].map(i=><line key={i} x1={40+i*12} y1={110} x2={40+i*12} y2={128} stroke={R} strokeWidth={5}/>)}</g>
 :<g><path d="M-90 0 Q-50 -34 -10 0 Q30 34 70 0 L84 22 Q30 60 -10 24 Q-50 -10 -90 24Z" fill={R} stroke={N} strokeWidth={5}/>{[0,1,2].map(i=><line key={i} x1={86+i*4} y1={14+i*6} x2={104+i*4} y2={20+i*6} stroke={R} strokeWidth={5}/>)}<path d="M-60 -6 L-40 24 M0 0 L20 30" stroke="#a51d2d" strokeWidth={4}/></g>}</g>;
const Schneemann:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;
 // Schmelzgrad m: 1 = Pfütze, 0 = ganzer Schneemann
 const tb=s(12),tm=s(13);
 let m=1;if(t>=tb&&t<tm)m=1-eio((t-tb)/.9);else if(t>=tm)m=eio((t-tm-.2)/Math.max(1.2,S[13].b-tm));
 const night=t>=tb?(t<tm?eio((t-tb)/.4):1-eio((t-tm)/.6)):0;
 const sunUp=t<tb?1:(t>=tm?eio((t-tm)/.8):0);
 const items2=S[2],it=(i:number)=>items2.a+i*(items2.b-items2.a)/4;
 const bump=(i:number)=>t>=it(i)&&t<it(i)+.5?1+.25*Math.sin(cl((t-it(i))/.5)*Math.PI):1;
 const geo=(cy:number,r:number)=>{const rr=r*(1-m*.85);return {yy:lerp(cy,PY-rr*.35,m),rr};};
 const H=geo(1000,76),M=geo(1170,105);
 const P=(k:string,i:number)=>{const [a,b]=POS[k];const x=lerp(b[0],a[0],m);let y:number;
  if(k==='hat')y=H.yy-H.rr*1.08;else if(k==='c1'||k==='c2')y=H.yy;else if(k==='car')y=H.yy+H.rr*.4;else y=M.yy-M.rr*.8;
  const w=cl((m-.7)/.3);return [x,lerp(y,a[1],w)];};
 const ball=(cx:number,cy:number,r:number,i:number)=>{const k=m;const rr=r*(1-k*.85);const yy=lerp(cy,PY-rr*.35,k);return rr>4?<ellipse key={'b'+i} cx={cx} cy={yy} rx={rr*(1+k*.25)} ry={rr*(1-k*.45)} fill="#fbfdff" stroke={N} strokeWidth={6}/>:null;};
 const puddleR=400*(t<tb?1:(.35+.65*m));
 return <AbsoluteFill style={{background:'#bfe6ff'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs><linearGradient id="smsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0ff"/><stop offset="1" stopColor="#e8f6ff"/></linearGradient></defs>
   <rect width={1080} height={1920} fill="url(#smsky)"/>
   <rect width={1080} height={1920} fill="#0f1a3a" opacity={night*.85}/>
   {night>0&&[...Array(20)].map((_,i)=><circle key={'st'+i} cx={(i*197)%1080} cy={80+((i*131)%700)} r={i%3?3:5} fill="#fff" opacity={night*(.5+.4*Math.sin(t*2+i))}/>)}
   {night>0&&<circle cx={200} cy={360} r={60} fill="#fdf3c4" opacity={night}/>}
   <g transform={`translate(860 ${lerp(1150,430,sunUp)})`} opacity={sunUp}>{[...Array(12)].map((_,i)=><line key={i} x1={0} y1={-120} x2={0} y2={-160} stroke="#ffb703" strokeWidth={12} strokeLinecap="round" transform={`rotate(${i*30+t*20})`}/>)}<circle r={95} fill="#ffd166" stroke="#f4a261" strokeWidth={10}/><circle cx={-30} cy={-10} r={8} fill={N}/><circle cx={30} cy={-10} r={8} fill={N}/><path d="M-30 25 Q0 50 30 25" stroke={N} strokeWidth={7} fill="none" strokeLinecap="round"/></g>
   {/* Haus links */}
   <path d="M-40 900 L170 720 L380 900Z" fill="#9c3d2c" stroke={N} strokeWidth={8} strokeLinejoin="round"/><rect x={-20} y={900} width={370} height={380} fill="#f1e2c6" stroke={N} strokeWidth={8}/>
   <rect x={60} y={980} width={120} height={120} fill={night>.3?'#ffd166':'#cfe8f5'} stroke={N} strokeWidth={7}/><line x1={120} y1={980} x2={120} y2={1100} stroke={N} strokeWidth={5}/><rect x={230} y={1080} width={90} height={200} rx={6} fill="#6b4226" stroke={N} strokeWidth={7}/>
   {/* Baum rechts */}
   <rect x={905} y={980} width={40} height={300} fill="#6b4226" stroke={N} strokeWidth={6}/><circle cx={925} cy={930} r={130} fill="#2f7d4f" stroke={N} strokeWidth={7}/><circle cx={860} cy={990} r={80} fill="#2f7d4f" stroke={N} strokeWidth={7}/>
   {/* Zaun */}
   {[...Array(12)].map((_,i)=><path key={'z'+i} d={`M${360+i*60} 1280 L${360+i*60} 1130 L${385+i*60} 1105 L${410+i*60} 1130 L${410+i*60} 1280Z`} fill="#e9c9a0" stroke={N} strokeWidth={5}/>)}
   <rect x={350} y={1160} width={730} height={22} fill="#d4a373" stroke={N} strokeWidth={4}/><rect x={350} y={1230} width={730} height={22} fill="#d4a373" stroke={N} strokeWidth={4}/>
   {/* Wiese */}
   <path d="M0 1270 Q540 1240 1080 1270 V1920 H0Z" fill="#7cc36b" stroke={N} strokeWidth={6}/>
   {[[160,1380,90],[900,1420,110],[260,1700,120],[850,1740,100],[540,1820,140]].map(([x,y,r],i)=>{const k=t<tb?.55:(.15+.85*(1-m));return <ellipse key={'sn'+i} cx={x} cy={y} rx={r*k} ry={r*.32*k} fill="#fff" opacity={.9}/>})}
   {/* Pfütze */}
   <ellipse cx={PX} cy={PY} rx={puddleR} ry={puddleR*.27} fill="#8ecae6" stroke={N} strokeWidth={6} opacity={.95}/>
   <ellipse cx={PX-90} cy={PY-10} rx={puddleR*.25} ry={puddleR*.04} fill="#fff" opacity={.7}/>
   {/* Schneemann */}
   {ball(540,1390,150,0)}{ball(540,1170,105,1)}{ball(540,1000,76,2)}
   {/* Gegenstände */}
   {(()=>{const [x1,y1]=P('c1',0),[x2,y2]=P('c2',0),[xc,yc]=P('car',0),[xh,yh]=P('hat',0),[xs,ys]=P('sc',0);const pop=PB(t,0,.4);const g=lerp(1,1.45,m);const sc=(x:number,y:number,b:number)=>`translate(${x} ${y}) scale(${b*g}) translate(${-x} ${-y})`;return <g opacity={pop}>
    <g transform={sc(xs,ys,bump(3))}>{scarf(xs,ys,lerp(8,0,1-m),m<.5)}</g>
    <g transform={sc(x1,y1,bump(0))}>{coal(x1,y1,'c1')}</g><g transform={sc(x2,y2,bump(0))}>{coal(x2,y2,'c2')}</g>
    <g transform={sc(xc,yc,bump(1))}>{carrot(xc,yc,lerp(20,0,1-m),m>.6)}</g>
    <g transform={sc(xh,yh,bump(2))}>{hat(xh,yh,lerp(-28,-4,1-m))}</g></g>})()}
   {m<.35&&<g transform={`translate(0 ${H.yy-1000})`}><path d="M512 1040 Q540 1058 568 1040" stroke={N} strokeWidth={6} fill="none" strokeLinecap="round"/></g>}{m<.35&&[0,1,2].map(i=><circle key={'k'+i} cx={540} cy={M.yy-20+i*45} r={10} fill="#222"/>)}
   {/* Zeit-Etiketten */}
   {t>=tb&&t<tm&&<g transform={`translate(540 1660) scale(${PB(t,tb,.35)})`}>{tag(0,0,X.night,'#1d2b53','#fff',52)}</g>}
   {t>=tm&&t<S[14].b+.4&&<g transform={`translate(540 1660) scale(${PB(t,tm,.35)})`}>{tag(0,0,X.day,Y,N,52)}</g>}
   {t>=S[4].a&&t<S[5].a&&<g>{[0,1,2,3,4,5].map(i=><g key={i} transform={`translate(${200+i*140} ${1340+((t*90+i*50)%60)})`}><circle r={8} fill="#8ecae6"/></g>)}</g>}
   {vign}
   {t<s(7)-.05&&cards(t,S,Object.fromEntries(Object.entries(X.cards).filter(([k])=>+k<12)),[5])}
   {t>=s(12)&&cards(t,S,Object.fromEntries(Object.entries(X.cards).filter(([k])=>+k>=12)),[12])}
   {t<s(12)-.05&&countdown(t,S,[7,8,9,10,11])}
  </svg>
  {cap&&<Caps W={X.W} t={t}/>}
  {t>=s(16)-.1&&<div style={{position:'absolute',left:0,right:0,top:1760,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:50,padding:'14px 34px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(16)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {X.emo}</span></div>}
 </AbsoluteFill>;
};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:520,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const SM:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Schneemann lang={lang} cap={cap}/>;
