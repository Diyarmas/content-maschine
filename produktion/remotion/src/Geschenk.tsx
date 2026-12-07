import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,FONT} from './kit';
import SEQ from './gs_seq.json';
import WDE from './w_gs_de.json';import WEN from './w_gs_en.json';import WES from './w_gs_es.json';import WPT from './w_gs_pt.json';import WFR from './w_gs_fr.json';
// Format "Folge dem goldenen Geschenk" (Verfolgen im 3x4-Raster, Auflösung im Video)
const W='#ffffff',GOLD='#ffc93c',RED='#e4572e',O='#ff8c42',GREEN='#3fae86';
const T:any={
 de:{W:WDE,t1:'FOLGE DEM',t2:'GOLDENEN GESCHENK',q:'WELCHE NUMMER?',qs:'SCHREIB DIE ZAHL 👇',go:'LOS!',sol:'NUMMER',got:'HATTEST DU ES?',tap:'TIPPE DOPPELT!'},
 en:{W:WEN,t1:'FOLLOW THE',t2:'GOLDEN GIFT',q:'WHICH NUMBER?',qs:'COMMENT THE NUMBER 👇',go:'GO!',sol:'NUMBER',got:'DID YOU GET IT?',tap:'DOUBLE TAP!'},
 es:{W:WES,t1:'SIGUE EL',t2:'REGALO DORADO',q:'¿QUÉ NÚMERO?',qs:'ESCRIBE EL NÚMERO 👇',go:'¡YA!',sol:'NÚMERO',got:'¿LO ACERTASTE?',tap:'¡TOCA DOS VECES!'},
 pt:{W:WPT,t1:'SEGUE O',t2:'PRESENTE DOURADO',q:'QUE NÚMERO?',qs:'ESCREVE O NÚMERO 👇',go:'JÁ!',sol:'NÚMERO',got:'ACERTASTE?',tap:'TOCA DUAS VEZES!'},
 fr:{W:WFR,t1:'SUIS LE',t2:'CADEAU DORÉ',q:'QUEL NUMÉRO ?',qs:'ÉCRIS LE NUMÉRO 👇',go:'GO !',sol:'NUMÉRO',got:'TU L’AS EU ?',tap:'TAPE DEUX FOIS !'},
};
const cl=(x:number)=>Math.max(0,Math.min(1,x));
const eio=(x:number)=>{x=cl(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
const back=(x:number)=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
type Wd={w:string;s:number;e:number};
const sentsW=(Wj:any)=>{const S:Wd[][]=[];let cur:Wd[]=[];for(const x of Wj.words){cur.push(x);if(/[.?!:]$/.test(x.w)){S.push(cur);cur=[];}}return S;};
const txt=(s:string,x:number,y:number,size:number,fill=W,stroke=N,sw=14)=><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} stroke={stroke} strokeWidth={sw} paintOrder="stroke" strokeLinejoin="round">{s}</text>;
const COLS=SEQ.cols,CELL=250,GX=540-COLS*CELL/2,GY=430;
const cpos=(s:number)=>[GX+(s%COLS)*CELL+CELL/2,GY+Math.floor(s/COLS)*CELL+CELL/2];
const STEPS:any[]=SEQ.steps;const GAP=SEQ.gap;
// Zustand zur Zeit u (Sekunden ab Shuffle-Start): Position+Neigung je Geschenk-ID
const state=(u:number)=>{let slot=[...Array(12).keys()];const pos:number[][]=slot.map(s=>cpos(s));const tilt=Array(12).fill(0);let t0=0;
 for(const st of STEPS){const a=t0,b=t0+st.d;
  if(u>=b){for(const [p,q] of st.p){const hp=slot[p],hq=slot[q];slot[p]=hq;slot[q]=hp;}t0=b+GAP;continue;}
  if(u>=a){const k=eio((u-a)/st.d);const th=Math.PI*k;for(const [p,q] of st.p){const hp=slot[p],hq=slot[q];const P0=cpos(p),Q0=cpos(q);const mx=(P0[0]+Q0[0])/2,my=(P0[1]+Q0[1])/2;
    const rot=(X:number[])=>{const dx=X[0]-mx,dy=X[1]-my;return [mx+dx*Math.cos(th)-dy*Math.sin(th),my+dx*Math.sin(th)+dy*Math.cos(th)];};
    pos[hp]=rot(P0);pos[hq]=rot(Q0);tilt[hp]=Math.sin(th)*22;tilt[hq]=Math.sin(th)*22;}
   // nicht bewegte Geschenke an ihre Slots
   const moving=new Set(st.p.flat().map((s:number)=>slot[s]));slot.forEach((h,s)=>{if(!moving.has(h))pos[h]=cpos(s);});
   return {pos,tilt,slot,prog:(t0+(u-a))/SEQ.total};}
  break;}
 slot.forEach((h,s)=>{pos[h]=cpos(s);});return {pos,tilt,slot,prog:cl(u/SEQ.total)};};
const gift=(x:number,y:number,o:{gold?:boolean,tilt?:number,lid?:number,sx?:number,op?:number,key:string})=>{const body=o.gold?GOLD:RED,lid=o.gold?'#ffe08a':'#f0784f',rib=o.gold?RED:GOLD;const L=o.lid||0;
 return <g key={o.key} transform={`translate(${x} ${y}) rotate(${o.tilt||0}) scale(${o.sx??1} 1)`} opacity={o.op??1}>
  <ellipse cx={0} cy={78} rx={82} ry={14} fill="#000" opacity={.28}/>
  <rect x={-72} y={-30} width={144} height={104} rx={10} fill={body} stroke={N} strokeWidth={7}/>
  <rect x={-14} y={-30} width={28} height={104} fill={rib} stroke={N} strokeWidth={5}/>
  <g transform={`translate(${-L*62} ${-L*34}) rotate(${-L*32})`}>
   <rect x={-82} y={-58} width={164} height={34} rx={8} fill={lid} stroke={N} strokeWidth={7}/>
   <rect x={-14} y={-58} width={28} height={34} fill={rib} stroke={N} strokeWidth={5}/>
   <ellipse cx={-26} cy={-70} rx={28} ry={16} fill={rib} stroke={N} strokeWidth={6} transform="rotate(-20 -26 -70)"/>
   <ellipse cx={26} cy={-70} rx={28} ry={16} fill={rib} stroke={N} strokeWidth={6} transform="rotate(20 26 -70)"/>
   <circle cx={0} cy={-64} r={11} fill={rib} stroke={N} strokeWidth={5}/>
  </g>
  <path d="M-58 -18 L-58 50" stroke="#fff" strokeWidth={8} opacity={.22} strokeLinecap="round"/>
 </g>;};
const star=(x:number,y:number,r:number,fill=GOLD)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(x+rr*Math.cos(a)).toFixed(1)+' '+(y+rr*Math.sin(a)).toFixed(1);}return <path d={d+'Z'} fill={fill} stroke={N} strokeWidth={5} strokeLinejoin="round"/>;};
const Geschenk:React.FC<{lang:string}>=({lang})=>{
 const f=useCurrentFrame(),t=f/30,c=T[lang];const SW=sentsW(c.W);const s=(k:number)=>SW[k][0].s,e=(k:number)=>SW[k][SW[k].length-1].e;
 const g0=(c.W as any).gap[0];const sh0=g0+.3;const shEnd=sh0+SEQ.total;
 const st=state(t-sh0);const tgt=SEQ.start;const fin=SEQ.final;
 const flip=g0-.55;const fu=cl((t-flip)/.3);const sx=t<flip?1:Math.abs(Math.cos(fu*Math.PI));const gold=t<flip+.15;
 const rev=s(8)-.1;const revOn=t>=rev;const lid=revOn?back((t-rev)/.45):0;
 const showNums=t>=shEnd+.1;const cd=[4,5,6].findIndex((k,i)=>t>=s(k)-.05&&t<(i<2?s([4,5,6][i+1])-.05:e(6)+.4));
 const intro=t<sh0;
 const bob=Math.sin(t*7)*10;
 return <AbsoluteFill>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
   <defs>
    <radialGradient id="bgG" cx="50%" cy="42%" r="75%"><stop offset="0%" stopColor="#243a7a"/><stop offset="100%" stopColor="#0b1430"/></radialGradient>
    <radialGradient id="glw" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#fff3b0" stopOpacity=".95"/><stop offset="100%" stopColor="#ffc93c" stopOpacity="0"/></radialGradient>
   </defs>
   <rect width={1080} height={1920} fill="url(#bgG)"/>
   {[[90,120],[980,240],[150,1520],[960,1460],[60,880],[1020,760],[300,90],[820,1700],[240,1820],[700,60]].map(([x,y],i)=><circle key={'sn'+i} cx={x} cy={y} r={i%3?5:8} fill="#fff" opacity={.35}/>)}
   {/* Titel / Frage */}
   {t<s(2)-.1?<g>{txt(c.t1,540,190,74,W,N,16)}{txt(c.t2,540,285,c.t2.length>14?76:88,GOLD,N,16)}</g>
    :t<s(9)-.1?<g transform={`scale(1)`}>{txt(c.q,540,220,96,W,N,16)}{txt(c.qs,540,300,46,GOLD,N,10)}</g>
    :<g transform={`translate(540 240) scale(${back((t-s(9)+.1)/.3)})`}>{txt(c.got,0,0,88,W,N,16)}</g>}
   {/* Brett */}
   <rect x={GX-30} y={GY-30} width={COLS*CELL+60} height={4*CELL+60} rx={40} fill="#13224f" stroke="#3a5199" strokeWidth={6}/>
   {[1,2].map(i=><line key={'v'+i} x1={GX+i*CELL} y1={GY} x2={GX+i*CELL} y2={GY+4*CELL} stroke="#3a5199" strokeWidth={4} opacity={.7}/>)}
   {[1,2,3].map(i=><line key={'h'+i} x1={GX} y1={GY+i*CELL} x2={GX+COLS*CELL} y2={GY+i*CELL} stroke="#3a5199" strokeWidth={4} opacity={.7}/>)}
   {/* Glow hinter Ziel */}
   {(gold||revOn)&&(()=>{const p=revOn?cpos(fin):st.pos[tgt];const a=revOn?cl((t-rev)/.3):1-cl((t-flip)/.3);return <circle cx={p[0]} cy={p[1]} r={revOn?170:150} fill="url(#glw)" opacity={a*(.85+.15*Math.sin(t*8))}/>;})()}
   {/* Geschenke */}
   {[...Array(12).keys()].map(h=>{const p=st.pos[h];const isT=h===tgt;const dim=revOn&&!isT?.35:1;
     return gift(p[0],p[1],{gold:isT&&(gold||revOn),tilt:st.tilt[h],sx:isT&&intro?sx:1,lid:isT?lid:0,op:dim,key:'g'+h});})}
   {revOn&&(()=>{const p=cpos(fin);const k=back((t-rev-.15)/.4);return <g transform={`translate(${p[0]} ${p[1]-78}) scale(${k})`}>{star(0,0,40)}</g>;})()}
   {/* Markierung Ziel-Feld im Intro */}
   {gold&&(()=>{const p=cpos(tgt);const k=1+.03*Math.sin(t*8);return <rect x={p[0]-CELL/2+8} y={p[1]-CELL/2+8} width={CELL-16} height={CELL-16} rx={26} fill="none" stroke={GOLD} strokeWidth={9} transform={`translate(${p[0]} ${p[1]}) scale(${k}) translate(${-p[0]} ${-p[1]})`} opacity={1-cl((t-flip)/.3)}/>;})()}
   {/* Nummern */}
   {showNums&&[...Array(12).keys()].map(sl=>{const p=cpos(sl);const hl=revOn&&sl===fin;const k=back((t-shEnd-.1-sl*.03)/.25);return <g key={'n'+sl} transform={`translate(${p[0]} ${p[1]+26}) scale(${k})`} opacity={revOn&&!hl?.35:1}><circle r={34} fill={hl?GREEN:W} stroke={N} strokeWidth={6}/>{txt(String(sl+1),0,15,44,hl?W:N,'none',0)}</g>;})}
   {/* LOS */}
   {t>=g0-.2&&t<g0+.9&&<g transform={`translate(540 1590) scale(${back((t-g0+.2)/.3)})`} opacity={1-cl((t-g0-.6)/.3)}><rect x={-150} y={-60} width={300} height={120} rx={60} fill={O} stroke={W} strokeWidth={7}/>{txt(c.go,0,26,72,W,'none',0)}</g>}
   {/* Fortschritt */}
   {t>=sh0&&t<shEnd+.3&&<g><rect x={GX} y={1560} width={COLS*CELL} height={26} rx={13} fill="#ffffff22"/><rect x={GX} y={1560} width={COLS*CELL*cl(st.prog)} height={26} rx={13} fill={O}/></g>}
   {/* Countdown */}
   {cd>=0&&<g transform={`translate(540 1640) scale(${back((t-s([4,5,6][cd]))/.25)})`}><circle r={86} fill={O} stroke={W} strokeWidth={8}/>{txt(String(3-cd),0,40,118,W,'none',0)}</g>}
   {/* Lösung */}
   {revOn&&t<s(10)-.1&&<g transform={`translate(540 1640) rotate(-5) scale(${back((t-rev)/.35)})`}><rect x={-260} y={-70} width={520} height={140} rx={30} fill={GREEN} stroke={W} strokeWidth={8}/>{txt(c.sol+' '+(fin+1),0,30,76,W,'none',0)}</g>}
   {t>=s(10)-.1&&<g transform={`translate(540 1640) scale(${back((t-s(10)+.1)/.3)})`}><rect x={-310} y={-62} width={620} height={124} rx={62} fill="#e63946" stroke={W} strokeWidth={7}/>{txt('❤ '+c.tap,0,24,c.tap.length>14?48:56,W,'none',0)}</g>}
  </svg>
 </AbsoluteFill>;
};
export const GS:React.FC<{lang:string}>=({lang})=><Geschenk lang={lang}/>;
