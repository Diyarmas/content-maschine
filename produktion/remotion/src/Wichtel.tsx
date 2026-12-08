import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,bubble,qb,tag,fig,cam,flash,vign} from './kit';
import WD from './w_wi_de.json'; import WE from './w_wi_en.json'; import WS from './w_wi_es.json'; import WP from './w_wi_pt.json'; import WF from './w_wi_fr.json';
// Wichtel-Logik: Rot "Grün lügt" · Grün "Blau lügt" · Blau "Rot und Grün lügen beide".
// Blau ehrlich -> Rot+Grün lügen -> Rot lügt => Grün ehrlich: Widerspruch. Also Blau lügt -> Grün ehrlich -> Rot lügt. Lösung: nur Grün.
// 19 Sätze: 0 Frage · 1 Regel · 2-4 Aussagen · 5 Wer ehrlich · 6 Kommentar · 7-9 Countdown · 10 Lösung: · 11 Nur Grün · 12 Blau ehrlich? · 13 Rot lügt->Grün ehrlich · 14 Widerspruch · 15 Blau lügt · 16 Rot lügt · 17 Hattest du · 18 Tippe doppelt
const L:any={
 de:{W:WD,nm:['ROT','GRÜN','BLAU'],say:[['GRÜN','LÜGT!'],['BLAU','LÜGT!'],['ROT + GRÜN','LÜGEN!']],T:'EHRLICH',F:'LÜGT',sol:'LÖSUNG',ans:'NUR GRÜN!',wid:'WIDERSPRUCH!',heart:'TIPPE DOPPELT!',
   cards:{0:['WELCHER WICHTEL','SAGT DIE WAHRHEIT?'],1:['LÜGT IMMER','ODER IMMER EHRLICH'],5:['WER IST','EHRLICH?'],6:['SCHREIB ES IN','DIE KOMMENTARE!'],12:['WENN BLAU EHRLICH:','ROT + GRÜN LÜGEN'],13:['ABER ROT LÜGT','→ GRÜN EHRLICH!'],15:['BLAU LÜGT','GRÜN HAT RECHT'],16:['ROT LÜGT AUCH'],17:['HATTEST DU ES?']}},
 en:{W:WE,nm:['RED','GREEN','BLUE'],say:[['GREEN','IS LYING!'],['BLUE','IS LYING!'],['RED + GREEN','ARE LYING!']],T:'HONEST',F:'LIAR',sol:'ANSWER',ans:'ONLY GREEN!',wid:'CONTRADICTION!',heart:'DOUBLE TAP!',
   cards:{0:['WHICH ELF IS','TELLING THE TRUTH?'],1:['ALWAYS LIES OR','ALWAYS HONEST'],5:['WHO IS','HONEST?'],6:['COMMENT','YOUR ANSWER!'],12:['IF BLUE IS HONEST:','RED + GREEN LIE'],13:['BUT RED LIES','→ GREEN HONEST!'],15:['BLUE LIES','GREEN IS RIGHT'],16:['RED LIES TOO'],17:['DID YOU GET IT?']}},
 es:{W:WS,nm:['ROJO','VERDE','AZUL'],say:[['VERDE','MIENTE!'],['AZUL','MIENTE!'],['ROJO + VERDE','MIENTEN!']],T:'HONESTO',F:'MIENTE',sol:'SOLUCIÓN',ans:'¡SOLO VERDE!',wid:'¡CONTRADICCIÓN!',heart:'¡TOCA DOS VECES!',
   cards:{0:['¿QUÉ DUENDE','DICE LA VERDAD?'],1:['MIENTE SIEMPRE O','SIEMPRE ES HONESTO'],5:['¿QUIÉN ES','HONESTO?'],6:['¡ESCRÍBELO EN LOS','COMENTARIOS!'],12:['¿AZUL HONESTO?','ENTONCES ROJO Y','VERDE MIENTEN'],13:['PERO ROJO MIENTE','→ ¡VERDE HONESTO!'],15:['AZUL MIENTE','VERDE TIENE RAZÓN'],16:['ROJO TAMBIÉN','MIENTE'],17:['¿LO ACERTASTE?']}},
 pt:{W:WP,nm:['VERMELHO','VERDE','AZUL'],say:[['O VERDE','MENTE!'],['O AZUL','MENTE!'],['VERMELHO E','VERDE MENTEM!']],T:'HONESTO',F:'MENTE',sol:'SOLUÇÃO',ans:'SÓ O VERDE!',wid:'CONTRADIÇÃO!',heart:'TOCA DUAS VEZES!',
   cards:{0:['QUAL DUENDE','DIZ A VERDADE?'],1:['MENTE SEMPRE OU','É SEMPRE HONESTO'],5:['QUEM É','HONESTO?'],6:['ESCREVE NOS','COMENTÁRIOS!'],12:['AZUL HONESTO?','ENTÃO VERMELHO','E VERDE MENTEM'],13:['VERMELHO MENTE','→ VERDE HONESTO!'],15:['O AZUL MENTE','O VERDE TEM RAZÃO'],16:['O VERMELHO','TAMBÉM MENTE'],17:['ACERTASTE?']}},
 fr:{W:WF,nm:['ROUGE','VERT','BLEU'],say:[['VERT','MENT !'],['BLEU','MENT !'],['ROUGE + VERT','MENTENT !']],T:'HONNÊTE',F:'MENT',sol:'SOLUTION',ans:'SEULEMENT VERT !',wid:'CONTRADICTION !',heart:'TAPE DEUX FOIS !',
   cards:{0:['QUEL LUTIN','DIT LA VÉRITÉ ?'],1:['MENT TOUJOURS OU','TOUJOURS HONNÊTE'],5:['QUI EST','HONNÊTE ?'],6:['ÉCRIS TA RÉPONSE','EN COMMENTAIRE !'],12:['BLEU HONNÊTE ?','ALORS ROUGE ET','VERT MENTENT'],13:['MAIS ROUGE MENT','→ VERT HONNÊTE !'],15:['BLEU MENT','VERT A RAISON'],16:['ROUGE MENT AUSSI'],17:["TU L'AS EU ?"]}},
};
const COL=['#e63946','#2a9d8f','#3a6fd8'];
const BASE=[
 {c:COL[0],hair:'short',hc:'#d9a441',skin:'#f1c7a3',h:500},
 {c:COL[1],hair:'short',hc:'#7a4a2a',skin:'#e0a77f',h:520},
 {c:COL[2],hair:'short',hc:'#1a1a1a',skin:'#f6d2b5',h:505},
];
const XS=[200,540,880], FY=1520, SC=1.28;
// Wichtelmütze relativ zum Fußpunkt (lokale Figur-Koordinaten, vor Skalierung)
const hat=(h:number,col:string,wob:number)=>{const hy=58-h;const tipx=70+wob,tipy=hy-215;
 return <g>
  <path d={`M-62 ${hy-30} Q-40 ${hy-150} ${tipx} ${tipy} Q20 ${hy-120} 62 ${hy-30}Z`} fill={col} stroke={N} strokeWidth={6} strokeLinejoin="round"/>
  <path d={`M-30 ${hy-80} Q0 ${hy-100} 30 ${hy-90}`} stroke="#000" strokeOpacity={.18} strokeWidth={10} fill="none"/>
  <rect x={-72} y={hy-50} width={144} height={36} rx={18} fill="#fff" stroke={N} strokeWidth={6}/>
  <circle cx={tipx} cy={tipy} r={22} fill="#fff" stroke={N} strokeWidth={6}/>
 </g>;};
const verdict=(x:number,y:number,txt:string,ok:boolean,p:number,q=false)=>{const sz=46;const tw=(txt.length+(q?1:0))*sz*.6;const w=tw+110;
 return <g transform={`translate(${x} ${y}) scale(${p})`}>
  <rect x={-w/2+6} y={-46} width={w} height={100} rx={26} fill="#000" opacity={.3}/>
  <rect x={-w/2} y={-52} width={w} height={100} rx={26} fill={ok?'#2f9e44':R} stroke={q?'#fff':N} strokeWidth={7} strokeDasharray={q?'16 10':undefined}/>
  <g transform={`translate(${-w/2+40} -2)`}>{ok?<path d="M-14 0 L-3 12 L16 -12" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round"/>:<path d="M-12 -12 L12 12 M12 -12 L-12 12" stroke="#fff" strokeWidth={9} strokeLinecap="round"/>}</g>
  <text x={-w/2+70+tw/2} y={15} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={sz} fill="#fff">{txt}{q?'?':''}</text></g>;};
const Wichtel:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=t>=s(10);
  // Hervorhebung: Lösung (11) und Schluss (17+) -> Grün groß, andere gedimmt
  const hiG=(t>=s(11)&&t<s(12))||t>=s(17);
  const talking=[2,3,4].findIndex(k=>t>=s(k)&&t<e(k)+.2);
  // Urteile pro Wichtel in der Erklärung
  type V={txt:string;ok:boolean;q?:boolean;a:number}|null;
  const vd:V[]=[null,null,null];
  if(t>=s(11)){vd[1]={txt:X.T,ok:true,a:s(11)};}
  if(t>=s(12)&&t<s(15)){vd[2]={txt:X.T,ok:true,q:true,a:s(12)};vd[0]={txt:X.F,ok:false,q:true,a:s(12)+.5};vd[1]={txt:X.F,ok:false,q:true,a:s(12)+.5};}
  if(t>=s(13)&&t<s(15)){vd[1]={txt:X.T,ok:true,q:false,a:s(13)+.4};}
  if(t>=s(15)){vd[2]={txt:X.F,ok:false,a:s(15)};vd[1]={txt:X.T,ok:true,a:s(15)+.4};vd[0]=null;}
  if(t>=s(16)){vd[0]={txt:X.F,ok:false,a:s(16)};}
  const shake=t>=s(14)&&t<s(15)?Math.sin(t*60)*6*(1-cl((t-s(14))/.6)):0;
  return <AbsoluteFill style={{background:'#14213d'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <linearGradient id="wwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24345e"/><stop offset="1" stopColor="#3b2a4a"/></linearGradient>
     <linearGradient id="wfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a34"/><stop offset="1" stopColor="#4a2e18"/></linearGradient>
     <radialGradient id="wglow" cx=".5" cy=".45" r=".6"><stop offset="0" stopColor="#ffd27a" stopOpacity=".35"/><stop offset="1" stopColor="#ffd27a" stopOpacity="0"/></radialGradient>
    </defs>
    <g transform={`translate(${shake} 0) ${cam(t,dur,s(11),540,1200)}`}>
     <rect width={1080} height={1920} fill="url(#wwall)"/>
     {/* Fenster mit statischem Schnee */}
     <g transform="translate(150 470)"><rect x={-110} y={-130} width={220} height={260} rx={16} fill="#0d1b3a" stroke={N} strokeWidth={10}/>
      {[[-60,-80],[30,-95],[-20,-30],[60,-20],[-70,30],[10,40],[70,80],[-40,90]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%2?6:9} fill="#fff" opacity={.85}/>)}
      <path d="M-110 90 Q-50 60 0 85 Q60 55 110 80 L110 130 L-110 130Z" fill="#eef4ff"/>
      <line x1={0} y1={-130} x2={0} y2={130} stroke={N} strokeWidth={10}/><line x1={-110} y1={0} x2={110} y2={0} stroke={N} strokeWidth={10}/></g>
     {/* Regal mit Spielzeug */}
     <g transform="translate(820 520)"><rect x={-170} y={40} width={340} height={22} rx={6} fill="#8a5a34" stroke={N} strokeWidth={6}/>
      <rect x={-140} y={-40} width={80} height={80} rx={8} fill={Y} stroke={N} strokeWidth={6}/><text x={-100} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={N}>A</text>
      <circle cx={10} cy={2} r={38} fill={R} stroke={N} strokeWidth={6}/><path d="M-28 2 Q10 -20 48 2" stroke="#fff" strokeWidth={6} fill="none"/>
      <rect x={70} y={-50} width={70} height={90} rx={10} fill="#8e6bbf" stroke={N} strokeWidth={6}/><rect x={70} y={-12} width={70} height={14} fill={Y} stroke={N} strokeWidth={4}/></g>
     {/* Girlande */}
     <path d="M0 150 Q270 230 540 150 Q810 230 1080 150" stroke="#2d6a4f" strokeWidth={26} fill="none"/>
     {[90,260,430,650,820,990].map((x,i)=><circle key={i} cx={x} cy={150+Math.sin((x/1080)*Math.PI*2)*0+ (x<540?60*Math.sin(x/540*Math.PI):60*Math.sin((x-540)/540*Math.PI))} r={14} fill={[R,Y,'#4cc9f0'][i%3]} stroke={N} strokeWidth={4}/>)}
     <rect y={1360} width={1080} height={560} fill="url(#wfloor)" stroke={N} strokeWidth={6}/>
     {[...Array(6)].map((_,i)=><line key={i} x1={0} y1={1420+i*90} x2={1080} y2={1420+i*90} stroke="#000" strokeOpacity={.15} strokeWidth={4}/>)}
     <ellipse cx={540} cy={1380} rx={560} ry={300} fill="url(#wglow)"/>
     {/* Wichtel */}
     {[0,1,2].map(i=>{const tk=talking===i;const bob=tk?Math.sin(t*10)*6:0;const big=hiG&&i===1;const dim=hiG&&i!==1;const sc=SC*(big?1.14:1)*(1+.03*PB(t,s(2+i),.25)*(tk?1:0));
       const wob=Math.sin(t*1.6+i*1.7)*0; // Mütze statisch (keine Loop-Bewegung)
       return <g key={i} opacity={dim?.45:1} style={{transition:'none'}}>
        {fig(XS[i],FY+bob,'wi'+i,BASE[i],X.nm[i],sc,{look:tk?0:(i===0?6:i===2?-6:0),grin:big},1)}
        <g transform={`translate(${XS[i]} ${FY+bob}) scale(${sc})`}>{hat(BASE[i].h,COL[i],wob)}</g>
        {tag(XS[i],FY+105,X.nm[i],COL[i],'#fff',X.nm[i].length>6?36:44)}
       </g>;})}
    </g>
    {vign}
    {/* Aussagen-Blasen: erscheinen beim Sprechen und bleiben bis zur Lösung stehen */}
    {!sol&&[0,1,2].map(i=>t>=s(2+i)&&<g key={'b'+i}>{bubble(Math.min(Math.max(XS[i],180),900),515,X.say[i],PB(t,s(2+i),.3)*(talking===i?1.06:1),X.say[i].some((l:string)=>l.length>10)?38:46)}</g>)}
    {/* Fragezeichen während Countdown */}
        {/* Urteile über den Köpfen */}
    {t<s(18)&&vd.map((v,i)=>v&&<g key={'v'+i}>{verdict(XS[i],565,v.txt,v.ok,PB(t,v.a,.3)*(X.T.length+X.F.length>13?.78:.88),v.q)}</g>)}
    {!(t>=s(7)-.05&&t<s(10))&&t<s(10)&&cards(t,S,X.cards,[5])}
    {t>=s(12)&&!(t>=s(14)-.05&&t<s(15))&&cards(t,S,X.cards,[])}
    {countdown(t,S,[7,8,9])}
    {stamp(t,s(10),Math.max(.9,s(11)-s(10)),X.sol)}
    {t>=s(11)&&t<s(12)&&(()=>{const p=PB(t,s(11),.35);const w=X.ans.length*100*.6+120;return <g transform={`translate(540 300) rotate(-5) scale(${p})`}><rect x={-w/2} y={-100} width={w} height={200} rx={28} fill={'#2f9e44'} stroke={N} strokeWidth={12}/><text y={38} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={100} fill="#fff">{X.ans}</text></g>;})()}
    {flash(t,s(11))}
    {t>=s(14)&&t<s(15)&&(()=>{const p=PB(t,s(14),.3);const w=X.wid.length*58+110;return <g transform={`translate(540 300) rotate(-7) scale(${p})`}><rect x={-w/2} y={-95} width={w} height={190} rx={26} fill={C} stroke={R} strokeWidth={16}/><text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={96} fill={R}>{X.wid}</text></g>;})()}
    {t>=s(18)&&(()=>{const p=PB(t,s(18),.35);return <g transform={`translate(540 500) scale(${p})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/>{tag(0,150,X.heart,C,N,52)}</g>;})()}
   </svg>
  </AbsoluteFill>;
};
export const WI:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=><Wichtel lang={lang}/>;
