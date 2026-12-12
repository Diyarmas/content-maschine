import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,sents,countdown,stamp,fig,flash,vign} from './kit';
import {cam,camTransform} from './phase2/kamera';
import WD from './w_p7_de.json'; import WE from './w_p7_en.json'; import WS from './w_p7_es.json'; import WP from './w_p7_pt.json';
// „5 Prüfungen – Teil 5 v3“ (Diyar 12.12.: Emoji-Challenge zuerst, Seile nicht sofort lösbar, schneller Countdown, kein „Ich heiße“, Zahnrad im Zahnrad-Video-Look)
// v2: (8 Seile, Name, Pizza/Burger-Emoji, Zahnrad-Kette, Doppelwort-Schild) – Diyar-Feedback 11.12.: schwerer, Emoji-Gag statt Teilen. Gleiches 37-Satz-Gerüst wie Pruef2.
// P1 Schatten der Tasse (3) · P2 fehlender Buchstabe Wochentage · P3 Bildschirm gedrückt halten · P4 Genie oder Kartoffel (Kommentar) · P5 Ebbinghaus-Kreise (gleich groß)
const EMO:any={de:'GEDRÜCKT HALTEN → EMOJI',en:'PRESS & HOLD → EMOJI',es:'MANTÉN PULSADO → EMOJI',pt:'SEGURA → EMOJI',fr:'RESTE APPUYÉ → EMOJI'};
const BR={n:'',c:'#b08d57',hair:'short',hc:'#4a3728',skin:'#f1c7a3',h:520};
const L:any={
 de:{shr:"📤 SCHICK'S JEMANDEM, DER DURCHFÄLLT",W:WD,lbl:'PRÜFUNG',last:'LETZTE PRÜFUNG',q:['WIE SCHLAU BIST DU?','WELCHES SEIL FÜHRT ZUM GESCHENK?','WAS GEHÖRT DIR, ABER ANDERE BENUTZEN ES ÖFTER?','WELCHES ZAHNRAD DREHT SICH WIE ZAHNRAD 1?','LIES LAUT VOR!'],
  nr:'SEIL 6 ✓',gr:'ZAHNRAD 2 ✓',exp:'NUR SEIL 6 ERREICHT DAS GESCHENK',found:'DEIN NAME ✓',tap:'JETZT AN EINEN FREUND SCHICKEN 📤',pass:'BESTANDEN ✓',fin:'2× „IM“ ✓',
  tagH:'HALLO, ICH HEISSE',tagA:'DEIN NAME',sign:['DER VOGEL','SINGT IM','IM BAUM'],dup:'IM',
  b1:'PIZZA',b2:'BURGER',end:['WIE VIELE','HAST DU GESCHAFFT?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SPEICHERN',name:'KOMMISSAR BRANDT',intro:'NUR 5 % SCHAFFEN ALLE'},
 en:{shr:"📤 SEND THIS TO SOMEONE WHO'D FAIL",W:WE,lbl:'TEST',last:'FINAL TEST',q:['HOW SMART ARE YOU?','WHICH ROPE LEADS TO THE GIFT?','WHAT IS YOURS, BUT OTHERS USE IT MORE?','WHICH GEAR TURNS THE SAME WAY AS GEAR 1?','READ IT OUT LOUD!'],
  nr:'ROPE 6 ✓',gr:'GEAR 2 ✓',exp:'ONLY ROPE 6 REACHES THE GIFT',found:'YOUR NAME ✓',tap:'SEND IT TO A FRIEND NOW 📤',pass:'PASSED ✓',fin:'"THE" TWICE ✓',
  tagH:'HELLO, MY NAME IS',tagA:'YOUR NAME',sign:['A BIRD','IN THE','THE HAND'],dup:'THE',
  b1:'PIZZA',b2:'BURGER',end:['HOW MANY','DID YOU PASS?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SAVE',name:'INSPECTOR BRADLEY',intro:'ONLY 5% PASS THEM ALL'},
 es:{shr:'📤 MÁNDALO A ALGUIEN QUE NO LO SUPERE',W:WS,lbl:'PRUEBA',last:'ÚLTIMA PRUEBA',q:['¿CÓMO DE LISTO ERES?','¿QUÉ CUERDA LLEVA AL REGALO?','¿QUÉ ES TUYO, PERO LOS DEMÁS LO USAN MÁS?','¿QUÉ ENGRANAJE GIRA IGUAL QUE EL 1?','¡LÉELO EN VOZ ALTA!'],
  nr:'CUERDA 6 ✓',gr:'ENGRANAJE 2 ✓',exp:'SOLO LA 6 LLEGA AL REGALO',found:'¡TU NOMBRE! ✓',tap:'MÁNDALO A UN AMIGO AHORA 📤',pass:'¡SUPERADA! ✓',fin:'«EN» DOS VECES ✓',
  tagH:'HOLA, ME LLAMO',tagA:'TU NOMBRE',sign:['MÁS VALE','PÁJARO EN','EN MANO'],dup:'EN',
  b1:'PIZZA',b2:'HAMBURGUESA',end:['¿CUÁNTAS','SUPERASTE?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'GUARDAR',name:'INSPECTOR BERMÚDEZ',intro:'SOLO EL 5 % LAS SUPERA'},
 pt:{shr:'📤 MANDA A ALGUÉM QUE NÃO PASSA',W:WP,lbl:'TESTE',last:'ÚLTIMO TESTE',q:['QUÃO ESPERTO ÉS TU?','QUAL CORDA LEVA AO PRESENTE?','O QUE É TEU, MAS OS OUTROS USAM MAIS?','QUAL RODA GIRA PARA O MESMO LADO QUE A 1?','LÊ EM VOZ ALTA!'],
  nr:'CORDA 6 ✓',gr:'RODA 2 ✓',exp:'SÓ A 6 CHEGA AO PRESENTE',found:'O TEU NOME ✓',tap:'MANDA A UM AMIGO AGORA 📤',pass:'PASSASTE ✓',fin:'«NA» DUAS VEZES ✓',
  tagH:'OLÁ, O MEU NOME É',tagA:'O TEU NOME',sign:['MAIS VALE UM','PÁSSARO NA','NA MÃO'],dup:'NA',
  b1:'PIZZA',b2:'HAMBÚRGUER',end:['QUANTOS','PASSASTE?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'GUARDAR',name:'DELEGADO BARBOSA',intro:'SÓ 5 % PASSAM EM TODOS'},
};
// Phasen: Start-Satz je Prüfung, Countdown-Sätze, Antwort-Satz
const PH=[{s:2,cd:[],a:5,end:6},{s:6,cd:[8,9,10],a:11,end:13},{s:13,cd:[15,16,17],a:18,end:19},{s:19,cd:[21,22,23],a:24,end:25},{s:25,cd:[27,28,29],a:30,end:31}];
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
// ---------- Bühnen ----------
const panel=(ch:any,op=1)=><g opacity={op}><rect x={84} y={486} width={912} height={700} rx={40} fill="#000" opacity={.3} transform="translate(10 16)"/><rect x={84} y={486} width={912} height={700} rx={40} fill="url(#pan)" stroke={N} strokeWidth={10}/>{ch}</g>;
const numc=(x:number,y:number,n:number,hi=false)=><g transform={`translate(${x} ${y})`}><circle r={40} fill={hi?G:N} stroke="#fff" strokeWidth={5}/><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff">{n}</text></g>;

// P2 Seile: acht gleichfarbige, stark verknotete Seile (keine Farbhilfe), nur Seil 6 endet am Geschenk
const RX=(i:number)=>172+i*105.1;const PERM=[4,7,1,5,0,3,6,2];const TGT=5;
const crPath=(pts:number[][])=>{let d=`M${pts[0][0]} ${pts[0][1]}`;for(let k=0;k<pts.length-1;k++){const p0=pts[Math.max(0,k-1)],p1=pts[k],p2=pts[k+1],p3=pts[Math.min(pts.length-1,k+2)];
 const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+=` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;}return d;};
const WPX=(i:number,k:number)=>172+((rnd(i*7+k*13+5)*0.85+((i+k*3)%8)/8*0.15)%1)*736;
const ROPES=PERM.map((e,i)=>crPath([[RX(i),600],[RX(i),640],[WPX(i,1),720],[WPX(i,2),800],[WPX(i,3),880],[WPX(i,4),960],[RX(e),1030],[RX(e),1065]]));
const gift=(x:number,y:number,s=1)=><g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-52} y={-40} width={104} height={80} rx={8} fill={R} stroke={N} strokeWidth={6}/><rect x={-60} y={-56} width={120} height={26} rx={6} fill={R} stroke={N} strokeWidth={6}/><rect x={-9} y={-56} width={18} height={96} fill={Y} stroke={N} strokeWidth={3}/><path d="M0 -56 Q-34 -92 -40 -64 Q-30 -52 0 -56 Q30 -52 40 -64 Q34 -92 0 -56Z" fill={Y} stroke={N} strokeWidth={4}/></g>;
const P1=(t:number,ans:number)=>panel(<g>
 {ROPES.map((d,i)=><g key={i}><path d={d} fill="none" stroke={N} strokeWidth={22} strokeLinecap="round"/><path d={d} fill="none" stroke="#dcc184" strokeWidth={12} strokeLinecap="round"/></g>)}
 {PERM.map((_,i)=><g key={'h'+i}>{numc(RX(i),548,i+1,t>=ans&&i===TGT)}</g>)}
 {PERM.map((e,i)=>i===TGT?null:<g key={'f'+i}>{[-10,0,10].map(k=><line key={k} x1={RX(e)} y1={1065} x2={RX(e)+k} y2={1088} stroke="#a8874a" strokeWidth={5} strokeLinecap="round"/>)}</g>)}
 {gift(RX(PERM[TGT]),1110,.72)}
 {t>=ans&&<path d={ROPES[TGT]} pathLength={1} fill="none" stroke={Y} strokeWidth={12} strokeLinecap="round" strokeDasharray={`${cl((t-ans)/.9)} 2`}/>}</g>);
// P3 „Was gehört dir?“ – kein Namensschild-Text vorab: Fragezeichen + Leute, die es benutzen; Auflösung: Schild „DEIN NAME“
const P2=(t:number,ans:number,X:any)=>{const u=t>=ans?PB(t,ans,.4):0;return panel(<g>
 {u===0&&<g transform={`translate(540 830) scale(${1+.04*Math.sin(t*4)})`}><circle r={190} fill="#fff" stroke={N} strokeWidth={10}/><text y={75} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={250} fill={N}>?</text></g>}
 {u===0&&[[230,620,'🗣️'],[850,620,'🗣️'],[230,1060,'🗣️'],[850,1060,'🗣️']].map(([x,y,e],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t*3+i)*6})`}><text textAnchor="middle" fontSize={110}>{e as string}</text></g>)}
 {u>0&&<g transform={`translate(540 836) scale(${u}) rotate(-4)`}><rect x={-330} y={-170} width={660} height={340} rx={36} fill="#fff" stroke={N} strokeWidth={10}/><rect x={-330} y={-170} width={660} height={90} rx={36} fill={R} stroke={N} strokeWidth={10}/>
  <text y={70} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={Math.min(110,600/(0.62*X.tagA.length))} fill="#1f4fbf">{X.tagA}</text></g>}</g>);};
// P4 Zahnrad-Kette im Look der Zahnrad-Videos (Holzbrett, farbige Räder, Schatten). Beschriftung 1-4-2-3 -> gleiche Richtung wie 1: Zahnrad 2
const GP=[[360,730,95,1],[450,860,80,4],[605,880,95,2],[745,810,80,3]];
const ZCOL=['#e76f51','#2a9d8f','#e9c46a','#3d7ea6'];
const gearPath=(r:number)=>{const n=Math.round(2*Math.PI*r/40);let d='';for(let i=0;i<n*2;i++){const a0=i/(n*2)*Math.PI*2,a1=(i+1)/(n*2)*Math.PI*2,rr=i%2?r*.82:r;d+=(i?'L':'M')+(Math.cos(a0)*rr).toFixed(1)+' '+(Math.sin(a0)*rr).toFixed(1)+'L'+(Math.cos(a1)*rr).toFixed(1)+' '+(Math.sin(a1)*rr).toFixed(1);}return d+'Z';};
const dirPill=(x:number,y:number,cw:boolean,sc:number)=><g transform={`translate(${x} ${y}) scale(${sc})`}><rect x={-52} y={-30} width={104} height={56} rx={16} fill={cw?G:R} stroke={N} strokeWidth={5}/><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={42} fill="#fff">{cw?'↻':'↺'}</text></g>;
const P3=(t:number,ans:number)=>{const tau=t>=ans?t-ans:0;return <g>
 <rect x={84} y={486} width={912} height={700} rx={30} fill="#000" opacity={.3} transform="translate(10 16)"/>
 <rect x={84} y={486} width={912} height={700} rx={30} fill="url(#zb)" stroke="#3b2414" strokeWidth={9}/><rect x={102} y={504} width={876} height={664} rx={22} fill="url(#zp)"/>
 <g transform="translate(540 850) scale(1.5) translate(-570 -805)">
 {GP.map(([x,y,r,lab],i)=>{const d=i%2===0?1:-1;const a=d*tau*45*95/r+i*7;return <g key={i}>
  <g transform={`translate(${x} ${y}) rotate(${a})`} filter="url(#zds)"><path d={gearPath(r)} fill={`url(#zg${i})`} stroke="#1e1712" strokeWidth={6} strokeLinejoin="round"/><circle r={r*.6} fill="none" stroke="#1e1712" strokeWidth={4} opacity={.5}/></g>
  <circle cx={x} cy={y} r={38} fill="#fff" stroke={N} strokeWidth={6}/><text x={x} y={y+19} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={52} fill={N}>{lab}</text>
  {(i===0||t>=ans)&&dirPill(x,i%2?y+r+44:y-r-48,d>0,i===0?1:PB(t,ans+.15*i,.3))}
  {t>=ans&&lab===2&&<circle cx={x} cy={y} r={r+22} fill="none" stroke={G} strokeWidth={10} opacity={cl((t-ans)/.3)}/>}
 </g>;})}</g></g>;};
// P1 Emoji-Challenge: Kommentar-Button gedrückt halten -> Emoji wählen
const P0=(t:number)=>{const press=.5+.5*Math.sin(t*3.2);const k=Math.floor(t*2.2)%6;return panel(<g>
 <g transform={`translate(540 940) scale(${1-.06*press})`}><circle r={150} fill="#fff" stroke={N} strokeWidth={10}/>
  <path d="M-80 -60 h160 a30 30 0 0 1 30 30 v70 a30 30 0 0 1 -30 30 h-90 l-50 40 v-40 h-20 a30 30 0 0 1 -30 -30 v-70 a30 30 0 0 1 30 -30Z" fill={N}/>
  {[-40,0,40].map(x=><circle key={x} cx={x} cy={5} r={11} fill="#fff"/>)}</g>
 <text x={655} y={1120-press*30} textAnchor="middle" fontSize={130} transform={`rotate(-20 655 ${1100-press*30})`}>👆</text>
 <g transform={`translate(540 650) scale(${.9+.1*press})`}><rect x={-360} y={-80} width={720} height={160} rx={80} fill="#1d2540" stroke="#fff" strokeWidth={6}/>
  {['😂','😍','😮','😢','😡','👍'].map((e,i)=><text key={i} x={-300+i*120} y={i===k?28:38} textAnchor="middle" fontSize={i===k?100:80}>{e}</text>)}</g></g>);};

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
export const Pruef7:React.FC<{lang:string;cap?:boolean;p2?:boolean}>=({lang,cap,p2})=>{
 const X=L[lang];const t=useCurrentFrame()/30;const S=sents(X.W);const s=(k:number)=>S[k].a;const D=X.W.duration;
 let cur=PH.findIndex((p,i)=>t>=s(p.s)-(i===0?9:.15)&&t<s(p.end)-.15);const outro=t>=s(31)-.15;if(outro)cur=-1;
 const done=(i:number)=>t>=s(PH[i].a);const ph=cur>=0?PH[cur]:null;const ansT=ph?s(ph.a)-.05:99;
 const cdOn=ph&&ph.cd.length&&t>=s(ph.cd[0])-.05&&t<s(ph.a)-.05;
 const qOn=ph&&!cdOn&&!(t>=ansT&&t<ansT+1.5&&cur!==0);
 const loop=t>D-.5;
 let stage:any=null;
 if(cur===0||loop)stage=P0(t);if(cur===1)stage=P1(t,ansT);if(cur===2)stage=P2(t,ansT,X);if(cur===3)stage=P3(t,ansT);if(cur===4)stage=P5(t,ansT,X);
 const pop=ph?PB(t,s(ph.s)-.2,.35):0;
 return <AbsoluteFill style={{background:'#16294a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <radialGradient id="bgp" cx=".5" cy=".3" r=".9"><stop offset="0" stopColor="#2c4f86"/><stop offset=".6" stopColor="#1a3260"/><stop offset="1" stopColor="#0c1934"/></radialGradient>
    <linearGradient id="pan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#36537f"/><stop offset="1" stopColor="#223a62"/></linearGradient>
    <linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd0f5" stopOpacity=".85"/><stop offset="1" stopColor="#2f86c9" stopOpacity=".9"/></linearGradient>
    <marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="#fff" stroke="#1d2540" strokeWidth="1"/></marker><linearGradient id="zb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c99a64"/><stop offset="1" stopColor="#9c7140"/></linearGradient>
    <pattern id="zp" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="22" cy="22" r="5" fill="#6e4e2c" opacity=".55"/></pattern>
    {ZCOL.map((c,i)=><radialGradient key={i} id={'zg'+i} cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#fff" stopOpacity=".5"/><stop offset=".3" stopColor={c}/><stop offset="1" stopColor={c}/></radialGradient>)}
    <filter id="zds" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="8"/><feOffset dx="9" dy="12"/><feComponentTransfer><feFuncA type="linear" slope=".45"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="bk"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves={2} seed={Math.floor(t*12)}/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .05 0"/></filter>
   </defs>
   <rect width={1080} height={1920} fill="url(#bgp)"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(rnd(i)*1080+t*8*(i%3-1))%1080} cy={rnd(i+40)*1900} r={40+rnd(i+9)*90} fill="#9cc3ff" opacity={.06+.04*Math.sin(t+i)} filter="url(#bk)"/>)}
   {stage&&<g transform={p2&&!loop?camTransform(cam(t,{beats:PH.flatMap(p=>[s(p.s)-.2,...(p.cd.length?[s(p.cd[0])]:[]),s(p.a)]),kicks:PH.map(p=>s(p.a))}),540,836):`translate(540 836) scale(${loop?1:.96+.04*pop}) translate(-540 -836)`}>{stage}</g>}
   {/* Fortschritt */}
   {[0,1,2,3,4].map(i=>{const ok=done(i);const act=cur===i;return <g key={i} transform={`translate(${430+i*120} 1560)`}><circle r={46} fill={ok?G:act?Y:'#2e4a78'} stroke={N} strokeWidth={7}/><text y={19} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={ok?'#fff':N}>{ok?'✓':i+1}</text></g>;})}
   <ellipse cx={200} cy={1870} rx={150} ry={26} fill="#000" opacity={.4}/>
   {fig(200,1870,'pf5_'+lang,BR,X.name,.85,{hat:'black',look:8,arm:(t>=ansT&&t<ansT+2.5)||outro?'up':'down'})}
   {vign}
   <rect width={1080} height={1920} filter="url(#grain)"/>
   {cdOn&&countdown(t,S,ph!.cd)}
   {ph&&cur!==0&&cur<4&&stamp(t,ansT,1.4,['',X.nr,X.found,X.gr][cur],Math.max(520,['',X.nr,X.found,X.gr][cur].length*52+120),80)}
   {cur===4&&stamp(t,ansT,1.6,X.fin,Math.max(480,X.fin.length*56+120),86)}
   {flash(t,ph?s(ph.a):-9)}
  </svg>
  {ph&&<div style={{position:'absolute',left:0,right:0,top:96,textAlign:'center',transform:`scale(${pop})`}}>
   <span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:44,padding:'8px 28px',borderRadius:18,border:`6px solid ${N}`}}>{cur===4?X.last:`${X.lbl} ${cur+1}/5`}</span></div>}
  {qOn&&<div style={{position:'absolute',left:90,right:90,top:200,textAlign:'center',transform:`scale(${pop})`}}>
   <span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:X.q[cur].length>26?54:62,lineHeight:1.12,padding:'20px 34px',borderRadius:28,border:`7px solid ${N}`,boxShadow:'0 10px 0 #0b1d33'}}>{X.q[cur]}</span></div>}
  {cur===0&&t<s(2)&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:R,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:48,padding:'10px 30px',borderRadius:20,border:`6px solid ${N}`,transform:`rotate(-3deg) scale(${PB(t,.1,.35)})`}}>{X.intro}</span></div>}
  {cur===1&&t>=s(12)-.1&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(12)-.1,.3)})`}}>{X.exp}</span></div>}
  {cur===0&&t>=s(4)-.1&&<div style={{position:'absolute',left:0,right:0,top:1240,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'12px 30px',borderRadius:22,border:`7px solid ${N}`,boxShadow:'0 8px 0 #0b1d33',transform:`scale(${PB(t,s(4)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {EMO[lang]}</span></div>}
  {outro&&!loop&&<div style={{position:'absolute',left:90,right:90,top:300,textAlign:'center'}}>
   <div style={{transform:`scale(${PB(t,s(31)-.15,.4)})`}}><div style={{fontFamily:FONT,fontWeight:700,fontSize:96,color:Y,lineHeight:1.05,textShadow:'0 8px 0 #0b1d33'}}>{X.end[0]}<br/>{X.end[1]}</div>
    <div style={{marginTop:36,display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:62,padding:'12px 34px',borderRadius:26,border:`8px solid ${N}`}}>{X.endS}</div></div>
   {t>=s(33)-.1&&<div style={{marginTop:70,transform:`scale(${PB(t,s(33)-.1,.35)})`}}><svg width={120} height={152} viewBox="-75 -95 150 190"><path d="M-60 -85 h120 v170 l-60 -45 l-60 45Z" fill={Y} stroke={N} strokeWidth={9} strokeLinejoin="round"/></svg>
    <div style={{display:'inline-block',marginTop:10,background:'#fff',color:N,fontFamily:FONT,fontWeight:700,fontSize:56,padding:'8px 30px',borderRadius:18,border:`6px solid ${N}`}}>{X.save}</div></div>}
   
  </div>}
  {outro&&!loop&&t>=s(32)-.1&&<div style={{position:'absolute',left:0,right:0,top:1130,textAlign:'center'}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(32)-.1,.35)})`}}>{X.shr}</span></div>}
  {cap&&<Caps W={X.W} t={t}/>}
 </AbsoluteFill>;
};
export const Pruef7DE:React.FC=()=><Pruef7 lang="de" p2/>; export const Pruef7DEp2:React.FC=()=><Pruef7 lang="de" p2/>; export const Pruef7EN:React.FC=()=><Pruef7 lang="en" p2/>;
export const Pruef7ES:React.FC=()=><Pruef7 lang="es" p2/>; export const Pruef7PT:React.FC=()=><Pruef7 lang="pt" p2/>;

