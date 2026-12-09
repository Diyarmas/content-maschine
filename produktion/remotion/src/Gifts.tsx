import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,bubble,qb,tag,fig,cam,flash,vign} from './kit';
import WD from './w_gk_de.json'; import WE from './w_gk_en.json'; import WS from './w_gk_es.json'; import WP from './w_gk_pt.json'; import WF from './w_gk_fr.json';
// NEUAUFLAGE Truhen (KZ 039) als Weihnachtsgeschenke. Zettel: 1 'Karten hier' · 2 'nicht hier' · 3 'nicht in 1'. Genau 1 Zettel wahr -> Karten in 2 (Zettel 3 wahr).
// (alt-Vorlage) Plätzchendose. Regel: nur der Dieb lügt. Links: 'ich war's nicht' · Mitte: 'Links war's' · Rechts: 'Mitte lügt'. Lösung Mitte.
// (alt) Wichtel-Logik: Rot "Grün lügt" · Grün "Blau lügt" · Blau "Rot und Grün lügen beide".
// Blau ehrlich -> Rot+Grün lügen -> Rot lügt => Grün ehrlich: Widerspruch. Also Blau lügt -> Grün ehrlich -> Rot lügt. Lösung: nur Grün.
// 19 Sätze: 0 Frage · 1 Regel · 2-4 Aussagen · 5 Wer ehrlich · 6 Kommentar · 7-9 Countdown · 10 Lösung: · 11 Nur Grün · 12 Blau ehrlich? · 13 Rot lügt->Grün ehrlich · 14 Widerspruch · 15 Blau lügt · 16 Rot lügt · 17 Hattest du · 18 Tippe doppelt
const L:any={
 de:{W:WD,nm:['1','2','3'],say:[['KARTEN','SIND HIER'],['KARTEN SIND','NICHT HIER'],['NICHT IN','GESCHENK 1']],T:'WAHR',F:'FALSCH',sol:'LÖSUNG',ans:'GESCHENK 2!',wid:'UNMÖGLICH!',heart:'SPEICHERN!',
   cards:{0:['WO SIND DIE','KONZERTKARTEN?'],1:['NUR 1 ZETTEL','SAGT DIE WAHRHEIT'],5:['WELCHES','ÖFFNEST DU?'],6:['SCHREIB DIE','NUMMER!'],12:['KARTEN IN 1?','→ 2 ZETTEL WAHR'],13:['KARTEN IN 3?','→ 2 ZETTEL WAHR'],15:['NUR BEI 2:','GENAU 1 WAHR'],16:['KARTEN IN 2!'],17:['HATTEST DU ES?']}},
 en:{W:WE,nm:['1','2','3'],say:[['TICKETS','ARE HERE'],['TICKETS ARE','NOT HERE'],['NOT IN','GIFT 1']],T:'TRUE',F:'FALSE',sol:'ANSWER',ans:'GIFT 2!',wid:'IMPOSSIBLE!',heart:'HIT SAVE!',
   cards:{0:['WHERE ARE THE','CONCERT TICKETS?'],1:['ONLY 1 NOTE','TELLS THE TRUTH'],5:['WHICH ONE','DO YOU OPEN?'],6:['COMMENT','THE NUMBER!'],12:['TICKETS IN 1?','→ 2 NOTES TRUE'],13:['TICKETS IN 3?','→ 2 NOTES TRUE'],15:['ONLY GIFT 2:','EXACTLY 1 TRUE'],16:['TICKETS IN 2!'],17:['DID YOU GET IT?']}},
 es:{W:WS,nm:['1','2','3'],say:[['LAS ENTRADAS','ESTÁN AQUÍ'],['LAS ENTRADAS','NO ESTÁN AQUÍ'],['NO ESTÁN','EN EL 1']],T:'VERDAD',F:'FALSO',sol:'SOLUCIÓN',ans:'¡REGALO 2!',wid:'¡IMPOSIBLE!',heart:'¡GUÁRDALO!',
   cards:{0:['¿DÓNDE ESTÁN','LAS ENTRADAS?'],1:['SOLO 1 NOTA','DICE LA VERDAD'],5:['¿CUÁL','ABRES?'],6:['¡ESCRIBE EL','NÚMERO!'],12:['¿EN EL 1?','→ 2 NOTAS VERDAD'],13:['¿EN EL 3?','→ 2 NOTAS VERDAD'],15:['SOLO EN EL 2:','JUSTO 1 VERDAD'],16:['¡ENTRADAS EN EL 2!'],17:['¿LO ACERTASTE?']}},
 pt:{W:WP,nm:['1','2','3'],say:[['OS BILHETES','ESTÃO AQUI'],['OS BILHETES','NÃO ESTÃO AQUI'],['NÃO ESTÃO','NO 1']],T:'VERDADE',F:'FALSO',sol:'SOLUÇÃO',ans:'PRESENTE 2!',wid:'IMPOSSÍVEL!',heart:'GUARDA!',
   cards:{0:['ONDE ESTÃO','OS BILHETES?'],1:['SÓ 1 BILHETE','DIZ A VERDADE'],5:['QUAL','ABRES?'],6:['ESCREVE O','NÚMERO!'],12:['NO 1?','→ 2 VERDADEIROS'],13:['NO 3?','→ 2 VERDADEIROS'],15:['SÓ NO 2:','1 VERDADE'],16:['BILHETES NO 2!'],17:['ACERTASTE?']}},
 fr:{W:WF,nm:['1','2','3'],say:[['LES PLACES','SONT ICI'],['LES PLACES NE','SONT PAS ICI'],['PAS DANS','LE 1']],T:'VRAI',F:'FAUX',sol:'SOLUTION',ans:'CADEAU 2 !',wid:'IMPOSSIBLE !',heart:'ENREGISTRE !',
   cards:{0:['OÙ SONT LES','PLACES ?'],1:['UN SEUL MOT','DIT LA VÉRITÉ'],5:['LEQUEL','OUVRES-TU ?'],6:['ÉCRIS LE','NUMÉRO !'],12:['DANS LE 1 ?','→ 2 MOTS VRAIS'],13:['DANS LE 3 ?','→ 2 MOTS VRAIS'],15:['SEUL LE 2 :','UN SEUL VRAI'],16:['PLACES DANS LE 2 !'],17:["TU L'AS EU ?"]}},
};
const COL=['#e63946','#2a9d8f','#f4a261'];
const BASE=[
 {c:COL[0],hair:'long',hc:'#8b4a2b',skin:'#f1c7a3',h:470},
 {c:COL[1],hair:'short',hc:'#e3b04b',skin:'#f6d2b5',h:500},
 {c:COL[2],hair:'short',hc:'#1f1a17',skin:'#c98e62',h:485},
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
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:590,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:64,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
const Gifts:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=t>=s(10);
  // Hervorhebung: Lösung (11) und Schluss (17+) -> Grün groß, andere gedimmt
  const hiG=(t>=s(11)&&t<s(12))||t>=s(16);
  const talking=[2,3,4].findIndex(k=>t>=s(k)&&t<e(k)+.2);
  // Urteile pro Wichtel in der Erklärung
  type V={txt:string;ok:boolean;q?:boolean;a:number}|null;
  const vd:V[]=[null,null,null];
  if(t>=s(12)&&t<s(13)){vd[0]={txt:X.T,ok:true,q:true,a:s(12)};vd[1]={txt:X.T,ok:true,q:true,a:s(12)+.4};}
  if(t>=s(13)&&t<s(15)){vd[1]={txt:X.T,ok:true,q:true,a:s(13)};vd[2]={txt:X.T,ok:true,q:true,a:s(13)+.4};}
  if(t>=s(15)){vd[0]={txt:X.F,ok:false,a:s(15)};vd[1]={txt:X.F,ok:false,a:s(15)+.3};vd[2]={txt:X.T,ok:true,a:s(15)+.6};}
  const shake=t>=s(14)&&t<s(15)?Math.sin(t*60)*6*(1-cl((t-s(14))/.6)):0;
  return <AbsoluteFill style={{background:'#14213d'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <linearGradient id="wwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7b2d3b"/><stop offset="1" stopColor="#4a1d2c"/></linearGradient>
     <linearGradient id="wfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9c6b43"/><stop offset="1" stopColor="#5e3c22"/></linearGradient>
     <radialGradient id="wglow" cx=".5" cy=".45" r=".6"><stop offset="0" stopColor="#ffd27a" stopOpacity=".35"/><stop offset="1" stopColor="#ffd27a" stopOpacity="0"/></radialGradient>
    </defs>
    <g transform={`translate(${shake} 0) ${cam(t,dur,s(11),540,1200)}`}>
     <rect width={1080} height={1920} fill="url(#wwall)"/>
     {/* Wohnzimmer: Weihnachtsbaum links, Fenster rechts, Lichterkette */}
     <path d="M0 210 Q270 290 540 210 Q810 290 1080 210" stroke="#2b2b2b" strokeWidth={4} fill="none"/>
     {[60,170,280,400,520,640,760,880,1000].map((x,i)=><circle key={i} cx={x} cy={210+70*Math.sin(((x%540)/540)*Math.PI)} r={11} fill={[Y,'#ff6b6b','#4cc9f0'][i%3]} opacity={.6+.4*((Math.floor(t*2)+i)%2)}/>)}
     <g transform="translate(860 520)"><rect x={-130} y={-170} width={260} height={320} rx={18} fill="#0d1b3a" stroke={N} strokeWidth={10}/>
      {[[-70,-110],[20,-130],[-30,-40],[70,-60],[-80,40],[30,60],[-20,110],[80,120]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%2?5:8} fill="#fff" opacity={.85}/>)}
      <path d="M-130 110 Q-60 80 0 105 Q60 75 130 100 L130 150 L-130 150Z" fill="#eef4ff"/>
      <line x1={0} y1={-170} x2={0} y2={150} stroke={N} strokeWidth={10}/><line x1={-130} y1={-10} x2={130} y2={-10} stroke={N} strokeWidth={10}/></g>
     <g transform="translate(190 1360)">
      <rect x={-28} y={-120} width={56} height={120} fill="#6b4226" stroke={N} strokeWidth={6}/>
      {[[0,-760,150],[0,-560,210],[0,-340,270]].map(([x,y,w],i)=><path key={i} d={`M${-w} ${y+260} L0 ${y} L${w} ${y+260}Z`} fill={['#2f7d4f','#2a6f45','#245f3c'][i]} stroke={N} strokeWidth={7} strokeLinejoin="round"/>)}
      {[[-60,-430,R],[70,-380,Y],[-110,-220,'#4cc9f0'],[100,-170,R],[-20,-600,Y],[40,-280,'#4cc9f0'],[-150,-120,Y],[150,-110,'#ff6b6b']].map(([x,y,c],i)=><circle key={i} cx={x as number} cy={y as number} r={17} fill={c as string} stroke={N} strokeWidth={5}/>)}
      <path d="M0 -800 L14 -770 L46 -766 L22 -744 L28 -712 L0 -728 L-28 -712 L-22 -744 L-46 -766 L-14 -770Z" fill={Y} stroke={N} strokeWidth={5}/></g>
     <rect y={1360} width={1080} height={560} fill="url(#wfloor)" stroke={N} strokeWidth={6}/>
     {[...Array(6)].map((_,i)=><line key={i} x1={0} y1={1420+i*90} x2={1080} y2={1420+i*90} stroke="#000" strokeOpacity={.15} strokeWidth={4}/>)}
     <ellipse cx={540} cy={1380} rx={560} ry={300} fill="url(#wglow)"/>
     {/* Wichtel */}
     {[0,1,2].map(i=>{const tk=talking===i;const big=hiG&&i===1;const dim=hiG&&i!==1;const x=XS[i],y=1190;const sc=1.08*(big?1.1:1)*(1+.04*(tk?Math.sin(t*8):0));
       const open=i===1&&t>=s(16)?PB(t,s(16),.5):0;
       return <g key={i} opacity={dim?.45:1} transform={`translate(${x} ${y}) scale(${sc})`}>
        <ellipse cx={0} cy={190} rx={150} ry={26} fill="#000" opacity={.3}/>
        <rect x={-130} y={-10} width={260} height={200} rx={14} fill={COL[i]} stroke={N} strokeWidth={8}/>
        <rect x={-18} y={-10} width={36} height={200} fill={Y} stroke={N} strokeWidth={5}/>
        {open>0&&<g transform={`translate(0 ${-40-80*open})`} opacity={open}><g transform="scale(1.6)"><rect x={-80} y={-40} width={160} height={70} rx={10} fill="#fff" stroke={N} strokeWidth={6}/><rect x={-80} y={-40} width={40} height={70} fill="#7b2ff7" opacity={.85}/><text x={20} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={N}>♫ TICKET</text></g></g>}
        <g transform={`translate(${open*-150} ${-open*120}) rotate(${-open*25})`}>
         <rect x={-145} y={-55} width={290} height={55} rx={12} fill={COL[i]} stroke={N} strokeWidth={8}/>
         <rect x={-18} y={-55} width={36} height={55} fill={Y} stroke={N} strokeWidth={5}/>
         <path d="M0 -55 C-60 -120 -110 -70 0 -55 C110 -70 60 -120 0 -55Z" fill={Y} stroke={N} strokeWidth={6}/></g>
       </g>;})}
     {[0,1,2].map(i=><g key={'n'+i}>{tag(XS[i],1470,X.nm[i],'#fff',N,60)}</g>)}
    </g>
    {vign}
    {/* Aussagen-Blasen: erscheinen beim Sprechen und bleiben bis zur Lösung stehen */}
    {t<s(16)&&[0,1,2].map(i=>t>=s(2+i)&&<g key={'b'+i}>{bubble(Math.min(Math.max(XS[i],180),900),930,X.say[i],PB(t,s(2+i),.3)*(talking===i?1.06:1),X.say[i].some((l:string)=>l.length>12)?38:44)}</g>)}
    {/* Fragezeichen während Countdown */}
        {/* Urteile über den Köpfen */}
    {t<s(16)&&vd.map((v,i)=>v&&<g key={'v'+i}>{verdict(XS[i],790,v.txt,v.ok,PB(t,v.a,.3)*(X.T.length+X.F.length>13?.78:.88),v.q)}</g>)}
    {!(t>=s(7)-.05&&t<s(10))&&t<s(10)&&cards(t,S,X.cards,[5])}
    {t>=s(12)&&!(t>=s(14)-.05&&t<s(15))&&cards(t,S,X.cards,[])}
    {countdown(t,S,[7,8,9])}
    {stamp(t,s(10),Math.max(.9,s(11)-s(10)),X.sol)}
    {t>=s(11)&&t<s(12)&&(()=>{const p=PB(t,s(11),.35);const w=X.ans.length*100*.6+120;return <g transform={`translate(540 300) rotate(-5) scale(${p})`}><rect x={-w/2} y={-100} width={w} height={200} rx={28} fill={'#2f9e44'} stroke={N} strokeWidth={12}/><text y={38} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={100} fill="#fff">{X.ans}</text></g>;})()}
    {flash(t,s(11))}
    {t>=s(14)&&t<s(15)&&(()=>{const p=PB(t,s(14),.3);const w=X.wid.length*58+110;return <g transform={`translate(540 300) rotate(-7) scale(${p})`}><rect x={-w/2} y={-95} width={w} height={190} rx={26} fill={C} stroke={R} strokeWidth={16}/><text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={96} fill={R}>{X.wid}</text></g>;})()}
    {t>=s(18)&&(()=>{const p=PB(t,s(18),.35);return <g transform={`translate(540 500) scale(${p})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/>{tag(0,150,X.heart,C,N,52)}</g>;})()}
   </svg>
   {cap&&t<s(10)-.05&&!(t>=s(7)-.05)&&<Caps W={X.W} t={t}/>}{cap&&t>=s(11)&&t<s(17)&&<Caps W={X.W} t={t}/>}
  </AbsoluteFill>;
};
export const GK:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Gifts lang={lang} cap={cap}/>;
