import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,sents,countdown,stamp,fig,flash,vign} from './kit';
import WD from './w_p5_de.json'; import WE from './w_p5_en.json'; import WS from './w_p5_es.json'; import WP from './w_p5_pt.json';
// „5 Prüfungen – Teil 5“ (Seile, Name, Teilen, Pizza/Burger-Emoji, Doppelwort-Schild) (Mo 14.12.). Gleiches 37-Satz-Gerüst wie Pruef2.
// P1 Schatten der Tasse (3) · P2 fehlender Buchstabe Wochentage · P3 Bildschirm gedrückt halten · P4 Genie oder Kartoffel (Kommentar) · P5 Ebbinghaus-Kreise (gleich groß)
const EMO:any={de:'GEDRÜCKT HALTEN → EMOJI',en:'PRESS & HOLD → EMOJI',es:'MANTÉN PULSADO → EMOJI',pt:'SEGURA → EMOJI',fr:'RESTE APPUYÉ → EMOJI'};
const BR={n:'',c:'#b08d57',hair:'short',hc:'#4a3728',skin:'#f1c7a3',h:520};
const L:any={
 de:{shr:"📤 SCHICK'S JEMANDEM, DER DURCHFÄLLT",W:WD,lbl:'PRÜFUNG',last:'LETZTE PRÜFUNG',q:['WELCHES SEIL FÜHRT ZUM GESCHENK?','WAS GEHÖRT DIR, ABER ANDERE BENUTZEN ES ÖFTER?','BIST DU SCHLAU?','PIZZA ODER BURGER?','LIES LAUT VOR!'],
  nr:'SEIL 3 ✓',exp:'NUR SEIL 3 ERREICHT DAS GESCHENK',found:'DEIN NAME ✓',tap:'JETZT AN EINEN FREUND SCHICKEN 📤',pass:'BESTANDEN ✓',fin:'2× „IM“ ✓',
  tagH:'HALLO, ICH HEISSE',tagA:'DEIN NAME',sign:['DER VOGEL','SINGT IM','IM BAUM'],dup:'IM',
  b1:'PIZZA',b2:'BURGER',end:['WIE VIELE','HAST DU GESCHAFFT?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SPEICHERN',name:'KOMMISSAR BRANDT',intro:'NUR 5 % SCHAFFEN ALLE'},
 en:{shr:"📤 SEND THIS TO SOMEONE WHO'D FAIL",W:WE,lbl:'TEST',last:'FINAL TEST',q:['WHICH ROPE LEADS TO THE GIFT?','WHAT IS YOURS, BUT OTHERS USE IT MORE?','ARE YOU SMART?','PIZZA OR BURGER?','READ IT OUT LOUD!'],
  nr:'ROPE 3 ✓',exp:'ONLY ROPE 3 REACHES THE GIFT',found:'YOUR NAME ✓',tap:'SEND IT TO A FRIEND NOW 📤',pass:'PASSED ✓',fin:'"THE" TWICE ✓',
  tagH:'HELLO, MY NAME IS',tagA:'YOUR NAME',sign:['A BIRD','IN THE','THE HAND'],dup:'THE',
  b1:'PIZZA',b2:'BURGER',end:['HOW MANY','DID YOU PASS?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SAVE',name:'INSPECTOR BRADLEY',intro:'ONLY 5% PASS THEM ALL'},
 es:{shr:'📤 MÁNDALO A ALGUIEN QUE NO LO SUPERE',W:WS,lbl:'PRUEBA',last:'ÚLTIMA PRUEBA',q:['¿QUÉ CUERDA LLEVA AL REGALO?','¿QUÉ ES TUYO, PERO LOS DEMÁS LO USAN MÁS?','¿ERES LISTO?','¿PIZZA O HAMBURGUESA?','¡LÉELO EN VOZ ALTA!'],
  nr:'CUERDA 3 ✓',exp:'SOLO LA 3 LLEGA AL REGALO',found:'¡TU NOMBRE! ✓',tap:'MÁNDALO A UN AMIGO AHORA 📤',pass:'¡SUPERADA! ✓',fin:'«EN» DOS VECES ✓',
  tagH:'HOLA, ME LLAMO',tagA:'TU NOMBRE',sign:['MÁS VALE','PÁJARO EN','EN MANO'],dup:'EN',
  b1:'PIZZA',b2:'HAMBURGUESA',end:['¿CUÁNTAS','SUPERASTE?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'GUARDAR',name:'INSPECTOR BERMÚDEZ',intro:'SOLO EL 5 % LAS SUPERA'},
 pt:{shr:'📤 MANDA A ALGUÉM QUE NÃO PASSA',W:WP,lbl:'TESTE',last:'ÚLTIMO TESTE',q:['QUAL CORDA LEVA AO PRESENTE?','O QUE É TEU, MAS OS OUTROS USAM MAIS?','ÉS ESPERTO?','PIZZA OU HAMBÚRGUER?','LÊ EM VOZ ALTA!'],
  nr:'CORDA 3 ✓',exp:'SÓ A 3 CHEGA AO PRESENTE',found:'O TEU NOME ✓',tap:'MANDA A UM AMIGO AGORA 📤',pass:'PASSASTE ✓',fin:'«NA» DUAS VEZES ✓',
  tagH:'OLÁ, O MEU NOME É',tagA:'O TEU NOME',sign:['MAIS VALE UM','PÁSSARO NA','NA MÃO'],dup:'NA',
  b1:'PIZZA',b2:'HAMBÚRGUER',end:['QUANTOS','PASSASTE?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'GUARDAR',name:'DELEGADO BARBOSA',intro:'SÓ 5 % PASSAM EM TODOS'},
};
// Phasen: Start-Satz je Prüfung, Countdown-Sätze, Antwort-Satz
const PH=[{s:0,cd:[4,5,6],a:7,end:9},{s:9,cd:[11,12,13],a:14,end:15},{s:15,cd:[18,19,20],a:21,end:22},{s:22,cd:[],a:25,end:26},{s:26,cd:[28,29,30],a:31,end:32}];
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
// ---------- Bühnen ----------
const panel=(ch:any,op=1)=><g opacity={op}><rect x={84} y={486} width={912} height={700} rx={40} fill="#000" opacity={.3} transform="translate(10 16)"/><rect x={84} y={486} width={912} height={700} rx={40} fill="url(#pan)" stroke={N} strokeWidth={10}/>{ch}</g>;
const numc=(x:number,y:number,n:number,hi=false)=><g transform={`translate(${x} ${y})`}><circle r={40} fill={hi?G:N} stroke="#fff" strokeWidth={5}/><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff">{n}</text></g>;

// P1 Seile: drei Seile, Seil 3 endet am Geschenk
const ROPES=['M280 600 C300 780 820 740 760 880 S760 1000 800 1075','M540 600 C540 720 920 720 690 860 S220 920 280 1075','M800 600 C780 770 210 760 300 885 S560 980 540 1075'];
const gift=(x:number,y:number,s=1)=><g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-52} y={-40} width={104} height={80} rx={8} fill={R} stroke={N} strokeWidth={6}/><rect x={-60} y={-56} width={120} height={26} rx={6} fill={R} stroke={N} strokeWidth={6}/><rect x={-9} y={-56} width={18} height={96} fill={Y} stroke={N} strokeWidth={3}/><path d="M0 -56 Q-34 -92 -40 -64 Q-30 -52 0 -56 Q30 -52 40 -64 Q34 -92 0 -56Z" fill={Y} stroke={N} strokeWidth={4}/></g>;
const P1=(t:number,ans:number)=>panel(<g>
 {ROPES.map((d,i)=><g key={i}><path d={d} fill="none" stroke={N} strokeWidth={30} strokeLinecap="round"/><path d={d} fill="none" stroke="#e3c98f" strokeWidth={18} strokeLinecap="round"/><path d={d} fill="none" stroke="#b8975a" strokeWidth={4} strokeDasharray="10 14" strokeLinecap="round"/></g>)}
 {[280,540,800].map((x,i)=><g key={'h'+i}>{numc(x,548,i+1,t>=ans&&i===2)}</g>)}
 {[[800,1075],[280,1075]].map(([x,y],i)=><g key={'f'+i}>{[-14,0,14].map(k=><line key={k} x1={x} y1={y} x2={x+k} y2={y+26} stroke="#b8975a" strokeWidth={6} strokeLinecap="round"/>)}</g>)}
 {gift(540,1118,.95)}
 {t>=ans&&<path d={ROPES[2]} fill="none" stroke={Y} strokeWidth={14} strokeLinecap="round" strokeDasharray={`${1500*cl((t-ans)/.9)} 2000`}/>}</g>);
// P2 Namensschild
const P2=(t:number,ans:number,X:any)=>{const u=t>=ans?PB(t,ans,.4):0;return panel(<g transform={`rotate(${Math.sin(t*1.5)*1.5} 540 836)`}>
 <rect x={210} y={600} width={660} height={470} rx={36} fill="#fff" stroke={N} strokeWidth={10}/><path d="M210 636 Q210 600 246 600 L834 600 Q870 600 870 636 L870 760 L210 760Z" fill={R} stroke={N} strokeWidth={10}/>
 <text x={540} y={700} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={X.tagH.length>16?46:52} fill="#fff">{X.tagH}</text>
 <line x1={270} y1={985} x2={810} y2={985} stroke="#9aa7b8" strokeWidth={6} strokeDasharray="18 12"/>
 {u===0&&<text x={540} y={960} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={150} fill={N} opacity={.85+.15*Math.sin(t*5)}>?</text>}
 {u>0&&<g transform={`translate(540 950) scale(${u}) rotate(-4)`}><text textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={Math.min(100,560/(0.68*X.tagA.length))} fill="#1f4fbf">{X.tagA}</text></g>}
 {[[150,540,'👉'],[930,560,'👈'],[160,1120,'🗣️'],[920,1120,'🗣️']].map(([x,y,e],i)=><text key={i} x={x as number} y={y as number} textAnchor="middle" fontSize={84} opacity={.9}>{e as string}</text>)}</g>);};
// P3 Teilen
const P3=(t:number,a:number,ok:number)=>{const p=1+.06*Math.sin(t*7);return panel(<g transform="translate(540 836)">
 <rect x={-150} y={-280} width={300} height={560} rx={44} fill="#0f1c33" stroke="#fff" strokeWidth={10}/><rect x={-125} y={-240} width={250} height={470} rx={20} fill="#2a4d7f"/>
 <g transform={`scale(${p})`}><circle r={92} fill={G} stroke="#fff" strokeWidth={8}/><path d="M-30 30 L30 -30 M30 -30 L-6 -30 M30 -30 L30 6" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none"/></g>
 {t>=ok&&<g transform={`scale(${PB(t,ok,.35)})`}><circle cx={230} cy={-200} r={60} fill={Y} stroke={N} strokeWidth={6}/><text x={230} y={-176} textAnchor="middle" fontSize={64}>🧠</text></g>}</g>);};
// P4 Pizza oder Burger
const P4=(t:number,a:number,X:any)=>{const p=PB(t,a,.4),p2=PB(t,a+.25,.4);const card=(x:number,em:string,lb:string,col:string,pp:number)=><g transform={`translate(${x} 830) scale(${pp}) rotate(${Math.sin(t*2+x)*2})`}>
  <rect x={-190} y={-220} width={380} height={440} rx={40} fill={col} stroke={N} strokeWidth={9}/><text y={40} textAnchor="middle" fontSize={190}>{em}</text>
  <text y={170} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={lb.length>10?40:lb.length>8?46:56} fill={N}>{lb}</text></g>;
 return panel(<g>{card(305,'🍕',X.b1,'#ffe1b3',p)}{card(775,'🍔',X.b2,'#ffd0c2',p2)}<g transform={`translate(540 830) scale(${PB(t,a+.5,.3)})`}><circle r={58} fill={N}/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={52} fill="#fff">VS</text></g></g>);};
// P5 Schild mit doppeltem Wort (zentriert, Doppelwort als tspan)
const P5=(t:number,ans:number,X:any)=>{const u=t>=ans?cl((t-ans-.1)/.4):0;const [l1,l2,l3]=X.sign;const d=X.dup;const pre=l2.slice(0,l2.length-d.length),post=l3.slice(d.length);
 const fs=Math.max(...X.sign.map((x:string)=>x.length))>10?54:60;
 const hi=(w:string)=><tspan fill={u>0?R:N} style={{textDecoration:u>0?'underline':'none'}}>{w}</tspan>;
 const tl=(y:number,ch:any)=><text x={540} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={fs} fill={N}>{ch}</text>;
 return panel(<g>
  <path d="M540 515 L965 1140 L115 1140Z" fill="#ffd23f" stroke={N} strokeWidth={14} strokeLinejoin="round"/><path d="M540 575 L915 1110 L165 1110Z" fill="none" stroke={N} strokeWidth={5} strokeLinejoin="round"/>
  {tl(900,l1)}{tl(985,<>{pre}{hi(d)}</>)}{tl(1070,<>{hi(d)}{post}</>)}</g>);};
// Untertitel (Test): aktueller Satz, Wort für Wort, aktuelles Wort gelb
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;const seg=w.slice(a,Math.min(w.length,a+4));
 return <div style={{position:'absolute',left:60,right:60,top:1300,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:60,lineHeight:1.1,whiteSpace:'nowrap',color:'#fff',WebkitTextStroke:`12px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .2em',color:a+k===i?Y:'#fff',transform:a+k===i?'scale(1.08)':'none'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const Pruef5:React.FC<{lang:string;cap?:boolean}>=({lang,cap})=>{
 const X=L[lang];const t=useCurrentFrame()/30;const S=sents(X.W);const s=(k:number)=>S[k].a;const D=X.W.duration;
 let cur=PH.findIndex((p,i)=>t>=s(p.s)-(i===0?9:.15)&&t<s(p.end)-.15);const outro=t>=s(32)-.15;if(outro)cur=-1;
 const done=(i:number)=>t>=s(PH[i].a);const ph=cur>=0?PH[cur]:null;const ansT=ph?s(ph.a)-.05:99;
 const cdOn=ph&&ph.cd.length&&t>=s(ph.cd[0])-.05&&t<s(ph.a)-.05;
 const qOn=ph&&!cdOn&&!(t>=ansT&&t<ansT+1.5&&cur!==3);
 const loop=t>D-.5;
 let stage:any=null;
 if(cur===0||loop)stage=P1(t,loop?99:ansT);if(cur===1)stage=P2(t,ansT,X);if(cur===2)stage=P3(t,s(17),ansT);if(cur===3)stage=P4(t,s(22)+.15,X);if(cur===4)stage=P5(t,ansT,X);
 const pop=ph?PB(t,s(ph.s)-.2,.35):0;
 return <AbsoluteFill style={{background:'#16294a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <radialGradient id="bgp" cx=".5" cy=".3" r=".9"><stop offset="0" stopColor="#2c4f86"/><stop offset=".6" stopColor="#1a3260"/><stop offset="1" stopColor="#0c1934"/></radialGradient>
    <linearGradient id="pan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#36537f"/><stop offset="1" stopColor="#223a62"/></linearGradient>
    <linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd0f5" stopOpacity=".85"/><stop offset="1" stopColor="#2f86c9" stopOpacity=".9"/></linearGradient>
    <filter id="bk"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves={2} seed={Math.floor(t*12)}/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .05 0"/></filter>
   </defs>
   <rect width={1080} height={1920} fill="url(#bgp)"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(rnd(i)*1080+t*8*(i%3-1))%1080} cy={rnd(i+40)*1900} r={40+rnd(i+9)*90} fill="#9cc3ff" opacity={.06+.04*Math.sin(t+i)} filter="url(#bk)"/>)}
   {stage&&<g transform={`translate(540 836) scale(${cur===0&&!loop?1:.96+.04*pop}) translate(-540 -836)`}>{stage}</g>}
   {/* Fortschritt */}
   {[0,1,2,3,4].map(i=>{const ok=done(i);const act=cur===i;return <g key={i} transform={`translate(${430+i*120} 1560)`}><circle r={46} fill={ok?G:act?Y:'#2e4a78'} stroke={N} strokeWidth={7}/><text y={19} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={ok?'#fff':N}>{ok?'✓':i+1}</text></g>;})}
   <ellipse cx={200} cy={1870} rx={150} ry={26} fill="#000" opacity={.4}/>
   {fig(200,1870,'pf5_'+lang,BR,X.name,.85,{hat:'black',look:8,arm:(t>=ansT&&t<ansT+2.5)||outro?'up':'down'})}
   {vign}
   <rect width={1080} height={1920} filter="url(#grain)"/>
   {cdOn&&countdown(t,S,ph!.cd)}
   {ph&&cur<3&&stamp(t,ansT,1.4,[X.nr,X.found,X.pass][cur],Math.max(520,[X.nr,X.found,X.pass][cur].length*52+120),80)}
   {cur===4&&stamp(t,ansT,1.6,X.fin,Math.max(480,X.fin.length*56+120),86)}
   {flash(t,ph?s(ph.a):-9)}
  </svg>
  {ph&&<div style={{position:'absolute',left:0,right:0,top:96,textAlign:'center',transform:`scale(${pop})`}}>
   <span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:44,padding:'8px 28px',borderRadius:18,border:`6px solid ${N}`}}>{cur===4?X.last:`${X.lbl} ${cur+1}/5`}</span></div>}
  {qOn&&<div style={{position:'absolute',left:90,right:90,top:200,textAlign:'center',transform:`scale(${pop})`}}>
   <span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:X.q[cur].length>26?54:62,lineHeight:1.12,padding:'20px 34px',borderRadius:28,border:`7px solid ${N}`,boxShadow:'0 10px 0 #0b1d33'}}>{X.q[cur]}</span></div>}
  {cur===0&&t<s(2)&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:R,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:48,padding:'10px 30px',borderRadius:20,border:`6px solid ${N}`,transform:`rotate(-3deg) scale(${PB(t,.1,.35)})`}}>{X.intro}</span></div>}
  {cur===0&&t>=s(8)-.1&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(8)-.1,.3)})`}}>{X.exp}</span></div>}
  {cur===3&&t>=s(24)-.1&&<div style={{position:'absolute',left:0,right:0,top:1240,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'12px 30px',borderRadius:22,border:`7px solid ${N}`,boxShadow:'0 8px 0 #0b1d33',transform:`scale(${PB(t,s(24)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {EMO[lang]} 🍕 / 🍔</span></div>}
  {cur===2&&t>=s(17)-.1&&t<ansT&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:52,padding:'8px 30px',borderRadius:18,border:`6px solid ${N}`}}>{X.tap}</span></div>}
  {outro&&!loop&&<div style={{position:'absolute',left:90,right:90,top:300,textAlign:'center'}}>
   <div style={{transform:`scale(${PB(t,s(32)-.15,.4)})`}}><div style={{fontFamily:FONT,fontWeight:700,fontSize:96,color:Y,lineHeight:1.05,textShadow:'0 8px 0 #0b1d33'}}>{X.end[0]}<br/>{X.end[1]}</div>
    <div style={{marginTop:36,display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:62,padding:'12px 34px',borderRadius:26,border:`8px solid ${N}`}}>{X.endS}</div></div>
   {t>=s(34)-.1&&<div style={{marginTop:70,transform:`scale(${PB(t,s(34)-.1,.35)})`}}><svg width={120} height={152} viewBox="-75 -95 150 190"><path d="M-60 -85 h120 v170 l-60 -45 l-60 45Z" fill={Y} stroke={N} strokeWidth={9} strokeLinejoin="round"/></svg>
    <div style={{display:'inline-block',marginTop:10,background:'#fff',color:N,fontFamily:FONT,fontWeight:700,fontSize:56,padding:'8px 30px',borderRadius:18,border:`6px solid ${N}`}}>{X.save}</div></div>}
   
  </div>}
  {outro&&!loop&&t>=s(33)-.1&&<div style={{position:'absolute',left:0,right:0,top:1130,textAlign:'center'}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(33)-.1,.35)})`}}>{X.shr}</span></div>}
  {cap&&<Caps W={X.W} t={t}/>}
 </AbsoluteFill>;
};
export const Pruef5DE:React.FC=()=><Pruef5 lang="de"/>; export const Pruef5EN:React.FC=()=><Pruef5 lang="en"/>;
export const Pruef5ES:React.FC=()=><Pruef5 lang="es"/>; export const Pruef5PT:React.FC=()=><Pruef5 lang="pt"/>;

