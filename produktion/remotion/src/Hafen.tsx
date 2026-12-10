import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,cam,flash,vign} from './kit';
import {Hiker} from './BrueckeArt';
import WD from './w_hf_de.json'; import WE from './w_hf_en.json'; import WS from './w_hf_es.json'; import WP from './w_hf_pt.json'; import WF from './w_hf_fr.json';
// NEUAUFLAGE Leiter/Schiff (KZ060) als Fischerboot im Hafen bei Flut. 10 Sprossen, 25 cm, unterste berührt Wasser, Wasser +1 m -> KEINE (Boot schwimmt).
// 21 Sätze: 0 Frage · 1 Hafen · 2 Leiter 10 · 3 25 cm · 4 unterste berührt · 5 Flut +1 m · 6 wie viele · 7 Kommentare · 8-10 Countdown · 11 Lösung: · 12 Keine
// 13 Falle 1 m / 25 cm = 4 · 14 Boot schwimmt · 15 steigt mit · 16 Leiter am Boot · 17 unterste berührt weiter · 18 Hattest du · 19 Button · 20 Emoji
const L:any={
 de:{W:WD,nm:'JAN',sol:'LÖSUNG',ans:'KEINE EINZIGE!',cm:'25 CM',m:'+1 M',four:'4 SPROSSEN?',
  cards:{0:['WIE VIELE SPROSSEN','SIND UNTER WASSER?'],2:['LEITER MIT','10 SPROSSEN'],3:['ABSTAND:','25 CM'],4:['UNTERSTE SPROSSE','BERÜHRT DAS WASSER'],5:['FLUT:','WASSER +1 METER'],6:['WIE VIELE SPROSSEN','UNTER WASSER?'],7:['DEINE ZAHL IN DIE','KOMMENTARE!'],13:['DIE FALLE:','1 M ÷ 25 CM = 4'],14:['ABER DAS BOOT','SCHWIMMT!'],15:['WASSER STEIGT →','BOOT STEIGT MIT'],16:['DIE LEITER HÄNGT','AM BOOT'],17:['UNTER WASSER:','0 SPROSSEN'],18:['HATTEST DU ES?']}},
 en:{W:WE,nm:'SAM',sol:'ANSWER',ans:'NOT A SINGLE ONE!',cm:'25 CM',m:'+1 M',four:'4 RUNGS?',
  cards:{0:['HOW MANY RUNGS','END UP UNDER WATER?'],2:['LADDER WITH','10 RUNGS'],3:['SPACING:','25 CM'],4:['BOTTOM RUNG','TOUCHES THE WATER'],5:['TIDE:','WATER +1 METER'],6:['HOW MANY RUNGS','UNDER WATER?'],7:['COMMENT','YOUR NUMBER!'],13:['THE TRAP:','1 M ÷ 25 CM = 4'],14:['BUT THE BOAT','FLOATS!'],15:['WATER RISES →','BOAT RISES TOO'],16:['THE LADDER HANGS','ON THE BOAT'],17:['UNDER WATER:','0 RUNGS'],18:['DID YOU GET IT?']}},
 es:{W:WS,nm:'PACO',sol:'SOLUCIÓN',ans:'¡NINGUNO!',cm:'25 CM',m:'+1 M',four:'¿4 PELDAÑOS?',
  cards:{0:['¿CUÁNTOS PELDAÑOS','ACABAN BAJO EL AGUA?'],2:['ESCALERA DE','10 PELDAÑOS'],3:['DISTANCIA:','25 CM'],4:['EL DE ABAJO','TOCA EL AGUA'],5:['MAREA:','AGUA +1 METRO'],6:['¿CUÁNTOS PELDAÑOS','BAJO EL AGUA?'],7:['¡ESCRIBE','TU NÚMERO!'],13:['LA TRAMPA:','1 M ÷ 25 CM = 4'],14:['¡PERO EL BARCO','FLOTA!'],15:['SUBE EL AGUA →','SUBE EL BARCO'],16:['LA ESCALERA','CUELGA DEL BARCO'],17:['BAJO EL AGUA:','0 PELDAÑOS'],18:['¿LO SABÍAS?']}},
 pt:{W:WP,nm:'ZECA',sol:'SOLUÇÃO',ans:'NENHUM!',cm:'25 CM',m:'+1 M',four:'4 DEGRAUS?',
  cards:{0:['QUANTOS DEGRAUS','FICAM DEBAIXO DE ÁGUA?'],2:['ESCADA COM','10 DEGRAUS'],3:['DISTÂNCIA:','25 CM'],4:['O DE BAIXO','TOCA NA ÁGUA'],5:['MARÉ:','ÁGUA +1 METRO'],6:['QUANTOS DEGRAUS','DEBAIXO DE ÁGUA?'],7:['ESCREVE','O TEU NÚMERO!'],13:['A ARMADILHA:','1 M ÷ 25 CM = 4'],14:['MAS O BARCO','FLUTUA!'],15:['A ÁGUA SOBE →','O BARCO SOBE'],16:['A ESCADA ESTÁ','PRESA AO BARCO'],17:['DEBAIXO DE ÁGUA:','0 DEGRAUS'],18:['ACERTASTE?']}},
 fr:{W:WF,nm:'YANN',sol:'SOLUTION',ans:'AUCUN !',cm:'25 CM',m:'+1 M',four:'4 BARREAUX ?',
  cards:{0:['COMBIEN DE BARREAUX',"FINISSENT SOUS L'EAU ?"],2:['ÉCHELLE DE','10 BARREAUX'],3:['ÉCART :','25 CM'],4:['LE BARREAU DU BAS',"TOUCHE L'EAU"],5:['MARÉE :',"L'EAU +1 MÈTRE"],6:['COMBIEN DE BARREAUX',"SOUS L'EAU ?"],7:['ÉCRIS TON','NOMBRE !'],13:['LE PIÈGE :','1 M ÷ 25 CM = 4'],14:['MAIS LE BATEAU','FLOTTE !'],15:["L'EAU MONTE →",'LE BATEAU AUSSI'],16:["L'ÉCHELLE PEND",'AU BATEAU'],17:["SOUS L'EAU :",'0 BARREAU'],18:["TU L'AVAIS ?"]}},
};
const EMO:any={de:'GEDRÜCKT HALTEN → EMOJI',en:'PRESS & HOLD → EMOJI',es:'MANTÉN PULSADO → EMOJI',pt:'SEGURA → EMOJI',fr:'RESTE APPUYÉ → EMOJI'};
const WL0=1360,RISE=160,SP=40,BX=430;
const FISH={jacket:'#f2c230',jacketD:'#c99a12',hat:'beanie' as const,hatC:'#1d3557',hair:'#5a3a22',skin:'#e8b48a'};
const big=(t:number,a:number,txt:string,bg:string,fg:string,rot=-5)=>{const p=PB(t,a,.35);const sz=Math.min(100,860/(txt.length*.6));const w=txt.length*sz*.6+130;
 return <g transform={`translate(540 300) rotate(${rot}) scale(${p})`}><rect x={-w/2+8} y={-92} width={w} height={200} rx={28} fill="#000" opacity={.3}/><rect x={-w/2} y={-100} width={w} height={200} rx={28} fill={bg} stroke={N} strokeWidth={12}/><text y={sz*.36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={sz} fill={fg}>{txt}</text></g>;};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:450,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
const Hafen:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  // echte Flut (Lösung): ab Satz 15
  const rise=t>=s(15)?eio(cl((t-s(15))/Math.max(1.2,e(15)-s(15)))):0;
  const wl=WL0-RISE*rise;const bob=Math.sin(t*1.6)*4;const by=wl+bob; // Boot schwimmt
  // Denkfehler-Wasser (Satz 13): Linie steigt, Boot bleibt
  const ghost=t>=s(13)&&t<s(14)?eio(cl((t-s(13))/Math.max(1,e(13)-s(13)-.3))):0;
  const gwl=WL0-RISE*ghost;const wet=Math.min(4,Math.floor(ghost*4+.001));
  const rungs=[...Array(10)].map((_,i)=>by-i*SP);
  const hiR=(t>=s(4)&&t<s(5))||(t>=s(17)&&t<s(18));
  const waves=(y:number,op:number,ph:number)=>[...Array(8)].map((_,i)=><path key={'w'+ph+i} d={`M${-40+i*150+((t*30+ph)%150)} ${y} q37 -14 75 0 t75 0`} stroke="#bfe3ff" strokeWidth={5} fill="none" opacity={op}/>);
  return <AbsoluteFill style={{background:'#2b1f4d'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2a6b"/><stop offset=".55" stopColor="#e0607e"/><stop offset="1" stopColor="#ffb86b"/></linearGradient>
     <linearGradient id="hsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f78c4" stopOpacity=".92"/><stop offset="1" stopColor="#123a74" stopOpacity=".98"/></linearGradient>
     <linearGradient id="hhull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset="1" stopColor="#dfe7ef"/></linearGradient>
     <linearGradient id="hwall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a8fa3"/><stop offset="1" stopColor="#6d7286"/></linearGradient>
    </defs>
    <g transform={cam(t,dur,s(11),540,1150)}>
     <rect width={1080} height={1920} fill="url(#hsky)"/>
     <circle cx={250} cy={980} r={120} fill="#ffd27a" opacity={.9}/>
     {/* Hafenhäuser hinten */}
     {[[0,880,120],[120,840,100],[220,900,90],[310,860,110],[600,870,120],[720,830,100]].map(([x,y,w],i)=><g key={'hh'+i}><rect x={x} y={y} width={w} height={420} fill={['#5b3b6e','#6a4479','#4e3563','#5f3f73','#563a6b','#674276'][i]} stroke={N} strokeWidth={4}/><path d={`M${x-6} ${y} L${x+w/2} ${y-50} L${x+w+6} ${y}Z`} fill="#3b2550" stroke={N} strokeWidth={4}/>
       {[0,1].map(k=><rect key={k} x={x+w*.2+k*w*.4} y={y+40} width={w*.2} height={34} fill={Y} opacity={.7}/>)}</g>)}
     {/* Kaimauer rechts */}
     <rect x={880} y={1000} width={220} height={920} fill="url(#hwall)" stroke={N} strokeWidth={6}/>
     {[...Array(12)].map((_,i)=><line key={'kw'+i} x1={880} y1={1060+i*70} x2={1100} y2={1060+i*70} stroke={N} strokeWidth={3} opacity={.35}/>)}
     <rect x={870} y={985} width={230} height={30} rx={6} fill="#a7acbe" stroke={N} strokeWidth={6}/>
     <g transform="translate(940 985)"><rect x={-18} y={-40} width={36} height={40} rx={8} fill="#3b3b4a" stroke={N} strokeWidth={4}/></g>
     {/* Pegelstange */}
     <g>
      <rect x={810} y={880} width={40} height={1040} fill="#fff" stroke={N} strokeWidth={5}/>
      {[...Array(26)].map((_,i)=>{const y=WL0-(i-14)*SP;return <rect key={'pg'+i} x={812} y={y-SP} width={36} height={SP/2} fill={R} opacity={.85}/>;})}
      <line x1={790} y1={WL0} x2={870} y2={WL0} stroke={N} strokeWidth={5}/>{tag(752,WL0,'0',Y,N,34)}
      {(t>=s(5)&&t<s(8))||t>=s(15)?<g opacity={t>=s(15)?1:PB(t,s(5),.3)}><line x1={790} y1={WL0-RISE} x2={870} y2={WL0-RISE} stroke={N} strokeWidth={5}/>{tag(735,WL0-RISE,X.m,'#2f9e44','#fff',34)}
        <path d={`M830 ${WL0-12} L830 ${WL0-RISE+22}`} stroke="#2f9e44" strokeWidth={8}/><path d={`M816 ${WL0-RISE+30} L830 ${WL0-RISE+8} L844 ${WL0-RISE+30}Z`} fill="#2f9e44" stroke={N} strokeWidth={3}/></g>:null}
     </g>
     {/* Boot */}
     <g transform={`translate(${BX} ${by})`}>
      <line x1={-60} y1={-380} x2={-60} y2={-640} stroke={N} strokeWidth={10}/><path d="M-60 -640 L40 -610 L-60 -580Z" fill={R} stroke={N} strokeWidth={5}/>
      <rect x={-250} y={-520} width={200} height={140} rx={10} fill="#e9eef5" stroke={N} strokeWidth={7}/>
      {[-220,-150].map(x=><rect key={x} x={x} y={-495} width={50} height={46} rx={8} fill="#9fd3f0" stroke={N} strokeWidth={5}/>)}
      <path d="M-330 -380 L320 -380 L270 110 Q0 150 -250 110Z" fill="url(#hhull)" stroke={N} strokeWidth={8} strokeLinejoin="round"/>
      <path d="M-326 -380 L316 -380 L310 -320 L-320 -320Z" fill="#c0392b" stroke={N} strokeWidth={6}/>
      <path d="M-300 -60 L290 -60" stroke="#2f5fd0" strokeWidth={14}/>
      <text x={-40} y={-200} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill="#2f5fd0">LUNA</text>
      <circle cx={-200} cy={-200} r={26} fill="#fff" stroke={N} strokeWidth={6}/><circle cx={-200} cy={-200} r={12} fill="none" stroke={N} strokeWidth={4}/>
      {/* Fischer */}
      <g transform={`translate(80 -380) scale(.62) translate(-80 380)`}><Hiker x={80} y={-380} {...FISH} step={0} face={10}/></g>
      {/* Leiter an der Bordwand (vor dem Rumpf) */}
      <g>
       <path d="M150 -392 q0 -26 20 -26 M240 -392 q0 -26 20 -26" stroke={N} strokeWidth={8} fill="none"/>
       <rect x={146} y={-392} width={14} height={392} fill="#8b5a2b" stroke={N} strokeWidth={4}/><rect x={246} y={-392} width={14} height={392} fill="#8b5a2b" stroke={N} strokeWidth={4}/>
       {rungs.map((ry,i)=>{const yy=-i*SP;const isBottom=i===0;const g=ghost>0&&i>=1&&i<=4&&(by+yy)>=gwl-2;const col=hiR&&isBottom?'#2f9e44':g?R:'#c98d4e';
         return <g key={'r'+i}><rect x={150} y={yy-8} width={106} height={16} rx={6} fill={col} stroke={N} strokeWidth={4}/></g>;})}
      </g>
     </g>
     {/* Wasser vor dem Rumpf */}
     <rect x={-20} y={wl} width={1120} height={1920-wl+40} fill="url(#hsea)"/>
     <path d={`M-20 ${wl} Q270 ${wl-10+bob} 540 ${wl} T1100 ${wl}`} stroke="#d8f0ff" strokeWidth={7} fill="none"/>
     {waves(wl+60,.6,0)}{waves(wl+160,.45,70)}{waves(wl+300,.3,30)}
     {/* Denkfehler-Wasser */}
     {ghost>0&&<g><rect x={-20} y={gwl} width={1120} height={WL0-gwl} fill="#5aa9ff" opacity={.35}/><line x1={-20} y1={gwl} x2={1100} y2={gwl} stroke="#bfe3ff" strokeWidth={6} strokeDasharray="18 12"/>
       {wet>0&&tag(BX+330,by-100,`${wet}`,R,'#fff',60)}</g>}
     {/* Abstandsmaß (Satz 3) */}
     {t>=s(3)&&t<s(5)&&<g transform={`translate(${BX+290} ${by})`} opacity={PB(t,s(3),.3)}><line x1={0} y1={-SP} x2={0} y2={0} stroke={Y} strokeWidth={6}/><path d="M-10 -40 L10 -40 M-10 0 L10 0" stroke={Y} strokeWidth={6}/>{tag(80,-20,X.cm,Y,N,30)}</g>}
     {/* Name */}
     {tag(BX+80,by-600,X.nm,'#f2c230',N,30)}
    </g>
    {vign}
    {t>=s(13)&&t<s(14)&&wet>=4&&big(t,s(13)+.8*(e(13)-s(13)),X.four,C,R,4)}
    {!(t>=s(8)-.05&&t<s(11))&&t<s(11)&&cards(t,S,X.cards,[6])}
    {t>=s(13)&&!(t>=s(13)+.75*(e(13)-s(13))&&t<s(14))&&cards(t,S,X.cards,[14,17])}
    {countdown(t,S,[8,9,10])}
    {stamp(t,s(11),Math.max(.9,s(12)-s(11)),X.sol)}
    {t>=s(12)&&t<s(13)&&big(t,s(12),X.ans,'#2f9e44','#fff')}
    {flash(t,s(12))}
   </svg>
   {cap&&t<s(8)-.05&&<Caps W={X.W} t={t}/>}{cap&&t>=s(12)&&t<s(18)&&<Caps W={X.W} t={t}/>}
   {t>=s(19)-.1&&<div style={{position:'absolute',left:0,right:0,top:1480,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'14px 30px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(19)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {EMO[lang]} ⚓ / 🐟</span></div>}
  </AbsoluteFill>;
};
export const HF:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Hafen lang={lang} cap={cap}/>;
