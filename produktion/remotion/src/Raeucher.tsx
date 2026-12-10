import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,fig,cam,flash,vign} from './kit';
import WD from './w_rs_de.json'; import WE from './w_rs_en.json'; import WS from './w_rs_es.json'; import WP from './w_rs_pt.json'; import WF from './w_rs_fr.json';
// NEUAUFLAGE Zündschnüre (2×60 Min, ungleichmäßig -> 45 Min) als Oma + Lebkuchen + Räucherstäbchen.
// 21 Sätze: 0 Frage · 1 Lebkuchen/Ofenuhr kaputt · 2 zwei Stäbchen · 3 je 1 Std · 4 ungleichmäßig · 5 Halbieren nein · 6 Wie · 7 Kommentare · 8-10 Countdown
// 11 Lösung: · 12 beide Seiten · 13 1 beidseitig, 2 einseitig · 14 1 weg nach 30 · 15 zweites Ende von 2 · 16 30 übrig -> 15 · 17 30+15=45 · 18 Hattest du · 19 Button · 20 Emoji
const L:any={
 de:{W:WD,nm:'OMA ROSI',min:'MIN',sol:'LÖSUNG',ans:'VON BEIDEN SEITEN!',fast:'SCHNELL',slow:'LANGSAM',
  cards:{0:['WIE MISST SIE','GENAU 45 MINUTEN?'],1:['OFENUHR','KAPUTT!'],2:['2 RÄUCHER-','STÄBCHEN'],3:['JEDES BRENNT','GENAU 1 STUNDE'],4:['ABER','UNGLEICHMÄSSIG!'],5:['HALBIEREN?','BRINGT NICHTS'],6:['WIE MISST SIE','DIE 45 MINUTEN?'],7:['DEINE IDEE IN','DIE KOMMENTARE!'],13:['1: BEIDE ENDEN','2: EIN ENDE'],14:['1 IST NACH','30 MIN WEG'],15:['JETZT 2. ENDE','VON STÄBCHEN 2'],16:['30 MIN REST','BEIDSEITIG = 15'],17:['30 + 15 = 45!'],18:['HATTEST DU ES?']}},
 en:{W:WE,nm:'GRANDMA ROSE',min:'MIN',sol:'ANSWER',ans:'LIGHT BOTH ENDS!',fast:'FAST',slow:'SLOW',
  cards:{0:['HOW TO MEASURE','EXACTLY 45 MIN?'],1:['OVEN TIMER','BROKEN!'],2:['2 INCENSE','STICKS'],3:['EACH BURNS','EXACTLY 1 HOUR'],4:['BUT','UNEVENLY!'],5:['CUT IN HALF?','WON\'T WORK'],6:['HOW DOES SHE','MEASURE 45 MIN?'],7:['YOUR IDEA IN','THE COMMENTS!'],13:['1: BOTH ENDS','2: ONE END'],14:['1 IS GONE','AFTER 30 MIN'],15:['NOW LIGHT','2\'S OTHER END'],16:['30 MIN LEFT','BOTH ENDS = 15'],17:['30 + 15 = 45!'],18:['DID YOU GET IT?']}},
 es:{W:WS,nm:'ABUELA LOLA',min:'MIN',sol:'SOLUCIÓN',ans:'¡POR LOS DOS LADOS!',fast:'RÁPIDO',slow:'LENTO',
  cards:{0:['¿CÓMO MIDE','45 MIN EXACTOS?'],1:['¡RELOJ DEL','HORNO ROTO!'],2:['2 VARITAS','DE INCIENSO'],3:['CADA UNA ARDE','1 HORA EXACTA'],4:['¡PERO','IRREGULAR!'],5:['¿PARTIRLA?','NO SIRVE'],6:['¿CÓMO MIDE','LOS 45 MINUTOS?'],7:['¡TU IDEA EN LOS','COMENTARIOS!'],13:['1: DOS EXTREMOS','2: UN EXTREMO'],14:['LA 1 SE ACABA','A LOS 30 MIN'],15:['AHORA EL OTRO','EXTREMO DE LA 2'],16:['QUEDAN 30 MIN','DOS LADOS = 15'],17:['¡30 + 15 = 45!'],18:['¿LO SABÍAS?']}},
 pt:{W:WP,nm:'AVÓ FÁTIMA',min:'MIN',sol:'SOLUÇÃO',ans:'DOS DOIS LADOS!',fast:'DEPRESSA',slow:'DEVAGAR',
  cards:{0:['COMO MEDE','45 MINUTOS CERTOS?'],1:['RELÓGIO DO','FORNO AVARIADO!'],2:['2 PAUS','DE INCENSO'],3:['CADA UM ARDE','1 HORA CERTA'],4:['MAS DE FORMA','IRREGULAR!'],5:['CORTAR AO MEIO?','NÃO SERVE'],6:['COMO MEDE','OS 45 MINUTOS?'],7:['A TUA IDEIA','NOS COMENTÁRIOS!'],13:['1: DUAS PONTAS','2: UMA PONTA'],14:['O 1 ACABA','AOS 30 MIN'],15:['AGORA A OUTRA','PONTA DO 2'],16:['RESTAM 30 MIN','2 LADOS = 15'],17:['30 + 15 = 45!'],18:['ACERTASTE?']}},
 fr:{W:WF,nm:'MAMIE JEANNE',min:'MIN',sol:'SOLUTION',ans:'DES DEUX CÔTÉS !',fast:'VITE',slow:'LENT',
  cards:{0:['COMMENT MESURER','45 MINUTES PILE ?'],1:['MINUTERIE','CASSÉE !'],2:["2 BÂTONS","D'ENCENS"],3:['CHACUN BRÛLE','1 HEURE PILE'],4:['MAIS DE FAÇON','IRRÉGULIÈRE !'],5:['COUPER EN DEUX ?','ÇA NE SERT À RIEN'],6:['COMMENT MESURER','LES 45 MINUTES ?'],7:['TON IDÉE EN','COMMENTAIRE !'],13:['1 : DEUX BOUTS','2 : UN BOUT'],14:['LE 1 DISPARAÎT','APRÈS 30 MIN'],15:["PUIS L'AUTRE",'BOUT DU 2'],16:['RESTE 30 MIN','2 CÔTÉS = 15'],17:['30 + 15 = 45 !'],18:["TU L'AVAIS ?"]}},
};
const EMO:any={de:'GEDRÜCKT HALTEN → EMOJI',en:'PRESS & HOLD → EMOJI',es:'MANTÉN PULSADO → EMOJI',pt:'SEGURA → EMOJI',fr:'RESTE APPUYÉ → EMOJI'};
const SX0=400,SX1=960,YA=1160,YB=1255;
const OMA={c:'#8e44ad',hair:'bun',hc:'#d9d9de',skin:'#f1c7a3',h:470,glasses:true,earring:true};
const big=(t:number,a:number,txt:string,bg:string,fg:string,rot=-5)=>{const p=PB(t,a,.35);const sz=Math.min(100,860/(txt.length*.6));const w=txt.length*sz*.6+130;
 return <g transform={`translate(540 300) rotate(${rot}) scale(${p})`}><rect x={-w/2+8} y={-92} width={w} height={200} rx={28} fill="#000" opacity={.3}/><rect x={-w/2} y={-100} width={w} height={200} rx={28} fill={bg} stroke={N} strokeWidth={12}/><text y={sz*.36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={sz} fill={fg}>{txt}</text></g>;};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:520,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
const fmt=(m:number)=>`${Math.floor(m)}:${String(Math.round((m%1)*60)%60).padStart(2,'0')}`;
// Stäbchen: brennt von links bis l, von rechts bis r (Anteile 0..1); litL/litR = Glut an
const Stick=({y,l,r,litL,litR,t,id}:{y:number;l:number;r:number;litL:boolean;litR:boolean;t:number;id:string})=>{
 const xa=SX0+(SX1-SX0)*l,xb=SX0+(SX1-SX0)*r;const gone=xb-xa<2;
 const ember=(x:number,k:number)=><g key={id+k}><circle cx={x} cy={y} r={40+5*Math.sin(t*13+k)} fill="url(#rglow)"/><circle cx={x} cy={y} r={14} fill="#ff6a00" stroke={N} strokeWidth={3}/>
   {[0,1,2].map(j=>{const ph=((t*.7+j/3+k*.17)%1);return <path key={j} d={`M${x} ${y-12} q${14*Math.sin(t*3+j)} ${-40*ph} 0 ${-90*ph} t${-10} ${-70*ph}`} stroke="#cfd3dc" strokeWidth={6} fill="none" opacity={.55*(1-ph)} strokeLinecap="round"/>;})}</g>;
 return <g>
  <line x1={SX0} y1={y+4} x2={SX1} y2={y+4} stroke="#000" strokeWidth={10} opacity={.12}/>
  {l>0&&<line x1={SX0} y1={y} x2={xa} y2={y} stroke="#9aa0aa" strokeWidth={9} strokeDasharray="12 9" opacity={.8}/>}
  {r<1&&<line x1={xb} y1={y} x2={SX1} y2={y} stroke="#9aa0aa" strokeWidth={9} strokeDasharray="10 8" opacity={.8}/>}
  {!gone&&<><line x1={xa} y1={y} x2={xb} y2={y} stroke={N} strokeWidth={30} strokeLinecap="round"/><line x1={xa} y1={y} x2={xb} y2={y} stroke="#9b4a2c" strokeWidth={20} strokeLinecap="round"/>
   <line x1={xa+6} y1={y-3} x2={xb-6} y2={y-3} stroke="#c97a52" strokeWidth={3} strokeLinecap="round"/></>}
  {!gone&&litL&&ember(xa,0)}{!gone&&litR&&ember(xb,1)}
 </g>;};
const Raeucher:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const u=(k:number,pad=.2)=>cl((t-s(k))/Math.max(.6,e(k)-s(k)-pad));
  // ungleichmäßige Kurve (monoton): mal schnell, mal langsam
  const wob=(x:number)=>cl(x+.08*Math.sin(x*Math.PI*3));
  let A={l:0,r:1,L:false,R:false},B={l:0,r:1,L:false,R:false};let demo='';
  if(t>=s(3)&&t<s(4)){A={l:wob(u(3)),r:1,L:u(3)<1,R:false};demo='a';}
  if(t>=s(4)&&t<s(5)){const q=u(4);B={l:.55*wob(q),r:1,L:true,R:false};demo='b';}
  // Lösung
  let cm=-1;
  if(t>=s(13)){const pa=PB(t,s(13),.3),pb=PB(t,s(13)+.7,.3);
   A={l:0,r:1,L:pa>.5,R:pa>.5};B={l:0,r:1,L:pb>.5,R:false};cm=0;
   if(t>=s(14)){const q=wob(u(14));A={l:.38*q,r:1-.62*q,L:true,R:true};B={l:.45*q,r:1,L:true,R:false};cm=30*q;}
   if(t>=s(15)){A={l:.38,r:.38,L:false,R:false};B={l:.45,r:1,L:true,R:PB(t,s(15)+.3,.3)>.5};cm=30;}
   if(t>=s(16)){const q=wob(u(16));B={l:.45+.3*q,r:1-.25*q,L:true,R:true};cm=30+15*q;}
   if(t>=s(17)){B={l:.75,r:.75,L:false,R:false};cm=45;}
  }
  const done=t>=s(17);
  const omaLook=(t>=s(13)&&t<s(18))?8:0;
  return <AbsoluteFill style={{background:'#3b1f1a'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <linearGradient id="rwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3d9b1"/><stop offset="1" stopColor="#e8c08a"/></linearGradient>
     <linearGradient id="rwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8693a"/><stop offset="1" stopColor="#6e3f1f"/></linearGradient>
     <linearGradient id="rtop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6efe4"/><stop offset="1" stopColor="#d9cbb6"/></linearGradient>
     <radialGradient id="rglow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffb347" stopOpacity=".85"/><stop offset="1" stopColor="#ff6a00" stopOpacity="0"/></radialGradient>
     <radialGradient id="roven" cx=".5" cy=".5" r=".6"><stop offset="0" stopColor="#ffcf73"/><stop offset="1" stopColor="#e0782c"/></radialGradient>
    </defs>
    <g transform={cam(t,dur,s(11),540,1150)}>
     <rect width={1080} height={1920} fill="url(#rwall)"/>
     {[...Array(10)].map((_,i)=><line key={'tl'+i} x1={0} y1={760+i*36} x2={1080} y2={760+i*36} stroke="#d1a877" strokeWidth={2} opacity={.5}/>)}
     {/* Fenster mit Schnee links */}
     <g transform="translate(200 800)"><rect x={-140} y={-120} width={280} height={230} rx={12} fill="#1b2b55" stroke={N} strokeWidth={9}/>
      {[...Array(14)].map((_,i)=>{const x=-120+((i*53)%240),y=-100+(((i*71)+t*40)%200);return <circle key={i} cx={x} cy={y} r={4} fill="#fff"/>;})}
      <path d="M-140 80 Q-70 50 0 74 Q70 46 140 70 L140 110 L-140 110Z" fill="#f2f6ff"/>
      <line x1={0} y1={-120} x2={0} y2={110} stroke={N} strokeWidth={9}/><line x1={-140} y1={-10} x2={140} y2={-10} stroke={N} strokeWidth={9}/>
      <path d="M-150 -130 Q-80 -100 -40 -135 Q0 -100 40 -135 Q80 -100 150 -130" stroke={R} strokeWidth={10} fill="none"/></g>
     {/* Ofen rechts */}
     <g transform="translate(800 950)">
      <rect x={-200} y={-170} width={400} height={330} rx={20} fill="#e9e3da" stroke={N} strokeWidth={9}/>
      <rect x={-200} y={-170} width={400} height={66} rx={18} fill="#cfc6b8" stroke={N} strokeWidth={7}/>
      {[-140,-70].map(x=><circle key={x} cx={x} cy={-137} r={18} fill="#fff" stroke={N} strokeWidth={5}/>)}
      {/* Ofenuhr kaputt */}
      <g transform="translate(110 -137)"><rect x={-64} y={-24} width={128} height={48} rx={10} fill={N}/><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={t>=s(1)?R:Y} opacity={t>=s(1)?(Math.floor(t*3)%2?1:.25):1}>{t>=s(1)?'--:--':'0:45'}</text>
       {t>=s(1)&&<path d="M-50 -20 L-10 4 L-24 10 L30 24" stroke="#fff" strokeWidth={3} fill="none" opacity={.8}/>}</g>
      <rect x={-160} y={-80} width={320} height={200} rx={16} fill="url(#roven)" stroke={N} strokeWidth={8} opacity={done?1:.92}/>
      {/* Lebkuchen */}
      {[-90,0,90].map((x,i)=><g key={i} transform={`translate(${x} 40)`}><path d="M0 -44 Q16 -44 16 -28 L36 -20 Q44 -10 30 -4 L18 -6 L26 30 Q20 38 10 32 L0 12 L-10 32 Q-20 38 -26 30 L-18 -6 L-30 -4 Q-44 -10 -36 -20 L-16 -28 Q-16 -44 0 -44Z" fill="#b5651d" stroke={N} strokeWidth={4}/><path d="M-10 -14 q10 6 20 0" stroke="#fff" strokeWidth={3} fill="none"/><circle cx={-6} cy={-30} r={3} fill={N}/><circle cx={6} cy={-30} r={3} fill={N}/></g>)}
      <rect x={-170} y={130} width={340} height={14} rx={7} fill="#cfc6b8" stroke={N} strokeWidth={5}/>
      {done&&<g transform={`translate(0 20) scale(${1.3*PB(t,s(17),.35)})`}><circle r={40} fill="#2f9e44" stroke={N} strokeWidth={6}/><path d="M-18 0 L-5 14 L20 -14" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round"/></g>}
     </g>
     {/* Oma hinter der Theke */}
     {fig(185,1420,'oma',OMA,'',1.1,{look:omaLook,grin:done})}
     {/* Theke */}
     <path d={`M0 1090 L1080 1090 L1080 1310 L0 1310Z`} fill="url(#rtop)" stroke={N} strokeWidth={8}/>
     <rect x={0} y={1310} width={1080} height={610} fill="url(#rwood)" stroke={N} strokeWidth={8}/>
     {[200,540,880].map(x=><rect key={x} x={x-130} y={1355} width={260} height={260} rx={14} fill="none" stroke="#5a3218" strokeWidth={6}/>)}
     {/* Streichhölzer */}
     {t>=s(2)&&<g transform={`translate(330 1290) scale(${PB(t,s(2),.3)}) rotate(-8)`}><rect x={-46} y={-22} width={92} height={44} rx={6} fill={R} stroke={N} strokeWidth={5}/><rect x={-46} y={-22} width={92} height={14} fill="#f2b632" stroke={N} strokeWidth={4}/></g>}
     {/* Stäbchen */}
     <Stick y={YA} l={A.l} r={A.r} litL={A.L} litR={A.R} t={t} id="a"/>
     <Stick y={YB} l={B.l} r={B.r} litL={B.L} litR={B.R} t={t} id="b"/>
     {[[YA,'1'],[YB,'2']].map(([y,n])=><g key={n as string}>{tag(SX1+55,y as number,n as string,Y,N,40)}</g>)}
     {/* Demo-Labels */}
     {demo==='a'&&tag(540,YA-70,`${Math.round(60*wob(u(3)))} ${X.min}`,'#fff',N,36)}
     {demo==='b'&&(()=>{const sp=Math.cos(u(4)*Math.PI*3)>0;return tag(540,YB+80,sp?X.fast:X.slow,sp?R:'#4c6ef5','#fff',36);})()}
     {t>=s(5)&&t<s(6)&&<g opacity={PB(t,s(5),.3)}><line x1={(SX0+SX1)/2} y1={YA-50} x2={(SX0+SX1)/2} y2={YB+50} stroke={R} strokeWidth={6} strokeDasharray="14 10"/>
      <g transform={`translate(${(SX0+SX1)/2} ${YB+90})`}><circle r={34} fill={R} stroke={N} strokeWidth={5}/><path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="#fff" strokeWidth={8} strokeLinecap="round"/></g></g>}
    </g>
    {vign}
    {/* Uhr */}
    {cm>=0&&<g transform={`translate(520 700) scale(${PB(t,s(13),.3)})`}><rect x={-180} y={-54} width={360} height={108} rx={54} fill={C} stroke={N} strokeWidth={7}/>
     <circle cx={-118} cy={0} r={33} fill="#fff" stroke={N} strokeWidth={6}/><line x1={-118} y1={0} x2={-118+23*Math.sin(cm/60*2*Math.PI)} y2={-23*Math.cos(cm/60*2*Math.PI)} stroke={R} strokeWidth={6} strokeLinecap="round"/>
     <text x={36} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={62} fill={done?'#2f9e44':N}>{`${Math.round(cm)} ${X.min}`}</text></g>}
    {!(t>=s(8)-.05&&t<s(11))&&t<s(11)&&cards(t,S,X.cards,[6])}
    {t>=s(13)&&cards(t,S,X.cards,[17])}
    {countdown(t,S,[8,9,10])}
    {stamp(t,s(11),Math.max(.9,s(12)-s(11)),X.sol)}
    {t>=s(12)&&t<s(13)&&big(t,s(12),X.ans,'#2f9e44','#fff')}
    {flash(t,s(12))}
   </svg>
   {cap&&t<s(8)-.05&&<Caps W={X.W} t={t}/>}{cap&&t>=s(12)&&t<s(18)&&<Caps W={X.W} t={t}/>}
   {t>=s(19)-.1&&<div style={{position:'absolute',left:0,right:0,top:1430,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'14px 30px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(19)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {EMO[lang]} 🔥 / 🧊</span></div>}
  </AbsoluteFill>;
};
export const RS:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Raeucher lang={lang} cap={cap}/>;
