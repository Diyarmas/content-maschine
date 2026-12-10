import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,cam,flash,vign} from './kit';
import WD from './w_kz2_de.json'; import WE from './w_kz2_en.json'; import WS from './w_kz2_es.json'; import WP from './w_kz2_pt.json'; import WF from './w_kz2_fr.json';
// NEUAUFLAGE Kerzen/Stromausfall (KZ073) als Heiligabend. 5 gleiche Kerzen gleichzeitig an, nacheinander ausgepustet. Längste = zuerst aus -> Kerze 3.
// 19 Sätze: 0 Frage · 1 Strom weg · 2 fünf Kerzen · 3 nacheinander aus · 4 so sehen sie aus · 5 welche zuerst · 6 Kommentare · 7-9 Countdown · 10 Lösung: · 11 Kerze 3
// 12 gleich schnell · 13 länger gebrannt = kürzer · 14 längste = kürzeste Zeit · 15 als Erste · 16 Hattest du · 17 Button · 18 Emoji
const L:any={
 de:{W:WD,sol:'LÖSUNG',ans:'KERZE 3!',
  cards:{0:['WELCHE KERZE WURDE','ZUERST AUSGEPUSTET?'],1:['STROMAUSFALL','AN HEILIGABEND!'],2:['5 GLEICHE KERZEN,','ALLE GLEICHZEITIG'],3:['NACHEINANDER','AUSGEPUSTET'],4:['SO SEHEN SIE','DANACH AUS'],5:['WELCHE','ZUERST?'],6:['NUMMER IN DIE','KOMMENTARE!'],12:['ALLE BRENNEN','GLEICH SCHNELL'],13:['KÜRZER =','LÄNGER GEBRANNT'],14:['LÄNGSTE KERZE =','KÜRZESTE ZEIT'],15:['ALS ERSTE AUS:','KERZE 3!'],16:['HATTEST DU ES?']}},
 en:{W:WE,sol:'ANSWER',ans:'CANDLE 3!',
  cards:{0:['WHICH CANDLE WAS','BLOWN OUT FIRST?'],1:['POWER CUT ON','CHRISTMAS EVE!'],2:['5 EQUAL CANDLES,','ALL AT ONCE'],3:['BLOWN OUT','ONE BY ONE'],4:['THIS IS HOW','THEY LOOK AFTER'],5:['WHICH ONE','FIRST?'],6:['COMMENT','THE NUMBER!'],12:['ALL BURN AT','THE SAME SPEED'],13:['SHORTER =','BURNED LONGER'],14:['LONGEST =','BURNED SHORTEST'],15:['FIRST ONE OUT:','CANDLE 3!'],16:['DID YOU GET IT?']}},
 es:{W:WS,sol:'SOLUCIÓN',ans:'¡LA VELA 3!',
  cards:{0:['¿QUÉ VELA SE','APAGÓ PRIMERO?'],1:['¡APAGÓN EN','NOCHEBUENA!'],2:['5 VELAS IGUALES,','TODAS A LA VEZ'],3:['APAGADAS','UNA TRAS OTRA'],4:['ASÍ QUEDAN','DESPUÉS'],5:['¿CUÁL','PRIMERO?'],6:['¡ESCRIBE','EL NÚMERO!'],12:['TODAS ARDEN','IGUAL DE RÁPIDO'],13:['MÁS CORTA =','ARDIÓ MÁS TIEMPO'],14:['LA MÁS LARGA =','ARDIÓ MENOS'],15:['LA PRIMERA:','¡LA VELA 3!'],16:['¿LO SABÍAS?']}},
 pt:{W:WP,sol:'SOLUÇÃO',ans:'A VELA 3!',
  cards:{0:['QUE VELA FOI','APAGADA PRIMEIRO?'],1:['FALTA DE LUZ','NA NOITE DE NATAL!'],2:['5 VELAS IGUAIS,','TODAS JUNTAS'],3:['APAGADAS','UMA A UMA'],4:['É ASSIM QUE','FICAM DEPOIS'],5:['QUAL','PRIMEIRO?'],6:['ESCREVE','O NÚMERO!'],12:['TODAS ARDEM À','MESMA VELOCIDADE'],13:['MAIS CURTA =','ARDEU MAIS TEMPO'],14:['A MAIS COMPRIDA =','ARDEU MENOS'],15:['A PRIMEIRA:','A VELA 3!'],16:['ACERTASTE?']}},
 fr:{W:WF,sol:'SOLUTION',ans:'LA BOUGIE 3 !',
  cards:{0:['QUELLE BOUGIE A','ÉTÉ SOUFFLÉE','EN PREMIER ?'],1:['COUPURE DE COURANT','LE SOIR DE NOËL !'],2:['5 BOUGIES ÉGALES,','EN MÊME TEMPS'],3:["SOUFFLÉES L'UNE",'APRÈS L\'AUTRE'],4:['VOICI LES','BOUGIES APRÈS'],5:['LAQUELLE EN','PREMIER ?'],6:['ÉCRIS LE','NUMÉRO !'],12:['ELLES BRÛLENT','À LA MÊME VITESSE'],13:['PLUS COURTE','= PLUS DE TEMPS'],14:['LA PLUS LONGUE =','A BRÛLÉ LE MOINS'],15:['LA PREMIÈRE :','LA BOUGIE 3 !'],16:["TU L'AVAIS ?"]}},
};
const EMO:any={de:'GEDRÜCKT HALTEN → EMOJI',en:'PRESS & HOLD → EMOJI',es:'MANTÉN PULSADO → EMOJI',pt:'SEGURA → EMOJI',fr:'RESTE APPUYÉ → EMOJI'};
const XS=[200,370,540,710,880],BASE=1200,FULL=380,FIN=[.55,.38,.78,.25,.66],RANK=[3,4,1,5,2];
const big=(t:number,a:number,txt:string,bg:string,fg:string,rot=-5)=>{const p=PB(t,a,.35);const sz=Math.min(110,860/(txt.length*.6));const w=txt.length*sz*.6+140;
 return <g transform={`translate(540 300) rotate(${rot}) scale(${p})`}><rect x={-w/2+8} y={-92} width={w} height={200} rx={28} fill="#000" opacity={.3}/><rect x={-w/2} y={-100} width={w} height={200} rx={28} fill={bg} stroke={N} strokeWidth={12}/><text y={sz*.36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={sz} fill={fg}>{txt}</text></g>;};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:480,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
const Kerzen2:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  // Licht: an bis s1, dunkel s1..s3+, wieder an ab Mitte s3
  const dark=t<s(1)+.3?cl((t-s(1))/.3):t<s(3)+.6?1:1-cl((t-s(3)-.6)/.5);
  const lit=t>=s(2)&&t<s(4);                     // Flammen an (Setup)
  const veil=t>=s(3)+.2&&t<s(4)?PB(t,s(3)+.2,.3):0; // Vorhang über dem Tisch, Reihenfolge geheim
  const fin=t>=s(4);
  const hgt=(i:number)=>fin?FIN[i]:t>=s(2)?1-.08*cl((t-s(2))/Math.max(.5,e(2)-s(2))):1;
  const solFl=t>=s(12)&&t<s(13);                 // gleiche Flammen in Erklärung
  const burnt=t>=s(13)&&t<s(16);
  const hi3=(t>=s(11)&&t<s(12))||(t>=s(14)&&t<s(16))||t>=s(16);
  const rankOn=t>=s(15);
  const flame=(x:number,y:number,k:number,sc=1)=><g key={'fl'+k} transform={`translate(${x} ${y}) scale(${sc*(1+.06*Math.sin(t*14+k))})`}>
    <circle r={70} fill="url(#kglow)"/><path d="M0 -58 Q24 -22 14 2 Q0 14 -14 2 Q-24 -22 0 -58Z" fill="#ff8a1a" stroke={N} strokeWidth={4}/><path d="M0 -34 Q12 -14 6 0 Q0 6 -6 0 Q-12 -14 0 -34Z" fill="#ffe27a"/></g>;
  const smoke=(x:number,y:number,k:number)=>[0,1].map(j=>{const ph=((t*.6+j*.5+k*.13)%1);return <path key={'sm'+k+j} d={`M${x} ${y} q${14*Math.sin(t*2+k+j)} ${-50*ph} 0 ${-110*ph} t-8 ${-80*ph}`} stroke="#c9ced8" strokeWidth={7} fill="none" opacity={.5*(1-ph)} strokeLinecap="round"/>;});
  return <AbsoluteFill style={{background:'#14213d'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <linearGradient id="kwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f5d50"/><stop offset="1" stopColor="#1f4038"/></linearGradient>
     <linearGradient id="kcloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c0392b"/><stop offset="1" stopColor="#8e2a20"/></linearGradient>
     <linearGradient id="kcan" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff8e7"/><stop offset=".6" stopColor="#f6e7c4"/><stop offset="1" stopColor="#e5cf9c"/></linearGradient>
     <radialGradient id="kglow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffd27a" stopOpacity=".7"/><stop offset="1" stopColor="#ffd27a" stopOpacity="0"/></radialGradient>
    </defs>
    <g transform={cam(t,dur,s(10),540,1100)}>
     <rect width={1080} height={1920} fill="url(#kwall)"/>
     {[...Array(9)].map((_,i)=><line key={'st'+i} x1={60+i*120} y1={0} x2={60+i*120} y2={1200} stroke="#000" strokeWidth={14} opacity={.08}/>)}
     {/* Fenster */}
     <g transform="translate(820 760)"><rect x={-140} y={-130} width={280} height={250} rx={12} fill="#0d1b3a" stroke={N} strokeWidth={9}/>
      {[...Array(12)].map((_,i)=>{const x=-120+((i*53)%240),y=-110+(((i*71)+t*40)%220);return <circle key={i} cx={x} cy={y} r={4} fill="#fff"/>;})}
      <line x1={0} y1={-130} x2={0} y2={120} stroke={N} strokeWidth={9}/><line x1={-140} y1={-5} x2={140} y2={-5} stroke={N} strokeWidth={9}/></g>
     {/* Baum */}
     <g transform="translate(70 1120) scale(.75)">
      <rect x={-22} y={-80} width={44} height={80} fill="#6b4226" stroke={N} strokeWidth={5}/>
      {[[0,-560,120],[0,-420,160],[0,-260,200]].map(([x,y,w],i)=><path key={i} d={`M${-w} ${y+200} L0 ${y} L${w} ${y+200}Z`} fill={['#2f7d4f','#2a6f45','#245f3c'][i]} stroke={N} strokeWidth={6} strokeLinejoin="round"/>)}
      {[[-50,-330,R],[60,-290,Y],[-90,-160,'#4cc9f0'],[80,-120,R],[0,-450,Y]].map(([x,y,c],i)=><circle key={i} cx={x as number} cy={y as number} r={14} fill={c as string} stroke={N} strokeWidth={4} opacity={dark>.5?.5:1}/>)}
      <path d="M0 -590 L12 -566 L38 -562 L18 -544 L22 -518 L0 -530 L-22 -518 L-18 -544 L-38 -562 L-12 -566Z" fill={Y} stroke={N} strokeWidth={4}/></g>
     {/* Deckenlampe */}
     <g transform="translate(540 640)"><line x1={0} y1={-200} x2={0} y2={0} stroke={N} strokeWidth={6}/><path d="M-80 50 L-40 0 L40 0 L80 50Z" fill="#e9c46a" stroke={N} strokeWidth={6}/>
      <circle cy={58} r={20} fill={dark>.5?'#555':'#fff6c2'} stroke={N} strokeWidth={4}/></g>
     {/* Tisch */}
     <rect x={-20} y={BASE} width={1120} height={720} fill="#6b4226" stroke={N} strokeWidth={8}/>
     <path d={`M-20 ${BASE} L1100 ${BASE} L1100 ${BASE+150} Q960 ${BASE+190} 820 ${BASE+150} Q680 ${BASE+190} 540 ${BASE+150} Q400 ${BASE+190} 260 ${BASE+150} Q120 ${BASE+190} -20 ${BASE+150}Z`} fill="url(#kcloth)" stroke={N} strokeWidth={6}/>
     {/* Kerzen */}
     {XS.map((x,i)=>{const h=FULL*hgt(i);const top=BASE-h;const dim=hi3&&i!==2&&!rankOn;const w=74;
      return <g key={'k'+i} opacity={dim?.45:1}>
       {burnt&&<rect x={x-w/2} y={BASE-FULL} width={w} height={FULL-h} rx={10} fill="none" stroke={i===2&&t>=s(14)?'#2f9e44':Y} strokeWidth={6} strokeDasharray="14 10"/>}
       {burnt&&<g opacity={PB(t,s(13)+i*.12,.3)}><rect x={x-w/2+6} y={BASE-FULL+6} width={w-12} height={Math.max(0,FULL-h-12)} rx={8} fill={i===2&&t>=s(14)?'#2f9e44':Y} opacity={.25}/></g>}
       <ellipse cx={x} cy={BASE+6} rx={58} ry={14} fill="#c9a640" stroke={N} strokeWidth={5}/>
       <rect x={x-w/2} y={top} width={w} height={h} rx={10} fill="url(#kcan)" stroke={N} strokeWidth={6}/>
       <path d={`M${x-w/2+8} ${top+6} q8 26 0 44`} stroke="#fff" strokeWidth={8} fill="none" opacity={.8} strokeLinecap="round"/>
       <path d={`M${x+10} ${top} q-2 26 6 40 q6 8 0 16`} stroke="#efe0b8" strokeWidth={10} fill="none" strokeLinecap="round"/>
       <line x1={x} y1={top} x2={x} y2={top-22} stroke={N} strokeWidth={5}/>
       {(lit&&veil<1)||solFl?flame(x,top-26,i):null}
       {fin&&!solFl&&t<s(12)&&smoke(x,top-24,i)}
       {tag(x,BASE+90,`${i+1}`,hi3&&i===2?'#2f9e44':C,hi3&&i===2?'#fff':N,44)}
       {rankOn&&<g transform={`translate(${x} ${BASE-FULL-80}) scale(${PB(t,s(15)+RANK[i]*.18,.3)})`}><circle r={40} fill={RANK[i]===1?'#2f9e44':'#fff'} stroke={N} strokeWidth={6}/><text y={15} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={RANK[i]===1?'#fff':N}>{RANK[i]}.</text></g>}
      </g>;})}
     {/* Dunkelheit */}
     <rect width={1080} height={1920} fill="#05070f" opacity={.62*dark}/>
     {lit&&veil<1&&XS.map((x,i)=><circle key={'g'+i} cx={x} cy={BASE-FULL*hgt(i)-30} r={110} fill="url(#kglow)" opacity={.8}/>)}
     {/* Vorhang: Reihenfolge bleibt geheim */}
     {veil>0&&<g opacity={veil}><rect x={60} y={BASE-FULL-90} width={960} height={FULL+150} rx={30} fill="#0b1020" stroke={N} strokeWidth={8}/>
       {[0,1,2,3,4].map(i=><text key={i} x={180+i*180} y={BASE-FULL/2+30+Math.sin(t*4+i)*10} textAnchor="middle" fontSize={70} opacity={((t*2+i)%3)<1.5?1:.35}>💨</text>)}
       <text x={540} y={BASE+20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={120} fill={Y}>?</text></g>}
    </g>
    {vign}
    {!(t>=s(7)-.05&&t<s(10))&&t<s(10)&&cards(t,S,X.cards,[5])}
    {t>=s(12)&&cards(t,S,X.cards,[15])}
    {countdown(t,S,[7,8,9])}
    {stamp(t,s(10),Math.max(.9,s(11)-s(10)),X.sol)}
    {t>=s(11)&&t<s(12)&&big(t,s(11),X.ans,'#2f9e44','#fff')}
    {flash(t,s(11))}
   </svg>
   {cap&&t<s(7)-.05&&<Caps W={X.W} t={t}/>}{cap&&t>=s(11)&&t<s(16)&&<Caps W={X.W} t={t}/>}
   {t>=s(17)-.1&&<div style={{position:'absolute',left:0,right:0,top:1470,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'14px 30px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(17)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {EMO[lang]} 🕯️ / 💡</span></div>}
  </AbsoluteFill>;
};
export const KZ2:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Kerzen2 lang={lang} cap={cap}/>;
