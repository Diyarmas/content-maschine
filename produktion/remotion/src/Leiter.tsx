import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,cl,eio,PB,FONT,sents,cards,countdown,vign,tag} from './kit';
import {Hiker} from './BrueckeArt';
import WD from './w_le_de.json'; import WE from './w_le_en.json'; import WS from './w_le_es.json'; import WP from './w_le_pt.json'; import WF from './w_le_fr.json';
// Kurzrätsel „6-Meter-Leiter, kein Kratzer“ (Opa-Reihe). Lösung: er stand auf der untersten Sprosse.
// Fairness: Im Setup ist nie zu sehen, auf welcher Sprosse Opa steht (Busch verdeckt den Leiterfuß, Lichter hängen nur unten).
// 15 Sätze: 0 Frage · 1 Lichter · 2 6 m · 3 fällt · 4 kein Kratzer · 5 warum · 6 Kommentare · 7-9 Countdown · 10 unterste Sprosse · 11 cm · 12 Ablenkung · 13 hattest du · 14 speichern
const L:any={
 de:{W:WD,big:'6 M',small:'5 CM',emo:'GEDRÜCKT HALTEN → EMOJI',cards:{0:['6-METER-LEITER –','KEIN KRATZER?'],1:['OPA HÄNGT','LICHTER AUF'],2:['LEITER:','6 METER HOCH'],3:['ER RUTSCHT AB','UND FÄLLT!'],4:['KEIN EINZIGER','KRATZER!'],5:['WARUM?'],6:['SCHREIB ES IN','DIE KOMMENTARE!'],10:['UNTERSTE','SPROSSE!'],11:['NUR EIN PAAR','ZENTIMETER'],12:['DIE 6 METER','= ABLENKUNG!'],13:['HATTEST','DU ES?']}},
 en:{W:WE,big:'20 FT',small:'2 IN',emo:'PRESS & HOLD → EMOJI',cards:{0:['20-FOOT LADDER –','NOT A SCRATCH?'],1:['GRANDPA HANGS','THE LIGHTS'],2:['LADDER:','20 FEET TALL'],3:['HE SLIPS','AND FALLS!'],4:['NOT A SINGLE','SCRATCH!'],5:['WHY?'],6:['COMMENT YOUR','ANSWER!'],10:['THE BOTTOM','RUNG!'],11:['ONLY A FEW','INCHES'],12:['THE 20 FEET','= DISTRACTION!'],13:['DID YOU','GET IT?']}},
 es:{W:WS,big:'6 M',small:'5 CM',emo:'MANTÉN PULSADO → EMOJI',cards:{0:['ESCALERA DE 6 M:','¿NI UN RASGUÑO?'],1:['EL ABUELO CUELGA','LAS LUCES'],2:['ESCALERA:','6 METROS'],3:['¡RESBALA','Y SE CAE!'],4:['¡NI UN SOLO','RASGUÑO!'],5:['¿POR QUÉ?'],6:['¡ESCRÍBELO EN LOS','COMENTARIOS!'],10:['¡EL PELDAÑO','DE ABAJO!'],11:['SOLO UNOS','CENTÍMETROS'],12:['LOS 6 METROS','= DISTRACCIÓN'],13:['¿LO','SABÍAS?']}},
 pt:{W:WP,big:'6 M',small:'5 CM',emo:'SEGURA → EMOJI',cards:{0:['ESCADA DE 6 M:','NEM UM ARRANHÃO?'],1:['O AVÔ PENDURA','AS LUZES'],2:['ESCADA:','6 METROS'],3:['ESCORREGA','E CAI!'],4:['NEM UM','ARRANHÃO!'],5:['PORQUÊ?'],6:['ESCREVE NOS','COMENTÁRIOS!'],10:['O DEGRAU','DE BAIXO!'],11:['SÓ UNS','CENTÍMETROS'],12:['OS 6 METROS','= DISTRAÇÃO!'],13:['ACERTASTE?']}},
 fr:{W:WF,big:'6 M',small:'5 CM',emo:'RESTE APPUYÉ → EMOJI',cards:{0:['ÉCHELLE DE 6 M :','PAS UNE ÉGRATIGNURE ?'],1:['PAPI ACCROCHE','LA GUIRLANDE'],2:['ÉCHELLE :','6 MÈTRES'],3:['IL GLISSE','ET TOMBE !'],4:['PAS LA MOINDRE','ÉGRATIGNURE !'],5:['POURQUOI ?'],6:['ÉCRIS-LE EN','COMMENTAIRE !'],10:['LE PREMIER','BARREAU !'],11:['QUELQUES','CENTIMÈTRES'],12:['LES 6 MÈTRES','= DIVERSION !'],13:['TU AVAIS','TROUVÉ ?']}},
};
const OPA={jacket:'#c0392b',jacketD:'#8e2a20',hat:'beanie' as const,hatC:'#2f7d4f',hair:'#d8d8d8',glasses:true,skin:'#f1c29c'};
const GY=1460,LB=[300,GY],LT=[470,780]; // Leiter unten / oben
const lp=(u:number)=>[LB[0]+(LT[0]-LB[0])*u,LB[1]+(LT[1]-LB[1])*u];
const Leiter:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;
 const sol=t>=s(10);
 const bushOut=sol?eio((t-s(10))/.6):0;
 const cols=[R,Y,'#4cc9f0','#2f9e44'];
 const lights=(x1:number,y1:number,x2:number,y2:number,n:number,prog:number,k:string)=>{const pts=[...Array(n+1)].map((_,i)=>{const u=i/n;return [x1+(x2-x1)*u,y1+(y2-y1)*u+30*4*u*(1-u)];});const vis=pts.filter((_,i)=>i/n<=prog);
  return <g key={k}><path d={vis.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ')} stroke={N} strokeWidth={5} fill="none"/>{vis.slice(1).map((p,i)=><g key={i}><circle cx={p[0]} cy={p[1]+10} r={20} fill={cols[i%4]} opacity={.25+.15*Math.sin(t*5+i)}/><ellipse cx={p[0]} cy={p[1]+10} rx={8} ry={11} fill={cols[i%4]} stroke={N} strokeWidth={3}/></g>)}</g>;};
 const rungs=[...Array(11)].map((_,i)=>(i+.5)/11);
 const fall=t>=s(3)&&t<s(4)+.4;
 return <AbsoluteFill style={{background:'#1b2a4a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs><linearGradient id="lesky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d2b53"/><stop offset="1" stopColor="#6d7fb8"/></linearGradient></defs>
   <rect width={1080} height={1920} fill="url(#lesky)"/>
   {[...Array(22)].map((_,i)=><circle key={'st'+i} cx={(i*197)%1080} cy={60+((i*131)%460)} r={i%3?3:5} fill="#fff" opacity={.5+.4*Math.sin(t*1.3+i)}/>)}
   <circle cx={160} cy={230} r={60} fill="#fdf3c4" opacity={.9}/>
   {/* Haus */}
   <path d="M360 800 L720 520 L1100 800Z" fill="#7a2e1e" stroke={N} strokeWidth={8} strokeLinejoin="round"/><path d="M360 800 L720 520 L1100 800" stroke="#fff" strokeWidth={18} fill="none" opacity={.9}/>
   <rect x={400} y={800} width={700} height={GY-800} fill="#e9c9a0" stroke={N} strokeWidth={8}/>
   <rect x={380} y={790} width={720} height={26} rx={10} fill="#9aa7b8" stroke={N} strokeWidth={6}/>
   {[[560,930],[860,930]].map(([x,y],i)=><g key={'win'+i}><rect x={x-80} y={y-70} width={160} height={150} fill="#ffd166" stroke={N} strokeWidth={7}/><line x1={x} y1={y-70} x2={x} y2={y+80} stroke={N} strokeWidth={6}/><line x1={x-80} y1={y+5} x2={x+80} y2={y+5} stroke={N} strokeWidth={6}/></g>)}
   <rect x={760} y={1180} width={170} height={280} rx={8} fill="#2a6f45" stroke={N} strokeWidth={8}/><circle cx={900} cy={1330} r={10} fill={Y} stroke={N} strokeWidth={3}/>
   <circle cx={845} cy={1250} r={44} fill="none" stroke="#2f7d4f" strokeWidth={16}/><circle cx={845} cy={1250} r={44} fill="none" stroke={N} strokeWidth={3}/><path d="M830 1290 L845 1302 L860 1290" fill={R} stroke={N} strokeWidth={3}/>
   {/* Lichter: hängen nur UNTEN (Hinweis) */}
   {t>=s(1)&&lights(420,1150,740,1170,9,eio((t-s(1)-.2)/1.2),'low')}
   {/* Boden */}
   <path d={`M-20 ${GY} L1100 ${GY} L1100 1920 L-20 1920Z`} fill="#f4f7fc" stroke={N} strokeWidth={6}/>
   {[...Array(12)].map((_,i)=><ellipse key={'sn'+i} cx={(i*167+60)%1080} cy={GY+120+((i*97)%300)} rx={26} ry={8} fill="#dde6f3"/>)}
   {/* Leiter */}
   <g><line x1={LB[0]-40} y1={LB[1]} x2={LT[0]-40} y2={LT[1]} stroke={N} strokeWidth={22} strokeLinecap="round"/><line x1={LB[0]-40} y1={LB[1]} x2={LT[0]-40} y2={LT[1]} stroke="#c0c8d4" strokeWidth={12} strokeLinecap="round"/>
    <line x1={LB[0]+40} y1={LB[1]} x2={LT[0]+40} y2={LT[1]} stroke={N} strokeWidth={22} strokeLinecap="round"/><line x1={LB[0]+40} y1={LB[1]} x2={LT[0]+40} y2={LT[1]} stroke="#c0c8d4" strokeWidth={12} strokeLinecap="round"/>
    {rungs.map((u,i)=>{const [x,y]=lp(u);const hi=sol&&i===0&&t<s(12)+1.5;return <line key={'r'+i} x1={x-40} y1={y} x2={x+40} y2={y} stroke={hi?'#2f9e44':N} strokeWidth={hi?14:10} strokeLinecap="round"/>;})}
   </g>
   {/* Höhenangabe */}
   {t>=s(2)&&<g opacity={PB(t,s(2),.4)}><line x1={150} y1={GY} x2={150} y2={LT[1]} stroke={Y} strokeWidth={8}/><line x1={120} y1={GY} x2={180} y2={GY} stroke={Y} strokeWidth={8}/><line x1={120} y1={LT[1]} x2={180} y2={LT[1]} stroke={Y} strokeWidth={8}/>
     {tag(150,(GY+LT[1])/2,X.big,Y,N,50)}{t>=s(12)&&<g transform={`translate(150 ${(GY+LT[1])/2}) scale(${PB(t,s(12),.3)})`}><path d="M-80 -50 L80 50 M80 -50 L-80 50" stroke={R} strokeWidth={16} strokeLinecap="round"/></g>}</g>}
   {/* Opa – erst in der Lösung sichtbar, steht am Leiterfuß */}
   {sol&&(()=>{const [rx,ry]=lp(rungs[0]);return <g transform={`translate(${rx} ${ry}) scale(${PB(t,s(10),.4)*1.05}) translate(${-rx} ${-ry})`}><Hiker x={rx} y={ry} {...OPA} step={0} face={6}/></g>;})()}
   {sol&&t>=s(10)+.4&&t<s(13)&&<g><path d={`M${LB[0]-150} ${lp(rungs[0])[1]-130} Q${LB[0]-110} ${lp(rungs[0])[1]-30} ${LB[0]-50} ${lp(rungs[0])[1]-8}`} stroke="#2f9e44" strokeWidth={10} fill="none" strokeLinecap="round"/><path d={`M${LB[0]-72} ${lp(rungs[0])[1]-32} L${LB[0]-48} ${lp(rungs[0])[1]-6} L${LB[0]-82} ${lp(rungs[0])[1]+2}`} stroke="#2f9e44" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>}
   {t>=s(11)&&t<s(13)&&<g transform={`translate(${LB[0]-150} ${GY-70}) scale(${PB(t,s(11),.35)})`}>{tag(0,0,X.small,'#2f9e44','#fff',44)}</g>}
   {/* Busch verdeckt den Leiterfuß im Setup */}
   <g transform={`translate(${-560*bushOut} 0)`} opacity={1-bushOut}>
    {[[170,GY-40,120],[310,GY-70,150],[450,GY-40,120],[250,GY-150,100],[390,GY-150,100]].map(([x,y,r],i)=><circle key={'b'+i} cx={x} cy={y} r={r} fill={['#2f7d4f','#2a6f45','#2f7d4f','#3a8c5a','#2a6f45'][i]} stroke={N} strokeWidth={7}/>)}
    {[[220,GY-200],[330,GY-230],[420,GY-170],[180,GY-90],[470,GY-80]].map(([x,y],i)=><ellipse key={'bs'+i} cx={x} cy={y} rx={50} ry={16} fill="#fff" opacity={.85}/>)}
    {!sol&&<g transform={`translate(320 ${GY-140}) scale(${t>=s(1)?PB(t,s(1),.35):0})`}><circle r={54} fill="#fff" stroke={N} strokeWidth={6}/><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={76} fill={N}>?</text></g>}
   </g>
   {/* Sturz */}
   {fall&&<g>{[0,1,2].map(i=><line key={'fl'+i} x1={250+i*60} y1={GY-420+((t-s(3))*500%160)} x2={250+i*60} y2={GY-340+((t-s(3))*500%160)} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={.8}/>)}
     <g transform={`translate(330 ${GY-260}) scale(${PB(t,s(3)+.5,.3)}) rotate(-8)`}><path d="M-130 0 L-60 -40 L-40 -100 L10 -50 L80 -90 L70 -20 L140 10 L60 40 L40 100 L-10 50 L-80 80 L-60 20Z" fill={Y} stroke={N} strokeWidth={7}/></g></g>}
   {t>=s(4)&&t<s(5)+.3&&<g transform={`translate(800 1600) scale(${PB(t,s(4),.35)})`}><circle r={80} fill="#2f9e44" stroke={N} strokeWidth={7}/><path d="M-34 0 L-8 26 L38 -26" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>}
   {t>=s(13)&&[...Array(18)].map((_,i)=>{const a=t-s(13);const x=(i*61)%1080,y=600+((a*420+i*53)%600);return <rect key={'cf'+i} x={x} y={y} width={16} height={26} rx={4} fill={[R,Y,'#4cc9f0','#2f9e44'][i%4]} transform={`rotate(${(i*37+a*200)%360} ${x+8} ${y+13})`} opacity={1-cl((a-3)/1)}/>;})}
   {vign}
   {t<s(7)-.05&&cards(t,S,X.cards,[5])}
   {t>=s(10)&&cards(t,S,X.cards,[12])}
   {t<s(10)-.05&&countdown(t,S,[7,8,9])}
  </svg>
  {cap&&<Caps W={X.W} t={t}/>}
  {t>=s(13)-.1&&<div style={{position:'absolute',left:0,right:0,top:1700,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'14px 30px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(13)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {X.emo} 🎅 / 🎄</span></div>}
 </AbsoluteFill>;
};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:470,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const LE:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Leiter lang={lang} cap={cap}/>;
