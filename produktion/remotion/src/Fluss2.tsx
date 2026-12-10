import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,cl,eio,PB,FONT,sents,cards,countdown,vign} from './kit';
import {Hiker} from './BrueckeArt';
import WD from './w_fl2_de.json'; import WE from './w_fl2_en.json'; import WS from './w_fl2_es.json'; import WP from './w_fl2_pt.json'; import WF from './w_fl2_fr.json';
// NEUAUFLAGE Wolf/Ziege/Kohl als Kurzrätsel: Opa (wie Lichterkette) bringt Fuchs, Gans, Körnersack über den Fluss.
// 16 Sätze: 0 Frage · 1 Boot Platz: · 2 Fuchs/Gans/Sack · 3 Fuchs frisst Gans · 4 Gans frisst Körner · 5 Kommentare · 6-8 Countdown
// 9 Gans rüber · 10 Fuchs rüber + Gans zurück · 11 Körner rüber · 12 Gans rüber · 13 alle drüben · 14 Trick? · 15 tippe doppelt
const L:any={
 de:{cap1:'OPA + 1',W:WD,sol:'LÖSUNG',cards:{0:['WIE KOMMEN','ALLE RÜBER?'],1:['IM BOOT: OPA','+ NUR EINE SACHE'],3:['FUCHS FRISST','DIE GANS!'],4:['GANS FRISST','DIE KÖRNER!'],5:['DEINE LÖSUNG IN','DIE KOMMENTARE!'],9:['1. GANS RÜBER'],10:['2. FUCHS RÜBER –','GANS ZURÜCK!'],11:['3. KÖRNER RÜBER'],12:['4. GANS RÜBER'],13:['ALLE DRÜBEN!'],14:['HATTEST DU','DEN TRICK?']},emo:'GEDRÜCKT HALTEN → EMOJI'},
 en:{cap1:'GRANDPA + 1',W:WE,sol:'SOLUTION',cards:{0:['HOW DO ALL THREE','GET ACROSS?'],1:['BOAT: GRANDPA','+ ONLY ONE THING'],3:['FOX EATS','THE GOOSE!'],4:['GOOSE EATS','THE GRAIN!'],5:['COMMENT YOUR','ANSWER!'],9:['1. GOOSE ACROSS'],10:['2. FOX ACROSS –','GOOSE BACK!'],11:['3. GRAIN ACROSS'],12:['4. GOOSE ACROSS'],13:['EVERYONE MADE IT!'],14:['DID YOU GET','THE TRICK?']},emo:'PRESS & HOLD → EMOJI'},
 es:{cap1:'ABUELO + 1',W:WS,sol:'SOLUCIÓN',cards:{0:['¿CÓMO CRUZAN','LOS TRES?'],1:['BARCA: ABUELO','+ UNA SOLA COSA'],3:['¡EL ZORRO SE','COME EL GANSO!'],4:['¡EL GANSO SE','COME EL MAÍZ!'],5:['¡ESCRIBE TU','SOLUCIÓN!'],9:['1. CRUZA EL GANSO'],10:['2. CRUZA EL ZORRO,','¡GANSO DE VUELTA!'],11:['3. CRUZA EL MAÍZ'],12:['4. CRUZA EL GANSO'],13:['¡TODOS CRUZARON!'],14:['¿PILLASTE','EL TRUCO?']},emo:'MANTÉN PULSADO → EMOJI'},
 pt:{cap1:'AVÔ + 1',W:WP,sol:'SOLUÇÃO',cards:{0:['COMO PASSAM','OS TRÊS?'],1:['BARCO: AVÔ','+ SÓ UMA COISA'],3:['A RAPOSA COME','O GANSO!'],4:['O GANSO COME','O MILHO!'],5:['ESCREVE A TUA','SOLUÇÃO!'],9:['1. PASSA O GANSO'],10:['2. PASSA A RAPOSA,','GANSO DE VOLTA!'],11:['3. PASSA O MILHO'],12:['4. PASSA O GANSO'],13:['TODOS PASSARAM!'],14:['APANHASTE','O TRUQUE?']},emo:'SEGURA → EMOJI'},
 fr:{cap1:'PAPI + 1',W:WF,sol:'SOLUTION',cards:{0:['COMMENT PASSER','LES TROIS ?'],1:['BARQUE : PAPI','+ UNE SEULE CHOSE'],3:['LE RENARD MANGE',"L'OIE !"],4:["L'OIE MANGE",'LES GRAINS !'],5:['ÉCRIS TA','SOLUTION !'],9:["1. L'OIE TRAVERSE"],10:['2. LE RENARD PASSE,',"L'OIE REVIENT !"],11:['3. LES GRAINS PASSENT'],12:["4. L'OIE TRAVERSE"],13:['TOUT LE MONDE','EST PASSÉ !'],14:['TU AVAIS','LE TRUC ?']},emo:'RESTE APPUYÉ → EMOJI'},
};
const OPA={jacket:'#c0392b',jacketD:'#8e2a20',hat:'beanie' as const,hatC:'#2f7d4f',hair:'#d8d8d8',glasses:true,skin:'#f1c29c'};
const TY=700,BY=1380,BX=540,DOCKN=BY-10,DOCKF=TY+70,D=.85;
// ---------- Figuren ----------
const Fox:React.FC<{x:number;y:number;s?:number;f?:number;t:number}>=({x,y,s=1,f=1,t})=><g transform={`translate(${x} ${y}) scale(${s*f} ${s})`}>
 <ellipse cx={0} cy={6} rx={70} ry={12} fill="#000" opacity={.2}/>
 <path d={`M-58 -30 Q-120 ${-70+6*Math.sin(t*3)} -110 -110 Q-80 -70 -40 -50Z`} fill="#e8772e" stroke={N} strokeWidth={5}/><path d="M-110 -110 Q-118 -92 -98 -86 Q-104 -100 -110 -110Z" fill="#fff"/>
 <ellipse cx={0} cy={-42} rx={60} ry={36} fill="#e8772e" stroke={N} strokeWidth={5}/>
 <rect x={-38} y={-14} width={14} height={20} rx={5} fill="#3b2a20"/><rect x={26} y={-14} width={14} height={20} rx={5} fill="#3b2a20"/>
 <path d="M40 -70 L96 -60 L60 -30 Z" fill="#e8772e" stroke={N} strokeWidth={5} strokeLinejoin="round"/>
 <circle cx={55} cy={-78} r={32} fill="#e8772e" stroke={N} strokeWidth={5}/><path d="M38 -100 L44 -128 L60 -104Z M62 -106 L80 -128 L80 -98Z" fill="#e8772e" stroke={N} strokeWidth={4} strokeLinejoin="round"/>
 <path d="M60 -64 L98 -66 L72 -52Z" fill="#fff" stroke={N} strokeWidth={3}/><circle cx={98} cy={-66} r={6} fill={N}/><circle cx={62} cy={-84} r={5} fill={N}/>
</g>;
const Goose:React.FC<{x:number;y:number;s?:number;f?:number;t:number}>=({x,y,s=1,f=1,t})=><g transform={`translate(${x} ${y}) scale(${s*f} ${s})`}>
 <ellipse cx={0} cy={6} rx={60} ry={11} fill="#000" opacity={.2}/>
 <path d="M14 0 L14 -20 M-10 0 L-10 -20" stroke="#f08c00" strokeWidth={8}/>
 <path d="M-62 -50 Q-70 -90 -20 -84 Q40 -88 50 -50 Q40 -18 -10 -18 Q-60 -18 -62 -50Z" fill="#fafafa" stroke={N} strokeWidth={5}/>
 <path d="M-40 -64 Q-10 -48 20 -62" stroke="#cfd6de" strokeWidth={6} fill="none"/>
 <path d={`M34 -72 Q${50+3*Math.sin(t*4)} -130 44 -150`} stroke={N} strokeWidth={26} fill="none" strokeLinecap="round"/><path d={`M34 -72 Q${50+3*Math.sin(t*4)} -130 44 -150`} stroke="#fafafa" strokeWidth={16} fill="none" strokeLinecap="round"/>
 <circle cx={44} cy={-156} r={20} fill="#fafafa" stroke={N} strokeWidth={5}/><path d="M60 -160 L86 -152 L60 -146Z" fill="#f08c00" stroke={N} strokeWidth={4}/><circle cx={50} cy={-162} r={4} fill={N}/>
</g>;
const Sack:React.FC<{x:number;y:number;s?:number}>=({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <ellipse cx={0} cy={6} rx={52} ry={10} fill="#000" opacity={.2}/>
 <path d="M-48 0 Q-62 -60 -30 -96 L30 -96 Q62 -60 48 0Z" fill="#d9b779" stroke={N} strokeWidth={5}/>
 <path d="M-30 -96 Q0 -86 30 -96 L22 -112 Q0 -104 -22 -112Z" fill="#c9a25e" stroke={N} strokeWidth={4}/>
 <path d="M-22 -112 Q-14 -138 0 -126 Q14 -138 22 -112" fill="#e9c46a" stroke={N} strokeWidth={4}/>
 <path d="M0 -70 L0 -20 M0 -60 L-14 -68 M0 -50 L14 -58 M0 -40 L-14 -48 M0 -30 L14 -38" stroke="#8a6a2a" strokeWidth={5} strokeLinecap="round"/>
</g>;
const Boat:React.FC<{x:number;y:number}>=({x,y})=><g transform={`translate(${x} ${y})`}>
 <ellipse cx={0} cy={30} rx={210} ry={22} fill="#0d2a44" opacity={.35}/>
 <path d="M-200 -30 L200 -30 Q180 30 120 40 L-120 40 Q-180 30 -200 -30Z" fill="#8a5a36" stroke={N} strokeWidth={7} strokeLinejoin="round"/>
 <path d="M-188 -10 L188 -10" stroke="#6b4226" strokeWidth={6}/><rect x={-206} y={-40} width={412} height={16} rx={8} fill="#a0693d" stroke={N} strokeWidth={5}/>
</g>;
type Trip={who:string|null;from:'N'|'F';a:number};
const Fluss2:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;
 // Fahrten-Warteschlange (Ton führt, Boot folgt ohne Überlappung)
 const want:[string|null,'N'|'F',number][]=[['goose','N',s(9)],[null,'F',s(9)+D+.15],['fox','N',s(10)],['goose','F',s(10)+D+.15],['grain','N',s(11)],[null,'F',s(11)+D+.15],['goose','N',s(12)]];
 const trips:Trip[]=[];let free=0;for(const [w,fr,a] of want){const st=Math.max(a,free);trips.push({who:w,from:fr,a:st});free=st+D+.12;}
 // Zustand
 const side:any={fox:'N',goose:'N',grain:'N'};let boatSide:'N'|'F'='N';let moving:Trip|null=null;let u=0;
 for(const tr of trips){if(t>=tr.a+D){if(tr.who)side[tr.who]=tr.from==='N'?'F':'N';boatSide=tr.from==='N'?'F':'N';}else if(t>=tr.a){moving=tr;u=eio((t-tr.a)/D);break;}else break;}
 const yN=DOCKN,yF=DOCKF;
 const by=moving?(moving.from==='N'?yN+(yF-yN)*u:yF+(yN-yF)*u):(boatSide==='N'?yN:yF);
 const bs=1-.28*((by-yN)/(yF-yN)); // Perspektive: weiter weg = kleiner
 const NP:any={fox:200,goose:880,grain:390},FP:any={fox:240,goose:820,grain:400};
 const done=t>=s(13);
 const warn3=t>=s(3)&&t<s(4),warn4=t>=s(4)&&t<s(5);
 const item=(k:string)=>{const sc=k==='grain'?1:1;
   if(moving&&moving.who===k){return {x:BX+(k==='fox'?-90:k==='goose'?95:-95),y:by-20,s:.85*bs,board:true};}
   if(side[k]==='N')return {x:NP[k],y:BY+230,s:1.4,board:false};
   return {x:FP[k],y:TY+10,s:.78,board:false};};
 const wave=(y:number,k:number,amp:number)=>{let d='';for(let x=-40;x<=1120;x+=20){const yy=y+amp*Math.sin(x/70+t*2.2+k);d+=(x===-40?'M':'L')+x+' '+yy.toFixed(1)+' ';}return <path key={'w'+k} d={d} stroke="#d6f0ff" strokeWidth={6} fill="none" opacity={.5} strokeLinecap="round"/>;};
 const draw=(k:string)=>{const p=item(k);const fl=p.x>BX?-1:1;
   return k==='fox'?<Fox key={k} x={p.x} y={p.y} s={p.s} f={fl} t={t}/>:k==='goose'?<Goose key={k} x={p.x} y={p.y} s={p.s} f={fl} t={t}/>:<Sack key={k} x={p.x} y={p.y} s={p.s}/>;};
 const order=['fox','goose','grain'].sort((a,b)=>item(a).y-item(b).y);
 const xmark=(x:number,y:number,a:number)=><g transform={`translate(${x} ${y}) scale(${PB(t,a,.3)})`}><circle r={58} fill={R} stroke={N} strokeWidth={7}/><path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke="#fff" strokeWidth={14} strokeLinecap="round"/></g>;
 return <AbsoluteFill style={{background:'#1b2a4a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d2b53"/><stop offset="1" stopColor="#5b6fa8"/></linearGradient>
    <linearGradient id="friv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c6e9e"/><stop offset="1" stopColor="#1f4f7a"/></linearGradient>
   </defs>
   <rect width={1080} height={1920} fill="url(#fsky)"/>
   {[...Array(22)].map((_,i)=><circle key={'st'+i} cx={(i*197)%1080} cy={60+((i*131)%420)} r={i%3?3:5} fill="#fff" opacity={.5+.4*Math.sin(t*1.3+i)}/>)}
   <circle cx={900} cy={200} r={60} fill="#fdf3c4" opacity={.9}/>
   <path d={`M-20 ${TY-110} Q200 ${TY-250} 420 ${TY-140} Q640 ${TY-50} 820 ${TY-190} Q960 ${TY-270} 1100 ${TY-150} L1100 ${TY} L-20 ${TY}Z`} fill="#e9eef7" stroke={N} strokeWidth={6}/>
   {[[120,TY-40],[960,TY-60]].map(([x,y],i)=><g key={'ft'+i} transform={`translate(${x} ${y}) scale(.55)`}><rect x={-18} y={-50} width={36} height={50} fill="#6b4226" stroke={N} strokeWidth={6}/>{[[0,-300,90],[0,-220,115],[0,-140,140]].map(([cx,cy,w],j)=><path key={j} d={`M${-w} ${cy+100} L0 ${cy-10} L${w} ${cy+100}Z`} fill={['#2f7d4f','#2a6f45','#245f3c'][j]} stroke={N} strokeWidth={8} strokeLinejoin="round"/>)}</g>)}
   <rect x={-20} y={TY-30} width={1120} height={60} fill="#f4f7fc" stroke={N} strokeWidth={6}/>
   <rect x={-20} y={TY+30} width={1120} height={BY-TY-50} fill="url(#friv)"/>
   {[0,1,2,3,4,5,6].map(k=>wave(TY+90+k*88,k*1.7,9))}
   <rect x={BX-60} y={TY+20} width={120} height={40} fill="#8a5a36" stroke={N} strokeWidth={5}/>
   <path d={`M-20 ${BY-20} L1100 ${BY-20} L1100 1920 L-20 1920Z`} fill="#f4f7fc" stroke={N} strokeWidth={6}/>
   <rect x={BX-90} y={BY-40} width={180} height={60} fill="#8a5a36" stroke={N} strokeWidth={6}/>
   {[...Array(12)].map((_,i)=><ellipse key={'sn'+i} cx={(i*167+60)%1080} cy={BY+260+((i*97)%300)} rx={26} ry={8} fill="#dde6f3"/>)}
   {/* Gefahr-Hinweise im Setup */}
   {warn3&&<g>{xmark(BX,BY+70,s(3)+.3)}<path d={`M${NP.fox+80} ${BY+120} Q${(NP.fox+NP.goose)/2} ${BY+40} ${NP.goose-80} ${BY+120}`} stroke={R} strokeWidth={8} strokeDasharray="18 12" fill="none" opacity={PB(t,s(3),.4)}/></g>}
   {warn4&&<g>{xmark(BX,BY+70,s(4)+.3)}<path d={`M${NP.goose-60} ${BY+140} Q${(NP.grain+NP.goose)/2} ${BY+20} ${NP.grain+60} ${BY+140}`} stroke={R} strokeWidth={8} strokeDasharray="18 12" fill="none" opacity={PB(t,s(4),.4)}/></g>}
   {/* Boot + Opa */}
   <g transform={`translate(${BX} ${by}) scale(${bs}) translate(${-BX} ${-by})`}>
    <g transform={`translate(${BX+10} ${by-10}) scale(.7) translate(${-(BX+10)} ${-(by-10)})`}><Hiker x={BX+10} y={by-10} {...OPA} step={0} face={moving?(moving.from==='N'?0:0):8}/></g>
    <Boat x={BX} y={by}/>
   </g>
   {order.map(draw)}
   {/* Kapazitäts-Hinweis */}
   {t>=s(1)&&t<s(3)&&<g transform={`translate(${BX} ${BY-170}) scale(${PB(t,s(1)+.2,.35)})`}><rect x={-(X.cap1.length*16+40)} y={-44} width={X.cap1.length*32+80} height={88} rx={44} fill={Y} stroke={N} strokeWidth={6}/><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={N}>{X.cap1}</text></g>}
   {/* Fahrt-Zähler in der Lösung */}
   {t>=s(9)&&!done&&<g transform="translate(900 1040)"><rect x={-110} y={-46} width={220} height={92} rx={46} fill="#2f9e44" stroke={N} strokeWidth={6}/><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill="#fff">⛵ {Math.min(7,trips.filter(x=>t>=x.a).length)}/7</text></g>}
   {/* Gans zurück: Pfeil-Highlight */}
   {moving&&moving.who==='goose'&&moving.from==='F'&&<g transform={`translate(${BX+230} ${by-60})`}><path d="M0 -50 L0 40 M-26 14 L0 44 L26 14" stroke={Y} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>}
   {/* Feier */}
   {done&&[...Array(18)].map((_,i)=>{const a=t-s(13);const x=(i*61)%1080,y=TY-200+((a*420+i*53)%500);return <rect key={'cf'+i} x={x} y={y} width={16} height={26} rx={4} fill={[R,Y,'#4cc9f0','#2f9e44'][i%4]} transform={`rotate(${(i*37+a*200)%360} ${x+8} ${y+13})`} opacity={1-cl((a-3)/1)}/>;})}
   {vign}
   {t<s(6)-.05&&cards(t,S,X.cards,[5])}
   {t>=s(9)&&cards(t,S,X.cards,[10])}
   {t<s(9)-.05&&countdown(t,S,[6,7,8])}
  </svg>
  {cap&&<Caps W={X.W} t={t}/>}
  {t>=s(14)-.1&&<div style={{position:'absolute',left:0,right:0,top:1500,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'14px 30px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(14)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {X.emo} 🦊 / 🪿</span></div>}
 </AbsoluteFill>;
};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:470,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const FL2:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Fluss2 lang={lang} cap={cap}/>;
