import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,cam,flash,vign} from './kit';
import {Hiker} from './BrueckeArt';
import WD from './w_lk_de.json'; import WE from './w_lk_en.json'; import WS from './w_lk_es.json'; import WP from './w_lk_pt.json'; import WF from './w_lk_fr.json';
// NEUAUFLAGE Fluss-Breite (Tuch/45°) als Weihnachts-Lichterkette. Opa will Lichter über den Fluss bis zur Tanne spannen.
// Lösung: rechter Winkel gegenüber der Tanne, Serviette diagonal = 45°, am Ufer entlang gehen bis Tanne auf der Falte -> gleichschenkliges Dreieck, Weg = Breite.
// 20 Sätze: 0 Frage · 1 Opa/Lichterkette · 2 nicht rüber · 3 eiskalt · 4 Serviette+Schritte · 5 wie breit · 6 Kommentare · 7-9 Countdown · 10 Lösung: · 11 Serviette
// 12 gegenüber/rechter Winkel · 13 diagonal 45° · 14 entlang bis Falte · 15 zwei Seiten gleich · 16 Schritte = Breite · 17 Hattest du · 18 Button · 19 Emoji
const L:any={
 de:{W:WD,sol:'LÖSUNG',ans:'MIT DER SERVIETTE!',q:'? M',eq:'= BREITE',
  cards:{0:['WIE LANG MUSS DIE','LICHTERKETTE SEIN?'],1:['QUER ÜBER DEN FLUSS','BIS ZUR TANNE'],2:['RÜBERGEHEN?','UNMÖGLICH!'],4:['NUR EINE SERVIETTE','+ SEINE SCHRITTE'],5:['WIE BREIT IST','DER FLUSS?'],6:['DEINE IDEE IN DIE','KOMMENTARE!'],12:['RECHTER WINKEL','ZUR TANNE'],13:['DIAGONAL GEFALTET','= 45°'],14:['GEHEN, BIS DIE TANNE','AUF DER FALTE LIEGT'],15:['45° → ZWEI SEITEN','GLEICH LANG!'],16:['SCHRITTE AM UFER','= BREITE DES FLUSSES'],17:['HATTEST DU ES?']}},
 en:{W:WE,sol:'ANSWER',ans:'WITH THE NAPKIN!',q:'? M',eq:'= WIDTH',
  cards:{0:['HOW LONG DO THE','LIGHTS NEED TO BE?'],1:['ACROSS THE RIVER','TO THE FIR TREE'],2:['CROSS OVER?','IMPOSSIBLE!'],4:['JUST A NAPKIN','+ HIS OWN STEPS'],5:['HOW WIDE IS','THE RIVER?'],6:['COMMENT','YOUR IDEA!'],12:['RIGHT ANGLE','TO THE TREE'],13:['FOLDED DIAGONALLY','= 45°'],14:['WALK UNTIL THE TREE','LINES UP WITH THE FOLD'],15:['45° → TWO SIDES','EQUALLY LONG!'],16:['STEPS ALONG THE BANK','= RIVER WIDTH'],17:['DID YOU GET IT?']}},
 es:{W:WS,sol:'SOLUCIÓN',ans:'¡CON LA SERVILLETA!',q:'¿? M',eq:'= ANCHO',
  cards:{0:['¿CUÁNTO MIDEN','LAS LUCES?'],1:['SOBRE EL RÍO','HASTA EL ABETO'],2:['¿CRUZAR?','¡IMPOSIBLE!'],4:['SOLO UNA SERVILLETA','+ SUS PASOS'],5:['¿CUÁNTO MIDE','EL RÍO DE ANCHO?'],6:['¡ESCRIBE','TU IDEA!'],12:['ÁNGULO RECTO','HACIA EL ABETO'],13:['DOBLADA EN DIAGONAL','= 45°'],14:['CAMINAR HASTA QUE EL','ABETO ESTÉ EN EL PLIEGUE'],15:['45° → DOS LADOS','IGUALES!'],16:['PASOS POR LA ORILLA','= ANCHO DEL RÍO'],17:['¿LO SABÍAS?']}},
 pt:{W:WP,sol:'SOLUÇÃO',ans:'COM O GUARDANAPO!',q:'? M',eq:'= LARGURA',
  cards:{0:['QUE COMPRIMENTO','TÊM AS LUZES?'],1:['POR CIMA DO RIO','ATÉ AO PINHEIRO'],2:['ATRAVESSAR?','IMPOSSÍVEL!'],4:['SÓ UM GUARDANAPO','+ OS SEUS PASSOS'],5:['QUAL É A LARGURA','DO RIO?'],6:['ESCREVE','A TUA IDEIA!'],12:['ÂNGULO RETO','PARA O PINHEIRO'],13:['DOBRADO NA DIAGONAL','= 45°'],14:['ANDAR ATÉ O PINHEIRO','FICAR NA DOBRA'],15:['45° → DOIS LADOS','IGUAIS!'],16:['PASSOS NA MARGEM','= LARGURA DO RIO'],17:['ACERTASTE?']}},
 fr:{W:WF,sol:'SOLUTION',ans:'AVEC LA SERVIETTE !',q:'? M',eq:'= LARGEUR',
  cards:{0:['QUELLE LONGUEUR','POUR LA GUIRLANDE ?'],1:['AU-DESSUS DE LA','RIVIÈRE, JUSQU\'AU SAPIN'],2:['TRAVERSER ?','IMPOSSIBLE !'],4:['JUSTE UNE SERVIETTE','+ SES PROPRES PAS'],5:['QUELLE EST LA LARGEUR','DE LA RIVIÈRE ?'],6:['ÉCRIS TON','IDÉE !'],12:['ANGLE DROIT','VERS LE SAPIN'],13:['PLIÉE EN DIAGONALE','= 45°'],14:['MARCHER JUSQU\'À CE QUE','LE SAPIN SOIT DANS LE PLI'],15:['45° → DEUX CÔTÉS','ÉGAUX !'],16:['PAS LE LONG DE LA RIVE','= LARGEUR'],17:["TU L'AVAIS ?"]}},
};
const EMO:any={de:'GEDRÜCKT HALTEN → EMOJI',en:'PRESS & HOLD → EMOJI',es:'MANTÉN PULSADO → EMOJI',pt:'SEGURA → EMOJI',fr:'RESTE APPUYÉ → EMOJI'};
const OPA={jacket:'#c0392b',jacketD:'#8e2a20',hat:'beanie' as const,hatC:'#2f7d4f',hair:'#d8d8d8',glasses:true,skin:'#f1c29c'};
// Geometrie: Ufer nah y=BY, Tanne gegenüber von A, Breite WID -> B = A + WID nach rechts (45°)
const AX=230,BY=1400,WID=720,TY=BY-WID,BX=AX+WID,NP=130;
const big=(t:number,a:number,txt:string,bg:string,fg:string,rot=-5)=>{const p=PB(t,a,.35);const sz=Math.min(100,860/(txt.length*.6));const w=txt.length*sz*.6+130;
 return <g transform={`translate(540 300) rotate(${rot}) scale(${p})`}><rect x={-w/2+8} y={-92} width={w} height={200} rx={28} fill="#000" opacity={.3}/><rect x={-w/2} y={-100} width={w} height={200} rx={28} fill={bg} stroke={N} strokeWidth={12}/><text y={sz*.36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={sz} fill={fg}>{txt}</text></g>;};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:470,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
const Tanne:React.FC<{x:number;y:number;t:number;hi:boolean}>=({x,y,t,hi})=><g transform={`translate(${x} ${y})`}>
  {hi&&<circle cy={-170} r={190} fill="#2f9e44" opacity={.18}/>}
  <rect x={-20} y={-60} width={40} height={60} fill="#6b4226" stroke={N} strokeWidth={5}/>
  {[[0,-330,95],[0,-250,125],[0,-160,155]].map(([cx,cy,w],i)=><path key={i} d={`M${-w} ${cy+110} L0 ${cy-10} L${w} ${cy+110}Z`} fill={['#2f7d4f','#2a6f45','#245f3c'][i]} stroke={N} strokeWidth={6} strokeLinejoin="round"/>)}
  {[[-30,-250],[40,-210],[-70,-120],[60,-90],[0,-170]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r={11} fill="#fff" opacity={.9} stroke={N} strokeWidth={3}/>)}
  <path d="M0 -360 L10 -340 L32 -336 L15 -322 L19 -300 L0 -310 L-19 -300 L-15 -322 L-32 -336 L-10 -340Z" fill={Y} stroke={N} strokeWidth={4}/>
</g>;
// Lichterkette als Kurve mit Glühbirnen
const lights=(x1:number,y1:number,x2:number,y2:number,sag:number,t:number,prog=1,k='l')=>{const n=14;const pts=[...Array(n+1)].map((_,i)=>{const u=i/n;return [x1+(x2-x1)*u,y1+(y2-y1)*u+sag*4*u*(1-u)];});
 const vis=pts.filter((_,i)=>i/n<=prog);const d=vis.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
 const cols=[R,Y,'#4cc9f0','#2f9e44'];
 return <g key={k}><path d={d} stroke={N} strokeWidth={5} fill="none"/>{vis.slice(1,-1).map((p,i)=><g key={i}><circle cx={p[0]} cy={p[1]+10} r={20} fill={cols[i%4]} opacity={.25+.15*Math.sin(t*5+i)}/><ellipse cx={p[0]} cy={p[1]+10} rx={8} ry={11} fill={cols[i%4]} stroke={N} strokeWidth={3}/></g>)}</g>;};
const Lichter:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=t>=s(10);
  // Opa-Position: Setup bei A, ab Satz 14 läuft er nach B
  const walkU=t<s(14)?0:eio((t-s(14)-.2)/Math.max(.8,e(14)-s(14)-.3));
  const ox=sol?AX+WID*walkU:AX-60;
  const walking=t>=s(14)&&walkU<1;
  const step=walking?Math.sin(t*9)*.9:0;
  // Serviette: 12 = Quadrat an A, 13 = Diagonal-Faltung, 14 = Dreieck wandert mit
  const nOn=t>=s(12);const fold=t>=s(13)?eio((t-s(13)-.2)/.8):0;
  const nx=t>=s(14)?ox:AX;
  const aligned=walkU>.995;
  const tri=t>=s(15)&&t<s(17);
  const steps=t>=s(16)&&t<s(17);
  const hang=t>=s(16)?eio((t-s(16)-.6)/1.4):0;
  const wave=(y:number,k:number,amp:number)=>{let d='';for(let x=-40;x<=1120;x+=20){const yy=y+amp*Math.sin(x/70+t*2.2+k);d+=(x===-40?'M':'L')+x+' '+yy.toFixed(1)+' ';}return <path key={'w'+k} d={d} stroke="#d6f0ff" strokeWidth={6} fill="none" opacity={.55} strokeLinecap="round"/>;};
  return <AbsoluteFill style={{background:'#1b2a4a'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <linearGradient id="lsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d2b53"/><stop offset="1" stopColor="#5b6fa8"/></linearGradient>
     <linearGradient id="lriv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c6e9e"/><stop offset="1" stopColor="#1f4f7a"/></linearGradient>
    </defs>
    <g transform={cam(t,dur,s(10),540,1100)}>
     <rect width={1080} height={1920} fill="url(#lsky)"/>
     {[...Array(22)].map((_,i)=><circle key={'st'+i} cx={(i*197)%1080} cy={60+((i*131)%420)} r={i%3?3:5} fill="#fff" opacity={.5+.4*Math.sin(t*1.3+i)}/>)}
     <circle cx={900} cy={200} r={60} fill="#fdf3c4" opacity={.9}/>
     {/* ferne Hügel */}
     <path d={`M-20 ${TY-120} Q200 ${TY-260} 420 ${TY-150} Q640 ${TY-60} 820 ${TY-200} Q960 ${TY-280} 1100 ${TY-160} L1100 ${TY} L-20 ${TY}Z`} fill="#e9eef7" stroke={N} strokeWidth={6}/>
     {/* gegenüberliegendes Ufer */}
     <rect x={-20} y={TY-40} width={1120} height={60} fill="#f4f7fc" stroke={N} strokeWidth={6}/>
     {/* Fluss */}
     <rect x={-20} y={TY+20} width={1120} height={WID-40} fill="url(#lriv)"/>
     {[0,1,2,3,4,5].map(k=>wave(TY+70+k*85,k*1.7,10))}
     {/* Eisschollen */}
     {[[160,TY+180],[700,TY+330],[420,TY+470],[900,TY+130]].map(([x,y],i)=><ellipse key={'ice'+i} cx={x+18*Math.sin(t*.7+i)} cy={y} rx={46} ry={14} fill="#eef6ff" stroke={N} strokeWidth={4}/>)}
     {/* nahes Ufer */}
     <path d={`M-20 ${BY-20} L1100 ${BY-20} L1100 1920 L-20 1920Z`} fill="#f4f7fc" stroke={N} strokeWidth={6}/>
     {[...Array(14)].map((_,i)=><ellipse key={'sn'+i} cx={(i*167)%1080} cy={BY+120+((i*97)%380)} rx={26} ry={8} fill="#dde6f3"/>)}
     {/* Häuschen links */}
     <g transform={`translate(40 ${BY+330})`}><rect x={-60} y={-150} width={170} height={150} fill="#b5651d" stroke={N} strokeWidth={6}/><path d="M-80 -150 L25 -240 L130 -150Z" fill="#7a2e1e" stroke={N} strokeWidth={6}/><path d="M-80 -150 L25 -240 L130 -150" stroke="#fff" strokeWidth={14} fill="none" opacity={.85}/><rect x={-20} y={-110} width={56} height={50} fill={Y} stroke={N} strokeWidth={5}/></g>
     {/* Tanne */}
     <Tanne x={AX} y={TY-20} t={t} hi={(t>=s(12)&&t<s(13))||aligned&&t<s(17)}/>
     {/* Fragezeichen-Strecke über den Fluss (Setup) */}
     {!sol&&t>=s(1)&&<g opacity={PB(t,s(1)+.3,.4)}><line x1={AX} y1={BY-20} x2={AX} y2={TY+10} stroke={Y} strokeWidth={8} strokeDasharray="22 16"/>{tag(AX+140,(BY+TY)/2,X.q,Y,N,48)}</g>}
     {/* Lösung: Sichtlinie gegenüber */}
     {t>=s(12)&&t<s(17)&&<line x1={AX} y1={BY-20} x2={AX} y2={TY+10} stroke={t>=s(15)?'#2f9e44':Y} strokeWidth={8} strokeDasharray="22 16" opacity={PB(t,s(12)+.2,.4)}/>}
     {/* 45°-Peillinie vom Opa aus */}
     {t>=s(14)&&t<s(17)&&<line x1={nx} y1={BY-20} x2={nx-760} y2={BY-20-760} stroke={aligned?'#2f9e44':Y} strokeWidth={aligned?10:7} strokeDasharray={aligned?'0':'18 14'} opacity={.9}/>}
     {/* Dreieck */}
     {tri&&<g opacity={PB(t,s(15),.4)}>
       <path d={`M${AX} ${BY-20} L${BX} ${BY-20} L${AX} ${TY+10}Z`} fill="#2f9e44" opacity={.22} stroke="#2f9e44" strokeWidth={8}/>
       <path d={`M${AX} ${BY-80} L${AX+60} ${BY-80} L${AX+60} ${BY-20}`} stroke={N} strokeWidth={6} fill="none"/>
       <path d={`M${BX-110} ${BY-20} A110 110 0 0 1 ${BX-78} ${BY-98}`} stroke={Y} strokeWidth={8} fill="none"/>
       {tag(BX-170,BY-80,'45°',Y,N,40)}
       {[0,1].map(j=><line key={'ta'+j} x1={AX+WID/2-10+j*20} y1={BY-40} x2={AX+WID/2-10+j*20} y2={BY} stroke={R} strokeWidth={8}/>)}
       {[0,1].map(j=><line key={'tb'+j} x1={AX-20} y1={(BY+TY)/2-10+j*20} x2={AX+20} y2={(BY+TY)/2-10+j*20} stroke={R} strokeWidth={8}/>)}
     </g>}
     {/* Fußspuren + Gleichung */}
     {(steps||(t>=s(14)&&t<s(17)))&&[...Array(12)].map((_,i)=>{const x=AX+30+i*(WID-40)/11;if(t<s(16)&&x>ox-20)return null;return <ellipse key={'fp'+i} cx={x} cy={BY+40+(i%2)*26} rx={16} ry={9} fill="#9fb0c8" opacity={.8}/>;})}
     {steps&&<g transform={`translate(${AX+WID/2} ${BY+170}) scale(${PB(t,s(16)+.2,.35)})`}><rect x={-250} y={-50} width={500} height={100} rx={24} fill="#2f9e44" stroke={N} strokeWidth={7}/><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff">👣 {X.eq}</text></g>}
     {/* fertige Lichterkette über den Fluss */}
     {hang>0&&lights(AX,BY-120,AX+6,TY-150,120,t,hang,'final')}
     {/* Opa */}
     <g transform={`translate(${ox} ${BY+230}) scale(.85) translate(${-ox} ${-(BY+230)})`}><Hiker x={ox} y={BY+230} {...OPA} step={step} face={sol&&t<s(14)?-6:8}/></g>
     {/* Lichterkette-Rolle beim Opa (Setup) */}
     {!sol&&<g transform={`translate(${ox+95} ${BY+120})`}><circle r={48} fill="none" stroke={N} strokeWidth={7}/>{[...Array(8)].map((_,i)=><ellipse key={i} cx={48*Math.cos(i*.785)} cy={48*Math.sin(i*.785)} rx={9} ry={12} fill={[R,Y,'#4cc9f0','#2f9e44'][i%4]} stroke={N} strokeWidth={3}/>)}</g>}
     {t>=s(4)&&t<s(10)&&<g transform={`translate(${ox-95} ${BY+95}) rotate(-8) scale(${PB(t,s(4),.35)})`}><rect x={-34} y={-34} width={68} height={68} fill="#fff" stroke={N} strokeWidth={5}/><rect x={-24} y={-24} width={48} height={48} fill="none" stroke={R} strokeWidth={5}/></g>}
     {/* Serviette */}
     {nOn&&t<s(17)&&<g transform={`translate(${nx} ${BY-20}) scale(${PB(t,s(12),.35)})`}>
       {/* Quadrat (Ecke an A, Kante am Ufer nach rechts, Kante nach oben zur Tanne) -> faltet zur Hälfte (Dreieck mit Diagonale nach links oben) */}
       <g transform={t>=s(14)?'scale(-1 1)':''}>
        {/* Quadrat: Ecke = Standpunkt, Kante am Ufer, Kante zur Tanne. Falten entlang der Diagonale (0,0)->(NP,-NP) */}
        <path d={`M0 0 L${NP} 0 L${NP} ${-NP}Z`} fill="#fff" stroke={N} strokeWidth={6}/>
        <path d={`M8 -4 L${NP-6} -4 L${NP-6} ${-NP+14}`} stroke={R} strokeWidth={6} fill="none" opacity={.8}/>
        {fold<1&&<path d={`M0 0 L${NP} ${-NP} L${NP*fold} ${-NP+NP*fold}Z`} fill={fold>.5?'#f2f2f2':'#fff'} stroke={N} strokeWidth={6}/>}
        {fold<.5&&<path d={`M8 -14 L8 ${-NP+8} L${NP-14} ${-NP+8}`} stroke={R} strokeWidth={6} fill="none" opacity={.8*(1-fold*2)}/>}
        {fold>0&&<line x1={0} y1={0} x2={NP} y2={-NP} stroke={Y} strokeWidth={9} opacity={fold}/>}
       </g>
       {t>=s(12)&&t<s(13)&&<path d="M0 -40 L40 -40 L40 0" stroke={'#2f9e44'} strokeWidth={7} fill="none"/>}
     </g>}
    </g>
    {vign}
    {!(t>=s(7)-.05&&t<s(10))&&t<s(10)&&cards(t,S,X.cards,[5])}
    {t>=s(12)&&cards(t,S,X.cards,[15])}
    {countdown(t,S,[7,8,9])}
    {stamp(t,s(10),Math.max(.9,s(11)-s(10)),X.sol)}
    {t>=s(11)&&t<s(12)&&big(t,s(11),X.ans,'#2f9e44','#fff')}
    {flash(t,s(11))}
   </svg>
   {cap&&t<s(7)-.05&&<Caps W={X.W} t={t}/>}{cap&&t>=s(11)&&t<s(17)&&<Caps W={X.W} t={t}/>}
   {t>=s(18)-.1&&<div style={{position:'absolute',left:0,right:0,top:1470,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'14px 30px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(18)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {EMO[lang]} 🧻 / 🧮</span></div>}
  </AbsoluteFill>;
};
export const LK:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Lichter lang={lang} cap={cap}/>;
