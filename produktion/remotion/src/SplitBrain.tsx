import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,FONT} from './kit';
import SDE from './w_sb_de.json';import SEN from './w_sb_en.json';import SES from './w_sb_es.json';import SPT from './w_sb_pt.json';import SFR from './w_sb_fr.json';
const W='#ffffff',O='#ff8c42',GOLD='#ffc93c';
const T:any={
 de:{W:SDE,sub:'BEHALTE BEIDE KUGELN IM BLICK',q:'WO SIND DIE KUGELN?',qs:'OBEN ? · UNTEN ?',got:'HATTEST DU BEIDE?',tap:'TIPPE DOPPELT!',go:'LOS!'},
 en:{W:SEN,sub:'TRACK BOTH BALLS AT ONCE',q:'WHERE ARE THE BALLS?',qs:'TOP ? · BOTTOM ?',got:'DID YOU GET BOTH?',tap:'DOUBLE TAP!',go:'GO!'},
 es:{W:SES,sub:'SIGUE LAS DOS BOLAS A LA VEZ',q:'¿DÓNDE ESTÁN LAS BOLAS?',qs:'ARRIBA ? · ABAJO ?',got:'¿ACERTASTE LAS DOS?',tap:'¡TOCA DOS VECES!',go:'¡YA!'},
 pt:{W:SPT,sub:'SEGUE AS DUAS BOLAS AO MESMO TEMPO',q:'ONDE ESTÃO AS BOLAS?',qs:'CIMA ? · BAIXO ?',got:'ACERTASTE AS DUAS?',tap:'TOCA DUAS VEZES!',go:'JÁ!'},
 fr:{W:SFR,sub:'SUIS LES DEUX BALLES EN MÊME TEMPS',q:'OÙ SONT LES BALLES ?',qs:'HAUT ? · BAS ?',got:'TU AS LES DEUX ?',tap:'TAPE DEUX FOIS !',go:'GO !'},
};
const cl=(x:number)=>Math.max(0,Math.min(1,x));
const eio=(x:number)=>{x=cl(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
const back=(x:number)=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
type Wd={w:string;s:number;e:number};
const sentsW=(Wj:any)=>{const S:Wd[][]=[];let cur:Wd[]=[];for(const x of Wj.words){cur.push(x);if(/[.?!:]$/.test(x.w)){S.push(cur);cur=[];}}return S;};
const XS=[230,540,850];
// feste Tausch-Folgen (oben/unten verschieden, unten zeitversetzt)
const SW_TOP:[number,number][]=[[0,1],[1,2],[0,2],[0,1],[1,2],[0,1],[0,2],[1,2],[0,1],[0,2],[1,2],[0,1],[0,2]];
const SW_BOT:[number,number][]=[[1,2],[0,1],[0,2],[1,2],[0,1],[0,2],[1,2],[0,1],[1,2],[0,2],[0,1],[1,2]];
// Startposition Kugel (Hut-ID unter der sie liegt): oben Hut 1 (Mitte), unten Hut 0 (links)
const BALL_TOP=1,BALL_BOT=2;
const rowState=(t:number,t0:number,dur:number,gap:number,list:[number,number][])=>{
 // slot[i] = Hut-ID in Slot i; liefert x-Position je Hut + Höhen-Offset
 let slot=[0,1,2];const pos:number[]=[XS[0],XS[1],XS[2]];const dy=[0,0,0];
 for(let k=0;k<list.length;k++){const a=t0+k*(dur+gap);const [i,j]=list[k];const hi=slot[i],hj=slot[j];
  if(t>=a+dur){slot=[...slot];slot[i]=hj;slot[j]=hi;continue;}
  if(t>=a){const u=eio((t-a)/dur);pos[hi]=XS[i]+(XS[j]-XS[i])*u;pos[hj]=XS[j]+(XS[i]-XS[j])*u;dy[hi]=-Math.sin(u*Math.PI)*110;dy[hj]=Math.sin(u*Math.PI)*110;
   slot.forEach((h,s)=>{if(h!==hi&&h!==hj)pos[h]=XS[s]});return {pos,dy,slot};}
  break;}
 slot.forEach((h,s)=>{pos[h]=XS[s]});return {pos,dy,slot};};
const hat=(x:number,y:number,lift:number,band:string,key:string)=> <g key={key} transform={`translate(${x} ${y-lift})`}>
 <ellipse cx={0} cy={lift+12} rx={120*(1-cl(lift/400)*.3)} ry={18} fill="#000" opacity={.35}/>
 <ellipse cx={0} cy={0} rx={130} ry={30} fill="#1b1f2e" stroke={W} strokeWidth={5}/>
 <path d="M-82 -6 L-74 -230 Q0 -250 74 -230 L82 -6 Z" fill="#232838" stroke={W} strokeWidth={5}/>
 <ellipse cx={0} cy={-230} rx={74} ry={18} fill="#2c3246" stroke={W} strokeWidth={5}/>
 <path d="M-80 -70 L80 -70 L81 -32 L-81 -32Z" fill={band}/>
 <path d="M-60 -200 Q-50 -120 -58 -90" stroke={W} strokeWidth={8} opacity={.18} fill="none" strokeLinecap="round"/></g>;
const ball=(x:number,y:number,hl=false)=> <g transform={`translate(${x} ${y})`}><circle r={hl?42:36} fill={GOLD} stroke={N} strokeWidth={6}/><circle cx={-11} cy={-12} r={10} fill="#fff" opacity={.6}/></g>;
const txt=(s:string,x:number,y:number,size:number,fill=W,stroke=N,sw=14)=><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} stroke={stroke} strokeWidth={sw} paintOrder="stroke" strokeLinejoin="round">{s}</text>;
const SplitBrain:React.FC<{lang:string}>=({lang})=>{
 const f=useCurrentFrame(),t=f/30,c=T[lang];const SW=sentsW(c.W);const s=(k:number)=>SW[k][0].s,e=(k:number)=>SW[k][SW[k].length-1].e;
 const g0=(c.W as any).gap[0],g1=(c.W as any).gap[1];
 const top=rowState(t,g0+.25,.5,.25,SW_TOP),bot=rowState(t,g0+.6,.48,.29,SW_BOT);
 const yT=760,yB=1520;
 // Anheben: Intro (Kugeln zeigen), Auflösung
 const introLift=t<g0?Math.min(cl((t-.2)/.35),1-cl((t-(g0-.7))/.4))*150:0;
 const revLift=t>=s(7)-.05?back((t-s(7)+.05)/.45)*170:0;const lift=Math.max(introLift,revLift);
 const finT=top.slot.indexOf(BALL_TOP),finB=bot.slot.indexOf(BALL_BOT);
 const showNums=t>=s(2)-.1;
 const cd=[4,5,6].findIndex((k,i)=>t>=s(k)-.05&&t<(i<2?s([4,5,6][i+1])-.05:e(6)+.5));
 const row=(st:any,y:number,band:string,ballHat:number,fin:number,id:string)=> <g>
   {lift>20&&ball(st.pos[ballHat],y-12,t>=s(7))}
   {[0,1,2].map(h=>hat(st.pos[h],y+st.dy[h]*.6,lift,band,id+h))}
   {showNums&&[0,1,2].map(i=>{const hl=t>=s(7)&&i===fin;return <g key={id+'n'+i} transform={`translate(${XS[i]} ${y+95})`}><circle r={34} fill={hl?'#3fae86':'#ffffff22'} stroke={W} strokeWidth={4}/>{txt(String(i+1),0,16,44,W,'none',0)}</g>})}
 </g>;
 return <AbsoluteFill>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
   <defs><radialGradient id="gt" cx="50%" cy="45%" r="70%"><stop offset="0%" stopColor="#1f5f63"/><stop offset="100%" stopColor="#0b2427"/></radialGradient>
    <radialGradient id="gb" cx="50%" cy="55%" r="70%"><stop offset="0%" stopColor="#4a2560"/><stop offset="100%" stopColor="#1a0d24"/></radialGradient></defs>
   <rect width={1080} height={960} fill="url(#gt)"/><rect y={960} width={1080} height={960} fill="url(#gb)"/>
   <rect y={952} width={1080} height={16} fill={W} opacity={.85}/>
   {txt('SPLIT BRAIN',540,215,118,W,N,18)}
   {t<s(2)-.1&&txt(c.sub,540,300,c.sub.length>28?40:50,GOLD,N,10)}
   {row(top,yT,'#e4572e',BALL_TOP,finT,'t')}
   {row(bot,yB,'#2a9d8f',BALL_BOT,finB,'b')}
   {t>=g0-.2&&t<g0+1&&<g transform={`translate(540 960) scale(${back((t-g0+.2)/.3)})`} opacity={1-cl((t-g0-.7)/.3)}><rect x={-150} y={-60} width={300} height={120} rx={60} fill={O} stroke={W} strokeWidth={7}/>{txt(c.go,0,26,72,W,'none',0)}</g>}
   {t>=s(2)-.1&&t<s(7)-.1&&<g>
     <g transform="translate(540 300)">{txt(c.q,0,0,c.q.length>20?58:68,W,N,14)}{txt(c.qs,0,70,46,GOLD,N,10)}</g>
     {cd>=0&&<g transform={`translate(540 960) scale(${back((t-s([4,5,6][cd]))/.25)})`}><circle r={86} fill={O} stroke={W} strokeWidth={8}/>{txt(String(3-cd),0,40,118,W,'none',0)}</g>}
   </g>}
   {t>=s(8)-.1&&<g transform={`translate(540 300) scale(${back((t-s(8))/.3)})`}>{txt(c.got,0,0,c.got.length>18?58:66,W,N,14)}</g>}
   {t>=s(9)-.1&&<g transform={`translate(540 960) scale(${back((t-s(9))/.3)})`}><rect x={-300} y={-62} width={600} height={124} rx={62} fill="#e63946" stroke={W} strokeWidth={7}/>{txt('❤ '+c.tap,0,24,56,W,'none',0)}</g>}
  </svg>
 </AbsoluteFill>;
};
export const SB:React.FC<{lang:string}>=({lang})=><SplitBrain lang={lang}/>;
