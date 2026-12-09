import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,eio,PB,FONT,sents,cards,stamp,num,tag,cam,flash,vign} from './kit';
import {VJ} from './g2voices';
// Gläser-Rätsel v2 (4 Varianten, 5 Sprachen). Sätze: 0 Frage,1 Hahn,2 Hinweis,3 Kommentar+Zeit,[Lücke],4 Zeit um,5 Lösung:,6-8 Erklärung,9 Antwort,10 Hattest du,11 Speichern
const LG:any={
 de:{glas:'GLAS',q:['WELCHES GLAS IST','ZUERST VOLL?'],com:['ZAHL IN DIE','KOMMENTARE!'],up:['ZEIT IST UM!'],sol:'LÖSUNG',plug:'VERSTOPFT',high:'ZU HOCH!',save:'DRÜCK AUF SPEICHERN!',pre:'',
  h:{block:['ZWEI ROHRE SIND','VERSTOPFT!'],up:['SCHAU DIR DIE','ROHRE GENAU AN!'],u:['ZWEI GLÄSER SIND','UNTEN VERBUNDEN!'],combo:['ACHTUNG:','3 FALLEN!']}},
 en:{glas:'GLASS',q:['WHICH GLASS','FILLS FIRST?'],com:['COMMENT','YOUR NUMBER!'],up:["TIME'S UP!"],sol:'ANSWER',plug:'BLOCKED',high:'TOO HIGH!',save:'HIT SAVE!',pre:'',
  h:{block:['TWO PIPES ARE','BLOCKED!'],up:['LOOK AT THE','PIPES CLOSELY!'],u:['TWO GLASSES ARE','JOINED AT THE BOTTOM!'],combo:['CAREFUL:','3 TRAPS!']}},
 es:{glas:'VASO',q:['¿QUÉ VASO SE','LLENA PRIMERO?'],com:['¡ESCRIBE TU NÚMERO','EN LOS COMENTARIOS!'],up:['¡SE ACABÓ EL TIEMPO!'],sol:'SOLUCIÓN',plug:'TAPADO',high:'¡MUY ALTO!',save:'¡GUÁRDALO!',pre:'¡',
  h:{block:['¡DOS TUBOS ESTÁN','TAPADOS!'],up:['¡MIRA BIEN','LOS TUBOS!'],u:['¡DOS VASOS ESTÁN','UNIDOS ABAJO!'],combo:['¡CUIDADO:','3 TRAMPAS!']}},
 pt:{glas:'COPO',q:['QUAL COPO','ENCHE PRIMEIRO?'],com:['ESCREVE O NÚMERO','NOS COMENTÁRIOS!'],up:['ACABOU O TEMPO!'],sol:'SOLUÇÃO',plug:'ENTUPIDO',high:'ALTO DEMAIS!',save:'GUARDA O VÍDEO!',pre:'',
  h:{block:['DOIS CANOS ESTÃO','ENTUPIDOS!'],up:['OLHA BEM','PARA OS CANOS!'],u:['DOIS COPOS ESTÃO','LIGADOS EM BAIXO!'],combo:['ATENÇÃO:','3 ARMADILHAS!']}},
 fr:{glas:'VERRE',q:['QUEL VERRE SE','REMPLIT EN PREMIER ?'],com:['ÉCRIS TON NUMÉRO','EN COMMENTAIRE !'],up:['TEMPS ÉCOULÉ !'],sol:'SOLUTION',plug:'BOUCHÉ',high:'TROP HAUT !',save:'ENREGISTRE-LA !',pre:'',
  h:{block:['DEUX TUYAUX','SONT BOUCHÉS !'],up:['REGARDE BIEN','LES TUYAUX !'],u:['DEUX VERRES SONT','RELIÉS EN BAS !'],combo:['ATTENTION :','3 PIÈGES !']}},
};
type P={a:number,ha:number,s:'l'|'r',b:number,ex:number,plug?:1,up?:1};
type Act={fill?:[number,number][],dur?:number,flow?:number,mark?:number};
type Vr={ans:number,gl:[number,number,number,number][],p:P[],u?:[number,number],steps:[number,number,Act][],hint:string};
const ROW1=[[290,800,190,140],[790,800,190,140]] as [number,number,number,number][];
export const GV:Record<string,Vr>={
 block:{ans:5,hint:'plug',gl:[[540,520,190,140],...ROW1,[220,1080,190,140],[540,1080,190,140],[860,1080,190,140]],
  p:[{a:0,ha:.2,s:'l',b:1,ex:320,plug:1},{a:0,ha:.65,s:'r',b:2,ex:760},{a:1,ha:.3,s:'l',b:3,ex:180},{a:1,ha:.55,s:'r',b:4,ex:510},{a:2,ha:.15,s:'r',b:5,ex:900,plug:1},{a:2,ha:.5,s:'l',b:4,ex:570}],
  steps:[[6,0,{mark:0}],[6,.3,{fill:[[0,.65]],dur:1.2}],[6,1.5,{flow:1}],[7,0,{mark:4}],[7,.2,{fill:[[2,.5]],dur:1.2}],[7,1.4,{flow:5}],[8,0,{fill:[[4,1]],dur:2.4}]]},
 up:{ans:6,hint:'',gl:[[540,520,190,140],...ROW1,[220,1080,190,140],[540,1080,190,140],[860,1080,190,140]],
  p:[{a:0,ha:.3,s:'l',b:1,ex:290,up:1},{a:0,ha:.6,s:'r',b:2,ex:760},{a:2,ha:.25,s:'r',b:5,ex:900},{a:2,ha:.6,s:'l',b:4,ex:570},{a:1,ha:.3,s:'l',b:3,ex:180},{a:1,ha:.55,s:'r',b:4,ex:510}],
  steps:[[6,0,{mark:0}],[7,0,{fill:[[0,.6]],dur:1.2}],[7,1.2,{flow:1}],[8,0,{fill:[[2,.25]],dur:.8}],[8,.8,{flow:2}],[8,1,{fill:[[5,1]],dur:2.2}]]},
 u:{ans:3,hint:'u',gl:[[540,520,190,140],[290,800,190,140],[790,860,130,140],[220,1080,190,140],[860,1080,190,140]],
  p:[{a:0,ha:.35,s:'l',b:1,ex:320},{a:0,ha:.7,s:'r',b:4,ex:900},{a:1,ha:.8,s:'l',b:3,ex:180}],u:[1,2],
  steps:[[6,0,{fill:[[0,.35]],dur:1}],[6,1,{flow:0}],[7,0,{fill:[[1,.45],[2,.66]],dur:1.6}],[8,0,{fill:[[1,.684],[2,1]],dur:1.6}]]},
 combo:{ans:4,hint:'',gl:[[540,520,190,140],...ROW1,[220,1140,130,140],[540,1080,190,140],[860,1080,190,140]],
  p:[{a:0,ha:.2,s:'l',b:1,ex:260,up:1},{a:0,ha:.45,s:'r',b:2,ex:760,plug:1},{a:0,ha:.7,s:'l',b:1,ex:320},{a:1,ha:.35,s:'r',b:4,ex:510},{a:2,ha:.3,s:'r',b:5,ex:900}],u:[4,3],
  steps:[[6,0,{mark:0}],[6,1.1,{mark:1}],[7,0,{fill:[[0,.7]],dur:1}],[7,1,{flow:2}],[7,1.2,{fill:[[1,.35]],dur:.8}],[7,2,{flow:3}],[8,0,{fill:[[4,.684],[3,1]],dur:2.2}]]},
};
const WATER='#4ea8de';
const sideX=(g:number[],ha:number,s:string)=>g[0]+(s==='l'?-1:1)*(g[3]/2-10*(1-ha));
const ptsOf=(V:Vr,p:P)=>{const A=V.gl[p.a],B=V.gl[p.b];const sx=sideX(A,p.ha,p.s),sy=A[1]+A[2]*(1-p.ha);const top=B[1]-12;
 if(p.up){const ox=sx+(p.s==='l'?-40:40),ay=A[1]-50;return [[sx,sy],[ox,sy],[ox,ay],[p.ex,ay],[p.ex,top]];}
 return [[sx,sy],[p.ex,sy],[p.ex,top]];};
const d=(pts:number[][])=>pts.map((q,i)=>(i?'L':'M')+q[0]+' '+q[1]).join(' ');
const Glas2:React.FC<{lang:string,v:string}>=({lang,v})=>{
 const f=useCurrentFrame(),t=f/30,X=LG[lang],V=GV[v],W=VJ[v+'_'+lang],S=sents(W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=W.duration;const gap=W.gap;
 const sol=s(5),solved=t>=s(9);
 const at=(st:[number,number,Act])=>s(st[0])+st[1];
 // Füllstände
 const lv=V.gl.map(()=>0);lv[0]=t>=s(1)?.12*eio((t-s(1))/1.5):0;
 for(const st of V.steps){const a=at(st);if(st[2].fill&&t>=a){for(const [g,to] of st[2].fill){const from=lv[g];lv[g]=from+(to-from)*eio((t-a)/(st[2].dur||1));}}}
 const flowing=(i:number)=>V.steps.some(st=>st[2].flow===i&&t>=at(st));
 const markT=(i:number)=>{const st=V.steps.find(x=>x[2].mark===i);return st?at(st):1e9;};
 const hintOn=t>=s(2)&&t<e(2)+.6;
 const tapOn=(t>=s(1)&&t<s(1)+1.6)||t>=s(6);
 const pipe=(p:P,i:number)=>{const pts=ptsOf(V,p);const fl=flowing(i);const mk=t>=markT(i);
  const hx=(pts[0][0]+pts[1][0])/2,hy=pts[0][1];
  return <g key={'p'+i}><path d={d(pts)} fill="none" stroke={N} strokeWidth={30} strokeLinejoin="round"/><path d={d(pts)} fill="none" stroke={mk&&p.up?'#e8a0a0':'#adb5bd'} strokeWidth={18} strokeLinejoin="round"/>
   {fl&&<path d={d(pts)} fill="none" stroke={WATER} strokeWidth={12} strokeLinejoin="round" strokeDasharray="24 14" strokeDashoffset={-t*140}/>}
   {p.plug&&<g transform={`translate(${hx} ${hy})`}><rect x={-20} y={-24} width={40} height={48} rx={8} fill={R} stroke={(hintOn&&V.hint==='plug')||mk?Y:N} strokeWidth={(hintOn&&V.hint==='plug')||mk?10:6}/></g>}
   {p.up&&mk&&<g transform={`translate(${(pts[2][0]+pts[3][0])/2} ${pts[2][1]}) scale(${PB(t,markT(i),.3)})`}><circle r={30} fill={R} stroke="#fff" strokeWidth={5}/><path d="M-12 -12 L12 12 M12 -12 L-12 12" stroke="#fff" strokeWidth={8} strokeLinecap="round"/></g>}
   {p.up&&mk&&<line x1={V.gl[p.a][0]-V.gl[p.a][3]/2-50} x2={V.gl[p.a][0]+V.gl[p.a][3]/2+10} y1={V.gl[p.a][1]} y2={V.gl[p.a][1]} stroke={R} strokeWidth={5} strokeDasharray="12 8" opacity={.9}/>}
  </g>;};
 const uPipe=()=>{if(!V.u)return null;const A=V.gl[V.u[0]],B=V.gl[V.u[1]];const yb=A[1]+A[2]-16;const xa=A[0]+(B[0]>A[0]?1:-1)*(A[3]/2-12),xb=B[0]+(B[0]>A[0]?-1:1)*(B[3]/2-12);const dd=`M${xa} ${yb} L${xb} ${yb}`;const wet=lv[V.u[0]]>0||lv[V.u[1]]>0;const hl=hintOn&&V.hint==='u';
  return <g><path d={dd} stroke={hl?Y:N} strokeWidth={hl?40:30}/><path d={dd} stroke={wet?WATER:'#adb5bd'} strokeWidth={18}/></g>;};
 const glass=(i:number)=>{const [x,y,h,w]=V.gl[i];const hi=solved&&i===V.ans-1;const L=cl(lv[i]);return <g key={'g'+i}>
  <path d={`M${x-w/2} ${y} L${x-w/2+10} ${y+h} L${x+w/2-10} ${y+h} L${x+w/2} ${y}Z`} fill="#ffffff55"/>
  <rect x={x-w/2+8} y={y+h-L*h} width={w-16} height={L*h} fill={WATER} opacity={.88}/>
  <path d={`M${x-w/2} ${y} L${x-w/2+10} ${y+h} L${x+w/2-10} ${y+h} L${x+w/2} ${y}`} fill="none" stroke={hi?G:N} strokeWidth={hi?12:9} strokeLinejoin="round"/>
  {num(x,y+h+46,i+1,hi,34)}</g>;};
 const g0=V.gl[0];
 const tl=Math.max(0,Math.min(Math.round(gap[1]-gap[0]),Math.ceil(gap[1]-t-1e-6)));
 return <AbsoluteFill style={{background:'#1b263b'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <g transform={cam(t,dur,sol,540,900)}>
    <rect width={1080} height={1920} fill="#e6e2d6"/>
    {[...Array(18)].map((_,i)=><rect key={'h'+i} x={0} y={i*110} width={1080} height={4} fill="#d3cebf"/>)}
    {[...Array(10)].map((_,i)=><rect key={'v'+i} x={i*120+((i%2)*0)} y={0} width={4} height={1400} fill="#d3cebf" opacity={.6}/>)}
    <rect x={-20} y={1400} width={1120} height={520} fill="#6c584c"/><rect x={-20} y={1400} width={1120} height={18} fill="#8a705f"/>
    <g><rect x={430} y={408} width={220} height={40} rx={14} fill="#adb5bd" stroke={N} strokeWidth={7}/><rect x={514} y={444} width={52} height={48} fill="#adb5bd" stroke={N} strokeWidth={7}/><rect x={610} y={382} width={36} height={28} rx={8} fill={R} stroke={N} strokeWidth={6}/>
     {tapOn&&<rect x={531} y={492} width={18} height={g0[1]+g0[2]-492-cl(lv[0])*g0[2]} fill={WATER} opacity={.9}/>}</g>
    {uPipe()}
    {V.p.map((p,i)=>pipe(p,i))}
    {V.gl.map((_,i)=>glass(i))}
    {V.p.map((p,i)=>{const mk=t>=markT(i);if(!mk)return null;const pts=ptsOf(V,p);const txt=p.plug?X.plug:X.high;const w=txt.length*30*.62+50;
     const x0=p.plug?(pts[0][0]+pts[1][0])/2:(pts[2][0]+pts[3][0])/2,y0=p.plug?pts[0][1]-62:pts[2][1]-62;const x=Math.max(140+w/2,Math.min(940-w/2,x0));
     return (t<markT(i)+2.8)?<g key={'tg'+i}>{tag(x,y0,txt,R,'#fff',30)}</g>:null;})}
   </g>
   {vign}
   {cards(t,S,{0:X.q,2:X.h[v],3:X.com,4:X.up},[0])}
   {t>=gap[0]&&t<gap[1]+.2&&<g transform={`translate(540 300) scale(${PB(t,gap[0],.3)})`}><circle r={92} fill={C} stroke={N} strokeWidth={8}/><circle r={78} fill="none" stroke={R} strokeWidth={12} strokeDasharray={`${2*Math.PI*78*cl((gap[1]-t)/(gap[1]-gap[0]))} 999`} transform="rotate(-90)"/><text y={38} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={104} fill={N}>{tl}</text></g>}
   {stamp(t,sol,1.0,X.sol)}
   {stamp(t,s(9),Math.max(1.6,s(10)-s(9)+.2),`${X.pre}${X.glas} ${V.ans}!`,560,110)}
   {t>=s(11)-.1&&<g transform={`translate(540 300) scale(${PB(t,s(11)-.1,.3)})`}><rect x={-330} y={-60} width={660} height={120} rx={60} fill="#e63946" stroke="#fff" strokeWidth={7}/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={X.save.length>16?46:54} fill="#fff">{X.save}</text></g>}
   {flash(t,sol)}
  </svg>
 </AbsoluteFill>;
};
export const GL2:React.FC<{lang:string,v:string}>=(p)=><Glas2 {...p}/>;
