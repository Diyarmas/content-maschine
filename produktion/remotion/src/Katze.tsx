import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,cl,eio,PB,FONT,sents,cards,countdown,vign} from './kit';
import WD from './w_ktz_de.json'; import WE from './w_ktz_en.json'; import WS from './w_ktz_es.json'; import WP from './w_ktz_pt.json'; import WF from './w_ktz_fr.json';
// Kurzrätsel „Ohne Licht, schwarze Katze“ → es war Tag. Fair: der Himmel bleibt im Rätsel neutral grau, Nacht wird nie gezeigt.
// 17 Sätze: 0 Fahrer · 1 Laternen/Mond · 2 Katze · 3 bremst · 4 wie · 5 5 Sek · 6-10 Countdown · 11 Tag · 12 Sonne · 13 niemand Nacht · 14 hattest du · 15/16 Emoji
const L:any={
 de:{W:WD,emo:'🌞 = GEWUSST · 🌙 = NICHT',cards:{0:['OHNE LICHT, KEIN MOND –','SCHWARZE KATZE?'],1:['KEINE LATERNEN','KEIN MOND'],2:['SCHWARZE KATZE!'],4:['WIE HAT ER SIE','GESEHEN?'],5:['5 SEKUNDEN!'],11:['ES WAR MITTEN','AM TAG!'],13:['VON NACHT WAR','NIE DIE REDE!'],14:['HATTEST DU’S?']}},
 en:{W:WE,emo:'🌞 = GOT IT · 🌙 = NOPE',cards:{0:['NO HEADLIGHTS, NO MOON –','BLACK CAT?'],1:['NO STREETLIGHTS','NO MOON'],2:['BLACK CAT!'],4:['HOW DID','HE SEE IT?'],5:['5 SECONDS!'],11:['IT WAS THE MIDDLE','OF THE DAY!'],13:['NOBODY SAID','IT WAS NIGHT!'],14:['DID YOU GET IT?']}},
 es:{W:WS,emo:'🌞 = LO SABÍA · 🌙 = NO',cards:{0:['SIN FAROS, SIN LUNA –','¿GATO NEGRO?'],1:['SIN FAROLAS','SIN LUNA'],2:['¡GATO NEGRO!'],4:['¿CÓMO','LO VIO?'],5:['¡5 SEGUNDOS!'],11:['¡ERA','PLENO DÍA!'],13:['NADIE DIJO QUE','FUERA DE NOCHE'],14:['¿LO SABÍAS?']}},
 pt:{W:WP,emo:'🌞 = ACERTEI · 🌙 = NÃO',cards:{0:['SEM FARÓIS, SEM LUA –','GATO PRETO?'],1:['SEM CANDEEIROS','SEM LUA'],2:['GATO PRETO!'],4:['COMO É QUE','O VIU?'],5:['5 SEGUNDOS!'],11:['ERA','DE DIA!'],13:['NINGUÉM DISSE QUE','ERA DE NOITE'],14:['ACERTASTE?']}},
 fr:{W:WF,emo:'🌞 = TROUVÉ · 🌙 = RATÉ',cards:{0:['SANS PHARES, SANS LUNE –','UN CHAT NOIR ?'],1:['PAS DE LAMPADAIRES','PAS DE LUNE'],2:['UN CHAT NOIR !'],4:['COMMENT','L’A-T-IL VU ?'],5:['5 SECONDES !'],11:['C’ÉTAIT EN','PLEIN JOUR !'],13:['PERSONNE N’A DIT','QU’IL FAISAIT NUIT'],14:['TU AVAIS TROUVÉ ?']}},
};
const lerp=(a:number,b:number,u:number)=>a+(b-a)*u;
const RY=1360; // Straßenmitte
const car=(x:number,lamp:boolean,shake:number)=><g transform={`translate(${x} ${RY-10+shake}) scale(1.4)`}>
 <ellipse cx={0} cy={60} rx={190} ry={18} fill="#000" opacity={.25}/>
 <path d="M-190 30 L-190 -30 Q-180 -60 -120 -64 L-80 -130 Q-60 -150 -20 -150 L70 -150 Q100 -150 120 -120 L150 -64 Q200 -60 200 -20 L200 30Z" fill="#e63946" stroke={N} strokeWidth={8} strokeLinejoin="round"/>
 <path d="M-66 -124 L-30 -124 L-30 -70 L-104 -70Z M-14 -124 L80 -124 Q96 -124 106 -104 L124 -70 L-14 -70Z" fill="#cfe8f5" stroke={N} strokeWidth={6} strokeLinejoin="round"/>
 <circle cx={-20} cy={-96} r={22} fill="#f1c7a3" stroke={N} strokeWidth={5}/><path d="M-42 -104 Q-20 -128 2 -104" fill="#4a3728"/>
 <rect x={176} y={-40} width={30} height={24} rx={6} fill={lamp?'#fff3b0':'#9aa3ad'} stroke={N} strokeWidth={5}/>
 {[-110,110].map(wx=><g key={wx}><circle cx={wx} cy={34} r={44} fill="#2b2b2b" stroke={N} strokeWidth={7}/><circle cx={wx} cy={34} r={18} fill="#cfd6dc"/></g>)}</g>;
const cat=(x:number,y:number,t:number,walk:boolean)=>{const st=walk?Math.sin(t*14)*10:0;return <g transform={`translate(${x} ${y}) scale(1.3)`}>
 <path d="M60 -10 Q110 -40 96 -90" stroke="#111" strokeWidth={14} fill="none" strokeLinecap="round"/>
 <ellipse cx={0} cy={-30} rx={70} ry={38} fill="#111" stroke={N} strokeWidth={5}/>
 {[-40,-14,18,44].map((lx,i)=><rect key={i} x={lx-7} y={-6} width={14} height={40+(i%2?st:-st)*.5} rx={7} fill="#111"/>)}
 <circle cx={-70} cy={-56} r={34} fill="#111" stroke={N} strokeWidth={5}/><path d="M-96 -80 L-92 -110 L-74 -86Z M-66 -88 L-52 -112 L-46 -82Z" fill="#111" stroke={N} strokeWidth={4}/>
 <ellipse cx={-82} cy={-58} rx={8} ry={10} fill="#ffd166"/><ellipse cx={-58} cy={-58} rx={8} ry={10} fill="#ffd166"/><ellipse cx={-82} cy={-58} rx={3} ry={8} fill="#111"/><ellipse cx={-58} cy={-58} rx={3} ry={8} fill="#111"/></g>;};
const icon=(x:number,y:number,p:number,kind:'lamp'|'moon')=><g transform={`translate(${x} ${y}) scale(${p})`}><circle r={86} fill="#fff" stroke={N} strokeWidth={8}/>
 {kind==='lamp'?<g><rect x={-6} y={-40} width={12} height={90} fill={N}/><path d="M-6 -40 Q-6 -60 20 -60 L34 -60" stroke={N} strokeWidth={10} fill="none"/><path d="M22 -60 L46 -60 L40 -44 L28 -44Z" fill="#ffd166" stroke={N} strokeWidth={4}/></g>
  :<path d="M10 -48 A52 52 0 1 0 40 30 A40 40 0 1 1 10 -48Z" fill="#ffd166" stroke={N} strokeWidth={5}/>}
 <path d="M-60 -60 L60 60" stroke={R} strokeWidth={16} strokeLinecap="round"/></g>;
const Katze:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;
 const day=t>=s(11)?eio((t-s(11))/.7):0;
 const cx=t<s(3)?lerp(60,300,eio(t/Math.max(1,s(3)))):lerp(300,380,eio((t-s(3))/.5));
 const brake=t>=s(3)&&t<s(3)+.6;
 const catY=t<s(2)?1180:lerp(1180,RY+40,eio((t-s(2))/Math.max(.8,S[2].b-s(2))));
 const catOn=t>=s(2)-.1;
 return <AbsoluteFill style={{background:'#9aa3ad'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs><linearGradient id="ktday" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fb3ff"/><stop offset="1" stopColor="#d9f1ff"/></linearGradient></defs>
   <rect width={1080} height={1150} fill="#a3abb5"/>
   <rect width={1080} height={1150} fill="url(#ktday)" opacity={day}/>
   {/* Wolkendecke (neutral, verdeckt den Himmel) */}
   {[...Array(7)].map((_,i)=><ellipse key={'w'+i} cx={i*170+lerp(0,(i%2?1:-1)*600,day)} cy={560+(i%3)*90} rx={210} ry={110} fill="#c3c9d1" opacity={1-day}/>)}
   {day>0&&<g transform={`translate(800 ${lerp(900,430,day)})`}>{[...Array(12)].map((_,i)=><line key={i} x1={0} y1={-120} x2={0} y2={-165} stroke="#ffb703" strokeWidth={12} strokeLinecap="round" transform={`rotate(${i*30+t*20})`}/>)}<circle r={96} fill="#ffd166" stroke="#f4a261" strokeWidth={10}/></g>}
   {/* Hügel + Felder */}
   <path d="M0 1150 Q270 1040 540 1120 T1080 1100 V1260 H0Z" fill={day>.5?'#6fbf5f':'#8a9a7e'} stroke={N} strokeWidth={6}/>
   <rect x={0} y={1250} width={1080} height={30} fill="#7d8b70"/>
   {/* Straße */}
   <rect x={0} y={RY-90} width={1080} height={190} fill="#4a4f57" stroke={N} strokeWidth={6}/>
   {[...Array(8)].map((_,i)=><rect key={'d'+i} x={i*150+20} y={RY-6} width={90} height={14} rx={5} fill="#f1f1f1"/>)}
   <rect x={0} y={RY+100} width={1080} height={820} fill={day>.5?'#7cc36b':'#8f9a85'}/>
   {[[160,1600],[420,1700],[760,1620],[950,1760],[260,1830]].map(([x,y],i)=><g key={'b'+i}><circle cx={x} cy={y} r={46} fill={day>.5?'#4f9d5b':'#6b7a66'} stroke={N} strokeWidth={5}/><circle cx={x+40} cy={y+10} r={36} fill={day>.5?'#4f9d5b':'#6b7a66'} stroke={N} strokeWidth={5}/></g>)}
   {/* Bremsspuren */}
   {t>=s(3)&&<path d={`M${cx-420} ${RY+86} L${cx-180} ${RY+86} M${cx-420} ${RY+74} L${cx-180} ${RY+74}`} stroke="#222" strokeWidth={8} opacity={.6} strokeLinecap="round"/>}
   {car(cx,false,brake?Math.sin(t*60)*3:0)}
   {catOn&&cat(860,catY,t,t<S[2].b)}
   {t>=s(3)&&t<s(4)+.3&&<g transform={`translate(${cx+300} ${RY-260}) scale(${PB(t,s(3),.3)})`}><path d="M0 -60 L18 -18 L62 -18 L26 8 L40 52 L0 26 L-40 52 L-26 8 L-62 -18 L-18 -18Z" fill={Y} stroke={N} strokeWidth={6}/></g>}
   {t>=s(1)&&t<s(2)+.2&&<g>{icon(330,880,PB(t,s(1),.35),'lamp')}{icon(750,880,PB(t,s(1)+.3,.35),'moon')}</g>}
   {vign}
   {t<s(6)-.05&&cards(t,S,Object.fromEntries(Object.entries(X.cards).filter(([k])=>+k<11)),[4])}
   {t>=s(11)&&cards(t,S,Object.fromEntries(Object.entries(X.cards).filter(([k])=>+k>=11)),[11])}
   {t<s(11)-.05&&countdown(t,S,[6,7,8,9,10])}
  </svg>
  {cap&&<Caps W={X.W} t={t}/>}
  {t>=s(15)-.1&&<div style={{position:'absolute',left:0,right:0,top:1760,textAlign:'center'}}><span style={{display:'inline-block',background:'#fff',color:N,fontFamily:FONT,fontWeight:700,fontSize:50,padding:'14px 34px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(15)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {X.emo}</span></div>}
 </AbsoluteFill>;
};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:520,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const KTZ:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Katze lang={lang} cap={cap}/>;
