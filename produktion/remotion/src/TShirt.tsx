import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,cl,eio,PB,FONT,sents,cards,countdown,vign,fig,cam,flash,num} from './kit';
import WD from './w_tsh_de.json'; import WE from './w_tsh_en.json'; import WS from './w_tsh_es.json'; import WP from './w_tsh_pt.json'; import WF from './w_tsh_fr.json';
// Viral-Nachbau „Wie viele Löcher hat ein T-Shirt?“ → topologisch 3 (unten aufziehen, flach legen = Scheibe mit 3 Löchern).
// 16 Sätze: 0 Frage · 1 die meisten: vier · 2 Kragen/Ärmel/unten · 3 Mathematiker · 4 5 Sek · 5-9 Countdown · 10 Drei · 11 aufziehen · 12 Scheibe 3 Löcher · 13 Kragen+Ärmel · 14 Team · 15 Kommentare
const L:any={
 de:{W:WD,name:'PROF. AYŞE',emo:'3️⃣ TEAM DREI · 4️⃣ TEAM VIER',rim:'RAND',cards:{0:['WIE VIELE','LÖCHER?'],1:['DIE MEISTEN: 4'],3:['MATHEMATIKER:','„FALSCH!“'],4:['5 SEKUNDEN!'],10:['DREI!'],11:['UNTEN','AUFZIEHEN …'],12:['NUR NOCH','3 LÖCHER']}},
 en:{W:WE,name:'PROF. AYSHA',emo:'3️⃣ TEAM THREE · 4️⃣ TEAM FOUR',rim:'EDGE',cards:{0:['HOW MANY','HOLES?'],1:['MOST SAY: 4'],3:['MATHEMATICIANS:','“WRONG!”'],4:['5 SECONDS!'],10:['THREE!'],11:['STRETCH','THE BOTTOM …'],12:['ONLY','3 HOLES']}},
 es:{W:WS,name:'PROF. AYŞE',emo:'3️⃣ EQUIPO TRES · 4️⃣ EQUIPO CUATRO',rim:'BORDE',cards:{0:['¿CUÁNTOS','AGUJEROS?'],1:['CASI TODOS: 4'],3:['MATEMÁTICOS:','«¡FALSO!»'],4:['¡5 SEGUNDOS!'],10:['¡TRES!'],11:['ESTIRA','EL DE ABAJO …'],12:['SOLO','3 AGUJEROS']}},
 pt:{W:WP,name:'PROF. AYŞE',emo:'3️⃣ EQUIPA TRÊS · 4️⃣ EQUIPA QUATRO',rim:'BORDA',cards:{0:['QUANTOS','BURACOS?'],1:['QUASE TODOS: 4'],3:['MATEMÁTICOS:','«ERRADO!»'],4:['5 SEGUNDOS!'],10:['TRÊS!'],11:['ESTICA','O DE BAIXO …'],12:['SÓ','3 BURACOS']}},
 fr:{W:WF,name:'PROF. AYŞE',emo:'3️⃣ ÉQUIPE TROIS · 4️⃣ ÉQUIPE QUATRE',rim:'BORD',cards:{0:['COMBIEN','DE TROUS ?'],1:['PRESQUE TOUS : 4'],3:['LES MATHS :','« FAUX ! »'],4:['5 SECONDES !'],10:['TROIS !'],11:['ÉTIRE','LE BAS …'],12:['PLUS QUE','3 TROUS']}},
};
const PROF={n:'',c:'#7b2cbf',hair:'bun',hc:'#3b2a20',skin:'#d9a57a',h:470,glasses:1};
const SHIRT='M380 640 L250 690 L120 860 L230 945 L300 880 L300 1300 L780 1300 L780 880 L850 945 L960 860 L830 690 L700 640 Q540 740 380 640 Z';
const HOLES:[number,number][]=[[540,690],[175,902],[905,902],[540,1300]];
const DH:[number,number,number,number][]=[[540,880,78,44],[380,1060,62,42],[700,1060,62,42]];
const TS:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;
 const dur=S[S.length-1].b+1;
 const sol=t>=s(10)-.05; const mu=t>=s(11)?eio((t-s(11)-.2)/1.5):0;
 const bob=Math.sin(t*2)*6;
 const mk=(i:number)=>{const a=i<3?s(2)+i*Math.max(.25,(S[2].b-s(2))/3):S[2].b-.15;return t>=a&&!sol?PB(t,a,.3):0;};
 return <AbsoluteFill style={{background:'#cdeee0'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <g transform={cam(t,dur,s(10))}>
   <rect width={1080} height={1920} fill="#cdeee0"/>
   {[...Array(12)].map((_,i)=><circle key={'d'+i} cx={(i*233)%1080} cy={520+((i*347)%1300)} r={14} fill="#fff" opacity={.5}/>)}
   {/* Wäscheleine */}
   <path d="M0 560 Q540 640 1080 560" stroke={N} strokeWidth={5} fill="none" opacity={1-mu}/>
   {[400,680].map(x=><rect key={x} x={x-10} y={585} width={20} height={60} rx={5} fill="#e9c46a" stroke={N} strokeWidth={4} opacity={1-mu}/>)}
   {/* T-Shirt */}
   <g opacity={1-mu} transform={`translate(540 ${1000+bob}) scale(${1+mu*.4} ${1-mu*.6}) translate(-540 -1000)`}>
    <path d={SHIRT} fill="#e63946" stroke={N} strokeWidth={9} strokeLinejoin="round"/>
    <path d="M380 640 Q540 740 700 640" stroke={N} strokeWidth={9} fill="none"/>
    <path d="M410 652 Q540 712 670 652" stroke="#fff" strokeWidth={8} fill="none" opacity={.5}/>
    <path d="M300 1260 L780 1260" stroke="#b5202e" strokeWidth={6}/>
    <path d="M240 900 L290 860 M840 900 L790 860" stroke="#b5202e" strokeWidth={6}/>
    <text x={540} y={1080} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={150} fill="#fff" opacity={.9}>?</text>
   </g>
   {/* Pfeile beim Aufziehen */}
   {t>=s(11)&&mu<1&&[-1,1].map(d=><g key={d} opacity={1-mu}><path d={`M${540+d*200} 1330 L${540+d*(320+mu*120)} 1400`} stroke={Y} strokeWidth={14} strokeLinecap="round"/><path d={`M${540+d*(320+mu*120)} 1400 l${-d*34} -6 l${d*10} -30z`} fill={Y} stroke={N} strokeWidth={4}/></g>)}
   {/* Lösungs-Scheibe */}
   {mu>0&&<g opacity={mu} transform={`translate(540 980) scale(${.55+.45*mu}) translate(-540 -980)`}>
    <circle cx={540} cy={980} r={430} fill="#e63946" stroke={N} strokeWidth={10}/>
    <circle cx={540} cy={980} r={400} fill="none" stroke="#b5202e" strokeWidth={6} strokeDasharray="20 14"/>
    {DH.map(([x,y,rx,ry],i)=><g key={i}><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#cdeee0" stroke={N} strokeWidth={8}/>
     {t>=s(12)+.3+i*.25&&<g transform={`translate(${x} ${y-ry-56}) scale(${PB(t,s(12)+.3+i*.25,.3)})`}>{num(0,0,i+1,true,40)}</g>}</g>)}
    {t>=s(13)&&<g transform={`translate(540 1450) scale(${PB(t,s(13),.35)})`}><rect x={-120} y={-40} width={240} height={80} rx={20} fill="#fff" stroke={N} strokeWidth={6}/><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={N}>{X.rim}</text><path d="M0 -40 L0 -90" stroke={N} strokeWidth={6}/></g>}
   </g>}
   {/* Loch-Markierungen 1-4 */}
   {HOLES.map(([x,y],i)=>{const p=mk(i);return p>0?<g key={'h'+i} transform={`translate(${x} ${y+bob+(i===3?60:0)}) scale(${p})`}><circle r={58} fill="none" stroke={Y} strokeWidth={10}/>{num(0,i===3?0:-96,i+1,false,40)}</g>:null;})}
   {t>=S[2].b&&!sol&&<g transform={`translate(860 1250) rotate(8) scale(${PB(t,S[2].b,.35)})`}><rect x={-90} y={-60} width={180} height={120} rx={24} fill={Y} stroke={N} strokeWidth={7}/><text y={36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={96} fill={N}>4?</text></g>}
   {/* Professorin */}
   {t>=s(3)-.1&&<g opacity={cl((t-s(3)+.1)/.3)}>{fig(170,1860+bob*.2,'tsh_prof',PROF,X.name,.95,{look:8,grin:sol,shifty:!sol,arm:t>=s(3)&&t<s(4)+.5?'up':'down'})}</g>}
   </g>
   {flash(t,s(10))}
   {vign}
   {t<s(5)-.05&&cards(t,S,Object.fromEntries(Object.entries(X.cards).filter(([k])=>+k<5)),[0])}
   {t>=s(10)-.05&&t<s(14)&&cards(t,S,Object.fromEntries(Object.entries(X.cards).filter(([k])=>+k>=10)),[10])}
   {t<s(10)-.05&&countdown(t,S,[5,6,7,8,9])}
  </svg>
  {cap&&!sol&&<Caps W={X.W} t={t}/>}
  {t>=s(14)-.1&&<div style={{position:'absolute',left:0,right:0,top:300,textAlign:'center'}}><span style={{display:'inline-block',background:'#fff',color:N,fontFamily:FONT,fontWeight:700,fontSize:52,padding:'16px 36px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(14)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {X.emo}</span></div>}
 </AbsoluteFill>;
};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:1520,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const TSH:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><TS lang={lang} cap={cap}/>;
