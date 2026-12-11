import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,cl,eio,PB,FONT,sents,cards,countdown,vign,fig} from './kit';
import WD from './w_sj_de.json'; import WE from './w_sj_en.json'; import WS from './w_sj_es.json'; import WP from './w_sj_pt.json';
// Kurzrätsel „72 Jahre, aber nur 18 Geburtstage“ → geboren am 29. Februar.
// 15 Sätze: 0 Hook · 1 18-mal gefeiert · 2 keine Feier verpasst · 3 wie · 4 5 Sek · 5-9 Countdown · 10 29. Feb · 11 alle 4 Jahre · 12 hattest du · 13/14 Emoji
const L:any={
 de:{W:WD,name:'OPA KARL',mon:'FEBRUAR',emo:'🎂 = GEWUSST · 📅 = NICHT',age:'72 JAHRE',cards:{0:['72 JAHRE ALT –','NUR 18 GEBURTSTAGE?'],1:['ERST 18-MAL','GEFEIERT'],2:['KEINE FEIER','VERPASST!'],3:['WIE GEHT DAS?'],4:['5 SEKUNDEN!'],10:['GEBOREN AM','29. FEBRUAR!'],11:['DEN GIBT’S NUR','ALLE 4 JAHRE'],12:['HATTEST DU’S?']}},
 en:{W:WE,name:'GRANDPA JOE',mon:'FEBRUARY',emo:'🎂 = GOT IT · 📅 = NOPE',age:'72 YEARS',cards:{0:['72 YEARS OLD –','ONLY 18 BIRTHDAYS?'],1:['ONLY 18','PARTIES EVER'],2:['NEVER MISSED','A SINGLE ONE!'],3:['HOW IS THAT','POSSIBLE?'],4:['5 SECONDS!'],10:['BORN ON','FEBRUARY 29TH!'],11:['ONLY EVERY','4 YEARS'],12:['DID YOU GET IT?']}},
 es:{W:WS,name:'ABUELO PACO',mon:'FEBRERO',emo:'🎂 = LO SABÍA · 📅 = NO',age:'72 AÑOS',cards:{0:['72 AÑOS –','¿SOLO 18 CUMPLEAÑOS?'],1:['SOLO 18','FIESTAS'],2:['¡NUNCA FALTÓ','A NINGUNA!'],3:['¿CÓMO ES','POSIBLE?'],4:['¡5 SEGUNDOS!'],10:['¡NACIÓ EL','29 DE FEBRERO!'],11:['SOLO EXISTE','CADA 4 AÑOS'],12:['¿LO SABÍAS?']}},
 pt:{W:WP,name:'AVÔ ZÉ',mon:'FEVEREIRO',emo:'🎂 = ACERTEI · 📅 = NÃO',age:'72 ANOS',cards:{0:['72 ANOS –','SÓ 18 ANIVERSÁRIOS?'],1:['SÓ 18','FESTAS'],2:['NUNCA FALTOU','A NENHUMA!'],3:['COMO É','POSSÍVEL?'],4:['5 SEGUNDOS!'],10:['NASCEU A','29 DE FEVEREIRO!'],11:['SÓ EXISTE DE','4 EM 4 ANOS'],12:['ACERTASTE?']}},
};
const OPA={n:'',c:'#5a7d9a',hair:'bald',hc:'#d0d0d0',skin:'#f1c7a3',h:500,beard:'#e4e4e4',glasses:1};
const minicake=(x:number,y:number,p:number,s=1)=><g transform={`translate(${x} ${y}) scale(${p*s})`}>
 <rect x={-24} y={-18} width={48} height={30} rx={6} fill="#f7b2c4" stroke={N} strokeWidth={4}/><path d="M-24 -8 Q-12 2 0 -8 Q12 2 24 -8" stroke="#fff" strokeWidth={5} fill="none"/>
 <rect x={-3} y={-34} width={6} height={16} fill="#ffd166" stroke={N} strokeWidth={2}/><ellipse cx={0} cy={-40} rx={4} ry={7} fill="#ff8c42"/></g>;
const cake=(x:number,y:number,t:number)=><g transform={`translate(${x} ${y})`}>
 <ellipse cx={0} cy={6} rx={170} ry={22} fill="#fff" stroke={N} strokeWidth={6}/>
 <rect x={-130} y={-120} width={260} height={120} rx={14} fill="#f7b2c4" stroke={N} strokeWidth={7}/>
 <rect x={-130} y={-120} width={260} height={34} rx={14} fill="#fff3f6" stroke={N} strokeWidth={5}/>
 {[-90,-30,30,90].map((cx,i)=><circle key={i} cx={cx} cy={-60} r={12} fill={i%2?'#e63946':'#ffd166'} stroke={N} strokeWidth={3}/>)}
 {/* Zahlenkerzen 1 und 8 */}
 {['1','8'].map((d,i)=><g key={d} transform={`translate(${i?34:-34} -150)`}><text y={0} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={92} fill="#4ea8de" stroke={N} strokeWidth={6} paintOrder="stroke">{d}</text>
  <line x1={0} y1={-70} x2={0} y2={-88} stroke={N} strokeWidth={4}/><ellipse cx={0} cy={-100+Math.sin(t*12+i)*2} rx={9} ry={15} fill="#ff8c42" stroke="#e85d04" strokeWidth={3}/></g>)}</g>;
const Schalt:React.FC<{lang:'de'|'en'|'es'|'pt';cap?:boolean}>=({lang,cap})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;
 const sol=t>=s(10)-.05; const su=sol?eio((t-s(10)+.05)/.5):0;
 const bob=Math.sin(t*2.2)*4; const gy=cap?560:470, py=cap?632:600;
 // Kalender (Lösung): 29 Tage, 7 Spalten
 const CW=104,CX=540-3.5*CW,CY=820;
 const day29=PB(t,s(10)+.7,.45);
 const years=['2016','2020','2024','2028'];
 return <AbsoluteFill style={{background:'#ffe8c2'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   {/* Raum */}
   <rect width={1080} height={1480} fill="#ffe0b0"/>
   {[...Array(9)].map((_,i)=><rect key={'s'+i} x={i*130-20} y={0} width={56} height={1480} fill="#ffd59a" opacity={.6}/>)}
   <rect y={1480} width={1080} height={440} fill="#c98b55" stroke={N} strokeWidth={6}/>
   {[...Array(6)].map((_,i)=><line key={'f'+i} x1={0} y1={1540+i*70} x2={1080} y2={1540+i*70} stroke="#a86e3e" strokeWidth={4}/>)}
   {/* Girlande */}
   <path d={`M0 ${gy} Q270 ${gy+100} 540 ${gy+10} Q810 ${gy+100} 1080 ${gy}`} stroke={N} strokeWidth={4} fill="none"/>
   {[...Array(11)].map((_,i)=>{const x=50+i*98,y=gy+48*Math.sin((x%540)/540*Math.PI);return <path key={'g'+i} d={`M${x-30} ${y} L${x+30} ${y} L${x} ${y+56}Z`} fill={['#e63946','#ffd166','#4ea8de','#2a9d8f'][i%4]} stroke={N} strokeWidth={4}/>;})}
   {/* kleiner Wandkalender mit ? */}
   {!sol&&<g transform="translate(900 960)"><rect x={-100} y={-110} width={200} height={230} rx={16} fill="#fff" stroke={N} strokeWidth={7}/><rect x={-100} y={-110} width={200} height={60} rx={16} fill={R} stroke={N} strokeWidth={7}/><text y={-66} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#fff">{X.mon.slice(0,3)}</text><text y={70} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={120} fill={N}>?</text></g>}
   {/* Strichliste: 18 Mini-Torten */}
   {!sol&&t>=s(1)-.1&&<g>
    <rect x={40} y={py} width={720} height={250} rx={30} fill="#fff" stroke={N} strokeWidth={7} opacity={.95}/>
    {[...Array(18)].map((_,i)=>{const a=s(1)+i*Math.min(.12,(S[1].b-s(1))/20);return t>=a?<g key={'m'+i}>{minicake(100+(i%9)*66,py+90+Math.floor(i/9)*100,PB(t,a,.25))}</g>:null;})}
    {t>=s(2)-.1&&<g transform={`translate(712 ${py+125}) scale(${PB(t,s(2)-.1,.35)})`}><circle r={44} fill={G} stroke={N} strokeWidth={6}/><path d="M-20 0 L-5 16 L22 -16" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round"/></g>}
   </g>}
   {/* Tisch + Torte */}
   <rect x={500} y={1470} width={520} height={34} rx={10} fill="#8d5a2b" stroke={N} strokeWidth={6}/>
   <rect x={540} y={1500} width={26} height={180} fill="#8d5a2b" stroke={N} strokeWidth={5}/><rect x={954} y={1500} width={26} height={180} fill="#8d5a2b" stroke={N} strokeWidth={5}/>
   {cake(760,1466,t)}
   {/* Opa */}
   {fig(300,1700+bob*.3,'sj_opa',OPA,X.name,1.3,{look:6,grin:true,arm:t>=s(2)&&t<s(3)?'up':'down'})}
   <g transform={`translate(296 ${1046+bob*.3}) rotate(-8)`}><path d="M-46 0 L0 -130 L46 0Z" fill="#4ea8de" stroke={N} strokeWidth={6}/><path d="M-30 -45 L30 -45 M-18 -85 L18 -85" stroke="#ffd166" strokeWidth={10}/><circle cy={-136} r={16} fill={Y} stroke={N} strokeWidth={4}/></g>
   {/* Alters-Badge */}
   {!sol&&<g transform={`translate(300 ${1730}) rotate(-4) scale(${PB(t,.2,.35)})`}><rect x={-150} y={-44} width={300} height={88} rx={44} fill={Y} stroke={N} strokeWidth={6}/><text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={N}>{X.age}</text></g>}
   {/* Lösung: großer Kalender */}
   {sol&&<g opacity={su}>
    <rect width={1080} height={1920} fill="#1d2540" opacity={.55}/>
    <g transform={`translate(0 ${(1-su)*80})`}>
     <rect x={CX-40} y={CY-150} width={7*CW+80} height={5*CW+190} rx={30} fill="#fff" stroke={N} strokeWidth={9}/>
     <rect x={CX-40} y={CY-150} width={7*CW+80} height={110} rx={30} fill={R} stroke={N} strokeWidth={9}/>
     <text x={540} y={CY-74} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={68} fill="#fff">{X.mon}</text>
     {[...Array(28)].map((_,i)=>{const c=i%7,r=Math.floor(i/7);return <text key={'d'+i} x={CX+c*CW+CW/2} y={CY+r*CW+CW*.55} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={N} opacity={.85}>{i+1}</text>;})}
     {t>=s(10)+.7&&<g transform={`translate(${CX+CW/2} ${CY+4*CW+CW*.38}) scale(${day29})`}><circle r={52} fill={Y} stroke={G} strokeWidth={9}/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={N}>29</text>{minicake(78,8,1,.9)}</g>}
    </g>
    {t>=s(11)-.05&&<g>{years.map((yv,i)=>{const p=PB(t,s(11)+i*.22,.3);const x=180+i*240;return <g key={yv} transform={`translate(${x} 1520) scale(${p})`}><rect x={-100} y={-50} width={200} height={100} rx={22} fill="#fff" stroke={N} strokeWidth={6}/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill={N}>{yv}</text>{minicake(0,-80,1,1.1)}</g>;})}
     {[0,1,2].map(i=>t>=s(11)+.2+i*.22?<path key={'ar'+i} d={`M${290+i*240} 1520 L${350+i*240} 1520`} stroke={Y} strokeWidth={10} strokeLinecap="round"/>:null)}</g>}
   </g>}
   {vign}
   {t<s(5)-.05&&cards(t,S,Object.fromEntries(Object.entries(X.cards).filter(([k])=>+k<10)),[3])}
   {t>=s(10)-.05&&cards(t,S,Object.fromEntries(Object.entries(X.cards).filter(([k])=>+k>=10)),[10])}
   {t<s(10)-.05&&countdown(t,S,[5,6,7,8,9])}
  </svg>
  {cap&&!sol&&<Caps W={X.W} t={t}/>}
  {t>=s(13)-.1&&<div style={{position:'absolute',left:0,right:0,top:1780,textAlign:'center'}}><span style={{display:'inline-block',background:'#fff',color:N,fontFamily:FONT,fontWeight:700,fontSize:50,padding:'14px 34px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(13)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {X.emo}</span></div>}
 </AbsoluteFill>;
};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:440,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const SJ:React.FC<{lang:'de'|'en'|'es'|'pt';cap?:boolean}>=({lang,cap})=><Schalt lang={lang} cap={cap}/>;
