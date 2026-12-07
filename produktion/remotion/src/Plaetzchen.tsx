import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,FONT} from './kit';
import SEQ from './pz_seq.json';
import WDE from './w_pz_de.json';import WEN from './w_pz_en.json';import WES from './w_pz_es.json';import WPT from './w_pz_pt.json';import WFR from './w_pz_fr.json';
// Format "Welches Plätzchen bewegt sich nie?" (alles springt, eins bleibt; Auflösung im Video)
const W='#ffffff',GOLD='#ffc93c',RED='#e4572e',O='#ff8c42',GREEN='#3fae86',CREAM='#f6ead2';
const T:any={
 de:{W:WDE,t1:'WELCHES PLÄTZCHEN',t2:'BEWEGT SICH NIE?',q:'WO IST ES?',qs:'SCHREIB Z. B. „B3“ 👇',sol:'C5',got:'HATTEST DU ES?',tap:'TIPPE DOPPELT!'},
 en:{W:WEN,t1:'WHICH COOKIE',t2:'NEVER MOVES?',q:'WHERE IS IT?',qs:'COMMENT E.G. “B3” 👇',sol:'C5',got:'DID YOU GET IT?',tap:'DOUBLE TAP!'},
 es:{W:WES,t1:'¿QUÉ GALLETA',t2:'NUNCA SE MUEVE?',q:'¿DÓNDE ESTÁ?',qs:'ESCRIBE P. EJ. “B3” 👇',sol:'C5',got:'¿LA ENCONTRASTE?',tap:'¡TOCA DOS VECES!'},
 pt:{W:WPT,t1:'QUE BOLACHA',t2:'NUNCA SE MEXE?',q:'ONDE ESTÁ?',qs:'ESCREVE EX.: “B3” 👇',sol:'C5',got:'ACERTASTE?',tap:'TOCA DUAS VEZES!'},
 fr:{W:WFR,t1:'QUEL BISCUIT',t2:'NE BOUGE JAMAIS ?',q:'OÙ EST-IL ?',qs:'ÉCRIS PAR EX. « B3 » 👇',sol:'C5',got:'TU L’AS TROUVÉ ?',tap:'TAPE DEUX FOIS !'},
};
const cl=(x:number)=>Math.max(0,Math.min(1,x));
const back=(x:number)=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
type Wd={w:string;s:number;e:number};
const sentsW=(Wj:any)=>{const S:Wd[][]=[];let cur:Wd[]=[];for(const x of Wj.words){cur.push(x);if(/[.?!:]$/.test(x.w)){S.push(cur);cur=[];}}return S;};
const txt=(s:string,x:number,y:number,size:number,fill=W,stroke=N,sw=14)=><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} stroke={stroke} strokeWidth={sw} paintOrder="stroke" strokeLinejoin="round">{s}</text>;
const COLS=SEQ.cols,ROWS=SEQ.rows,CELL=108,GX=138,GY=470;const CS=.74;
const eio=(x:number)=>{x=cl(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
const ccen=(c:number,r:number)=>[GX+c*CELL+CELL/2,GY+r*CELL+CELL/2];
const DOUGH='#d89b55',DARK='#b5713a';
const starP=(r:number)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.5:r;d+=(i?'L':'M')+(rr*Math.cos(a)).toFixed(1)+' '+(rr*Math.sin(a)).toFixed(1);}return d+'Z';};
const cookie=(type:string,k:string)=>{
 if(type==='star')return <g key={k}><path d={starP(52)} fill={DOUGH} stroke={N} strokeWidth={5} strokeLinejoin="round"/><path d={starP(30)} fill="#fff3d6" opacity={.9}/></g>;
 if(type==='tree')return <g key={k}><path d="M0 -54 L36 -8 L20 -8 L46 30 L-46 30 L-20 -8 L-36 -8Z" fill={DOUGH} stroke={N} strokeWidth={5} strokeLinejoin="round"/><path d="M0 -38 L22 -10 M0 -38 L-22 -10 M-30 22 L30 22" stroke={GREEN} strokeWidth={9} strokeLinecap="round"/><rect x={-10} y={30} width={20} height={18} fill={DARK} stroke={N} strokeWidth={5}/><circle cx={-12} cy={6} r={5} fill={RED}/><circle cx={14} cy={10} r={5} fill={GOLD}/></g>;
 if(type==='man')return <g key={k}><circle cx={0} cy={-34} r={18} fill={DARK} stroke={N} strokeWidth={5}/><path d="M-12 -18 L-40 -8 L-36 4 L-14 0 L-22 46 L-6 48 L0 22 L6 48 L22 46 L14 0 L36 4 L40 -8 L12 -18Z" fill={DARK} stroke={N} strokeWidth={5} strokeLinejoin="round"/><circle cx={-6} cy={-37} r={3} fill="#fff"/><circle cx={6} cy={-37} r={3} fill="#fff"/><path d="M-7 -28 Q0 -23 7 -28" stroke="#fff" strokeWidth={3} fill="none"/><circle cx={0} cy={2} r={4} fill="#fff"/><circle cx={0} cy={16} r={4} fill="#fff"/></g>;
 if(type==='heart')return <g key={k}><path d="M0 44 C-60 6 -50 -40 -20 -42 C-8 -43 0 -34 0 -24 C0 -34 8 -43 20 -42 C50 -40 60 6 0 44Z" fill={DOUGH} stroke={N} strokeWidth={5} strokeLinejoin="round"/><path d="M0 28 C-36 4 -30 -26 -14 -26 C-6 -26 0 -20 0 -12 C0 -20 6 -26 14 -26 C30 -26 36 4 0 28Z" fill={RED}/></g>;
 return <g key={k}><path d="M14 -46 A48 48 0 1 0 30 38 A38 38 0 1 1 14 -46Z" fill="#e8c27a" stroke={N} strokeWidth={5} strokeLinejoin="round"/>{[[-20,-10],[-10,16],[-26,22],[4,-24]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={3.5} fill="#fff"/>)}</g>;};
const CK:any[]=SEQ.cookies;const STEP=SEQ.step,MOVE=SEQ.move,T0=.35;const NK=CK[0].p.length-1;
const Plaetzchen:React.FC<{lang:string}>=({lang})=>{
 const f=useCurrentFrame(),t=f/30,c=T[lang];const SW=sentsW(c.W);const s=(k:number)=>SW[k][0].s,e=(k:number)=>SW[k][SW[k].length-1].e;
 const rev=s(8)-.1;const revOn=t>=rev;const freezeT=Math.min(t,rev-.05);
 const kk=Math.floor((freezeT-T0)/STEP);const ku=freezeT<T0?0:eio((freezeT-T0-kk*STEP)/MOVE);
 const cpos=(ck:any)=>{if(freezeT<T0)return ccen(ck.p[0][0],ck.p[0][1]);const k=Math.min(kk,NK-1);const a=ccen(ck.p[k][0],ck.p[k][1]),b=ccen(ck.p[k+1][0],ck.p[k+1][1]);return [a[0]+(b[0]-a[0])*ku,a[1]+(b[1]-a[1])*ku];};
 const [tc,tr]=SEQ.tgt;
 const cd=[4,5,6].findIndex((k,i)=>t>=s(k)-.05&&t<(i<2?s([4,5,6][i+1])-.05:e(6)+.4));
 const tp=ccen(tc,tr);
 return <AbsoluteFill>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
   <defs><radialGradient id="bgP" cx="50%" cy="40%" r="80%"><stop offset="0%" stopColor="#7a1f2b"/><stop offset="100%" stopColor="#3a0c14"/></radialGradient>
    <pattern id="pp" width="46" height="46" patternUnits="userSpaceOnUse"><rect width="46" height="46" fill={CREAM}/><circle cx="23" cy="23" r="2" fill="#e2cfa6"/></pattern></defs>
   <rect width={1080} height={1920} fill="url(#bgP)"/>
   {t<s(2)-.1?<g>{txt(c.t1,540,190,c.t1.length>15?70:80,W,N,16)}{txt(c.t2,540,285,c.t2.length>15?70:80,GOLD,N,16)}</g>
    :t<s(9)-.1?<g>{txt(c.q,540,215,92,W,N,16)}{txt(c.qs,540,295,46,GOLD,N,10)}</g>
    :<g transform={`translate(540 240) scale(${back((t-s(9)+.1)/.3)})`}>{txt(c.got,0,0,c.got.length>15?74:88,W,N,16)}</g>}
   {/* Blech */}
   <rect x={GX-34} y={GY-34} width={COLS*CELL+68} height={ROWS*CELL+68} rx={34} fill="#4a4f5c" stroke={N} strokeWidth={8}/>
   <rect x={GX-8} y={GY-8} width={COLS*CELL+16} height={ROWS*CELL+16} rx={14} fill="url(#pp)"/>
   {[...Array(COLS-1).keys()].map(i=><line key={'v'+i} x1={GX+(i+1)*CELL} y1={GY} x2={GX+(i+1)*CELL} y2={GY+ROWS*CELL} stroke="#d9c59a" strokeWidth={3} strokeDasharray="10 10"/>)}
   {[...Array(ROWS-1).keys()].map(i=><line key={'h'+i} x1={GX} y1={GY+(i+1)*CELL} x2={GX+COLS*CELL} y2={GY+(i+1)*CELL} stroke="#d9c59a" strokeWidth={3} strokeDasharray="10 10"/>)}
   {/* Koordinaten */}
   {[...Array(COLS).keys()].map(i=>{const hl=revOn&&i===tc;return <g key={'cl'+i}>{txt('ABCDEFGH'[i],GX+i*CELL+CELL/2,GY-46,40,hl?GOLD:W,N,9)}</g>;})}
   {[...Array(ROWS).keys()].map(i=>{const hl=revOn&&i===tr;return <g key={'rl'+i}>{txt(String(i+1),GX-52,GY+i*CELL+CELL/2+14,38,hl?GOLD:W,N,9)}</g>;})}
   {revOn&&<g opacity={cl((t-rev)/.3)}><rect x={GX+tc*CELL} y={GY} width={CELL} height={ROWS*CELL} fill={GOLD} opacity={.22}/><rect x={GX} y={GY+tr*CELL} width={COLS*CELL} height={CELL} fill={GOLD} opacity={.22}/></g>}
   {/* Plätzchen (rutschen, Ziel id 0 steht immer) */}
   {CK.map((ck:any,i:number)=>{const p=cpos(ck);const op=revOn&&i!==0?.25:1;return <g key={'k'+i} transform={`translate(${p[0]} ${p[1]}) scale(${CS})`} opacity={op}>{cookie(ck.t,'c'+i)}</g>;})}
   {revOn&&<g transform={`translate(${tp[0]} ${tp[1]})`}><circle r={58*(1+.06*Math.sin(t*8))} fill="none" stroke={GOLD} strokeWidth={9}/><circle r={58*(1+.06*Math.sin(t*8))} fill="none" stroke={N} strokeWidth={3}/></g>}
   {/* Countdown */}
   {cd>=0&&<g transform={`translate(540 1740) scale(${back((t-s([4,5,6][cd]))/.25)})`}><circle r={86} fill={O} stroke={W} strokeWidth={8}/>{txt(String(3-cd),0,40,118,W,'none',0)}</g>}
   {revOn&&t<s(10)-.1&&<g transform={`translate(540 1740) rotate(-5) scale(${back((t-rev)/.35)})`}><rect x={-170} y={-72} width={340} height={144} rx={30} fill={GREEN} stroke={W} strokeWidth={8}/>{txt(c.sol,0,34,96,W,'none',0)}</g>}
   {t>=s(10)-.1&&<g transform={`translate(540 1740) scale(${back((t-s(10)+.1)/.3)})`}><rect x={-310} y={-62} width={620} height={124} rx={62} fill="#e63946" stroke={W} strokeWidth={7}/>{txt('❤ '+c.tap,0,24,c.tap.length>14?48:56,W,'none',0)}</g>}
  </svg>
 </AbsoluteFill>;
};
export const PZ:React.FC<{lang:string}>=({lang})=><Plaetzchen lang={lang}/>;
