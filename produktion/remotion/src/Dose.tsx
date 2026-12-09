import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,bubble,qb,tag,fig,cam,flash,vign} from './kit';
import WD from './w_do_de.json'; import WE from './w_do_en.json'; import WS from './w_do_es.json'; import WP from './w_do_pt.json'; import WF from './w_do_fr.json';
// NEUAUFLAGE Kuchen (KZ 043) als Plätzchendose. Regel: nur der Dieb lügt. Links: 'ich war's nicht' · Mitte: 'Links war's' · Rechts: 'Mitte lügt'. Lösung Mitte.
// (alt) Wichtel-Logik: Rot "Grün lügt" · Grün "Blau lügt" · Blau "Rot und Grün lügen beide".
// Blau ehrlich -> Rot+Grün lügen -> Rot lügt => Grün ehrlich: Widerspruch. Also Blau lügt -> Grün ehrlich -> Rot lügt. Lösung: nur Grün.
// 19 Sätze: 0 Frage · 1 Regel · 2-4 Aussagen · 5 Wer ehrlich · 6 Kommentar · 7-9 Countdown · 10 Lösung: · 11 Nur Grün · 12 Blau ehrlich? · 13 Rot lügt->Grün ehrlich · 14 Widerspruch · 15 Blau lügt · 16 Rot lügt · 17 Hattest du · 18 Tippe doppelt
const L:any={
 de:{W:WD,nm:['LENA','JONAS','TARIK'],say:[['ICH WAR','ES NICHT!'],['LENA','WAR ES!'],['JONAS','LÜGT!']],T:'EHRLICH',F:'LÜGT',sol:'LÖSUNG',ans:'JONAS!',wid:'UNMÖGLICH!',heart:'TIPPE DOPPELT!',
   cards:{0:['WER HAT DIE','PLÄTZCHEN GENASCHT?'],1:['NUR DER DIEB LÜGT'],5:['WER WAR ES?'],6:['SCHREIB DEN NAMEN','IN DIE KOMMENTARE!'],12:['WENN TARIK LÜGT,','WÄRE LENA DIE DIEBIN'],13:['DANN LÜGT','AUCH LENA'],15:['TARIK EHRLICH','→ JONAS LÜGT'],16:['LENA UNSCHULDIG'],17:['HATTEST DU ES?']}},
 en:{W:WE,nm:['LILY','JAKE','OMAR'],say:[['I DIDN\'T','DO IT!'],['LILY','DID IT!'],['JAKE','IS LYING!']],T:'HONEST',F:'LIAR',sol:'ANSWER',ans:'JAKE!',wid:'IMPOSSIBLE!',heart:'DOUBLE TAP!',
   cards:{0:['WHO RAIDED THE','COOKIE TIN?'],1:['ONLY THE THIEF LIES'],5:['WHO WAS IT?'],6:['COMMENT','THE NAME!'],12:['IF OMAR LIES,','LILY IS THE THIEF'],13:['THEN LILY','LIES TOO'],15:['OMAR HONEST','→ JAKE LIES'],16:['LILY INNOCENT'],17:['DID YOU GET IT?']}},
 es:{W:WS,nm:['LUCÍA','DIEGO','OMAR'],say:[['¡YO NO','FUI!'],['¡FUE','LUCÍA!'],['¡DIEGO','MIENTE!']],T:'HONESTO',F:'MIENTE',sol:'SOLUCIÓN',ans:'¡DIEGO!',wid:'¡IMPOSIBLE!',heart:'¡TOCA DOS VECES!',
   cards:{0:['¿QUIÉN SAQUEÓ LA','LATA DE GALLETAS?'],1:['SOLO EL LADRÓN MIENTE'],5:['¿QUIÉN FUE?'],6:['¡ESCRIBE EL NOMBRE','EN LOS COMENTARIOS!'],12:['SI OMAR MIENTE,','LUCÍA SERÍA LA LADRONA'],13:['ENTONCES LUCÍA','TAMBIÉN MIENTE'],15:['OMAR HONESTO','→ DIEGO MIENTE'],16:['LUCÍA INOCENTE'],17:['¿LO ACERTASTE?']}},
 pt:{W:WP,nm:['INÊS','TIAGO','OMAR'],say:[['NÃO FUI','EU!'],['FOI A','INÊS!'],['O TIAGO','MENTE!']],T:'HONESTO',F:'MENTE',sol:'SOLUÇÃO',ans:'O TIAGO!',wid:'IMPOSSÍVEL!',heart:'TOCA DUAS VEZES!',
   cards:{0:['QUEM ASSALTOU A','LATA DAS BOLACHAS?'],1:['SÓ O LADRÃO MENTE'],5:['QUEM FOI?'],6:['ESCREVE O NOME','NOS COMENTÁRIOS!'],12:['SE O OMAR MENTE,','A INÊS SERIA A LADRA'],13:['ENTÃO A INÊS','TAMBÉM MENTE'],15:['OMAR HONESTO','→ TIAGO MENTE'],16:['INÊS INOCENTE'],17:['ACERTASTE?']}},
 fr:{W:WF,nm:['LÉA','HUGO','KARIM'],say:[['CE N\'EST','PAS MOI !'],['C\'EST','LÉA !'],['HUGO','MENT !']],T:'HONNÊTE',F:'MENT',sol:'SOLUTION',ans:'HUGO !',wid:'IMPOSSIBLE !',heart:'TAPE DEUX FOIS !',
   cards:{0:['QUI A PILLÉ LA','BOÎTE À BISCUITS ?'],1:['SEUL LE VOLEUR MENT'],5:['QUI EST-CE ?'],6:['ÉCRIS LE PRÉNOM','EN COMMENTAIRE !'],12:['SI KARIM MENT,','LÉA SERAIT LA VOLEUSE'],13:['ALORS LÉA','MENT AUSSI'],15:['KARIM HONNÊTE','→ HUGO MENT'],16:['LÉA INNOCENTE'],17:["TU L'AS EU ?"]}},
};
const COL=['#e76f51','#2a9d8f','#6a4c93'];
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
 return <div style={{position:'absolute',left:60,right:60,top:1250,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:64,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
const Dose:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=t>=s(10);
  // Hervorhebung: Lösung (11) und Schluss (17+) -> Grün groß, andere gedimmt
  const hiG=(t>=s(11)&&t<s(12))||t>=s(17);
  const talking=[2,3,4].findIndex(k=>t>=s(k)&&t<e(k)+.2);
  // Urteile pro Wichtel in der Erklärung
  type V={txt:string;ok:boolean;q?:boolean;a:number}|null;
  const vd:V[]=[null,null,null];
  if(t>=s(11)&&t<s(12)){vd[1]={txt:X.F,ok:false,a:s(11)};}
  if(t>=s(12)&&t<s(15)){vd[2]={txt:X.F,ok:false,q:true,a:s(12)};vd[1]={txt:X.T,ok:true,q:true,a:s(12)+.5};}
  if(t>=s(13)&&t<s(15)){vd[0]={txt:X.F,ok:false,q:true,a:s(13)};}
  if(t>=s(15)){vd[2]={txt:X.T,ok:true,a:s(15)};vd[1]={txt:X.F,ok:false,a:s(15)+.4};vd[0]=null;}
  if(t>=s(16)){vd[0]={txt:X.T,ok:true,a:s(16)};}
  const shake=t>=s(14)&&t<s(15)?Math.sin(t*60)*6*(1-cl((t-s(14))/.6)):0;
  return <AbsoluteFill style={{background:'#14213d'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <linearGradient id="wwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2d49b"/><stop offset="1" stopColor="#e7b77a"/></linearGradient>
     <linearGradient id="wfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9c6b43"/><stop offset="1" stopColor="#5e3c22"/></linearGradient>
     <radialGradient id="wglow" cx=".5" cy=".45" r=".6"><stop offset="0" stopColor="#ffd27a" stopOpacity=".35"/><stop offset="1" stopColor="#ffd27a" stopOpacity="0"/></radialGradient>
    </defs>
    <g transform={`translate(${shake} 0) ${cam(t,dur,s(11),540,1200)}`}>
     <rect width={1080} height={1920} fill="url(#wwall)"/>
     {/* Küche: Fliesen, Fenster (Nacht), Arbeitsplatte mit leerer Plätzchendose */}
     {[...Array(9)].map((_,r)=>[...Array(8)].map((_,c)=><rect key={r+'-'+c} x={c*140-10} y={560+r*90} width={136} height={86} fill="#000" opacity={(r+c)%2?.05:.0}/>))}
     <g transform="translate(220 400)"><rect x={-130} y={-150} width={260} height={300} rx={18} fill="#0d1b3a" stroke={N} strokeWidth={10}/>
      <circle cx={60} cy={-70} r={40} fill="#f6e7a8"/><circle cx={78} cy={-82} r={36} fill="#0d1b3a"/>
      {[[-70,-90],[-20,-110],[-80,10],[30,40],[-30,90],[80,100]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={5} fill="#fff" opacity={.8}/>)}
      <line x1={0} y1={-150} x2={0} y2={150} stroke={N} strokeWidth={10}/><line x1={-130} y1={0} x2={130} y2={0} stroke={N} strokeWidth={10}/>
      <path d="M-150 -165 Q-60 -120 0 -165 Q60 -120 150 -165 L150 -185 L-150 -185Z" fill="#e76f51" stroke={N} strokeWidth={6}/></g>
     <g transform="translate(830 380)"><rect x={-150} y={60} width={300} height={20} rx={6} fill="#b07a45" stroke={N} strokeWidth={6}/>
      <rect x={-130} y={-30} width={70} height={90} rx={12} fill="#f4f1de" stroke={N} strokeWidth={6}/><rect x={-130} y={-30} width={70} height={22} fill="#e63946" stroke={N} strokeWidth={5}/>
      <rect x={-35} y={-50} width={70} height={110} rx={12} fill="#f4f1de" stroke={N} strokeWidth={6}/><rect x={-35} y={-50} width={70} height={22} fill="#2a9d8f" stroke={N} strokeWidth={5}/>
      <rect x={60} y={-20} width={70} height={80} rx={12} fill="#f4f1de" stroke={N} strokeWidth={6}/><rect x={60} y={-20} width={70} height={22} fill={Y} stroke={N} strokeWidth={5}/></g>
     <rect x={-20} y={760} width={1120} height={60} fill="#c99a6b" stroke={N} strokeWidth={8}/>
     <rect x={-20} y={820} width={1120} height={540} fill="#e9dcc4" stroke={N} strokeWidth={6}/>
     {[0,1,2,3].map(i=><g key={i}><rect x={20+i*270} y={850} width={240} height={480} rx={10} fill="#f4ead6" stroke={N} strokeWidth={5}/><rect x={120+i*270} y={1070} width={40} height={10} rx={5} fill={N}/></g>)}
     <g transform="translate(540 700)">
      <ellipse cx={0} cy={58} rx={150} ry={22} fill="#000" opacity={.25}/>
      <rect x={-120} y={-40} width={240} height={100} rx={20} fill="#3a6fd8" stroke={N} strokeWidth={8}/>
      <ellipse cx={0} cy={-40} rx={120} ry={30} fill="#1f3f86" stroke={N} strokeWidth={8}/>
      {[-70,-20,30,75].map((x,i)=><circle key={i} cx={x} cy={10+(i%2)*14} r={9} fill="#fff" opacity={.9}/>)}
      <g transform="translate(190 30) rotate(18)"><ellipse rx={125} ry={32} fill="#3a6fd8" stroke={N} strokeWidth={8}/><ellipse rx={80} ry={16} fill="#5b8de8"/></g>
      {[[-170,50],[-140,62],[150,70],[205,66],[-200,64]].map(([x,y],i)=><circle key={'c'+i} cx={x} cy={y} r={7} fill="#c98a45" stroke={N} strokeWidth={3}/>)}
     </g>
     <rect y={1360} width={1080} height={560} fill="url(#wfloor)" stroke={N} strokeWidth={6}/>
     {[...Array(6)].map((_,i)=><line key={i} x1={0} y1={1420+i*90} x2={1080} y2={1420+i*90} stroke="#000" strokeOpacity={.15} strokeWidth={4}/>)}
     <ellipse cx={540} cy={1380} rx={560} ry={300} fill="url(#wglow)"/>
     {/* Wichtel */}
     {[0,1,2].map(i=>{const tk=talking===i;const bob=tk?Math.sin(t*10)*6:0;const big=hiG&&i===1;const dim=hiG&&i!==1;const sc=SC*(big?1.14:1)*(1+.03*PB(t,s(2+i),.25)*(tk?1:0));
       const wob=Math.sin(t*1.6+i*1.7)*0; // Mütze statisch (keine Loop-Bewegung)
       return <g key={i} opacity={dim?.45:1} style={{transition:'none'}}>
        {fig(XS[i],FY+bob,'wi'+i,BASE[i],X.nm[i],sc,{look:tk?0:(i===0?6:i===2?-6:0),grin:big},1)}
        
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
   {cap&&t<s(10)-.05&&!(t>=s(7)-.05)&&<Caps W={X.W} t={t}/>}{cap&&t>=s(11)&&<Caps W={X.W} t={t}/>}
  </AbsoluteFill>;
};
export const DO:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Dose lang={lang} cap={cap}/>;
