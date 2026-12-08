import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,cam,flash,vign} from './kit';
import WD from './w_fi_de.json';
// „Wo ist dein Fisch?“ – Ziel: roter Fisch mit Herz (Fisch 0, Start Platz 0). Tausche siehe ROUNDS; Ende Platz 7 = Nummer 8.
// Sätze: 0 Merk dir · 1 Der rote · 2 nicht aus den Augen (2 bunte Tausche) · 3 Tintenfisch · 4 gleich · 5 Und los (danach 12 Runden) · 6 Wo? · 7 Kommentare · 8-10 Countdown · 11 Lösung: · 12 Nummer acht · 13 Weg · 14-15 CTA
const INK='#1d2540';
const L:any={de:{W:WD,sol:'LÖSUNG',ans:'NUMMER 8!',mine:'DEIN FISCH',blink:'NICHT BLINZELN!',heart:'TIPPE DOPPELT!',
 cards:{0:['MERK DIR','DIESEN FISCH!'],1:['DER ROTE','MIT DEM HERZ'],2:['NICHT AUS DEN','AUGEN LASSEN!'],3:['ACHTUNG!'],4:['JETZT SEHEN ALLE','GLEICH AUS'],6:['WO IST','DEIN FISCH?'],7:['NUMMER IN DIE','KOMMENTARE!'],13:['SO IST ER','GESCHWOMMEN'],14:['HATTEST DU IHN?']}}};
const SX=[250,540,830],SY=[690,920,1150,1380];
const slotXY=(k:number):[number,number]=>[SX[k%3],SY[Math.floor(k/3)]];
const FISH=[
 {c:'#e63946',p:'heart'},{c:'#ff7eb6',p:'star'},{c:'#8e6bbf',p:'dots'},
 {c:'#eef1f4',p:'none'},{c:'#9ad66b',p:'scales'},{c:'#2d8a4e',p:'dots'},
 {c:'#2ec4b6',p:'zig'},{c:'#a0673a',p:'none'},{c:'#3a6fd8',p:'chev'},
 {c:'#ffd23f',p:'stripes'},{c:'#ff8c1a',p:'clown'},{c:'#8fd3f4',p:'dots'}];
type Rd={t:number;d:number;sw:[number,number][]};
const COLR:[number,number][][]=[[[0,4]],[[1,2]]];
const DARKR:[number,number][][]=[[[4,7]],[[3,5],[7,8]],[[8,11],[0,1]],[[10,11]],[[6,10],[2,5]],[[6,3]],[[3,4],[9,10]],[[1,4]],[[1,2],[7,8]],[[2,5]],[[5,8],[0,3]],[[8,7]]];
// Positionen aller Fische zur Zeit t; liefert auch Spur des Ziel-Fischs
const state=(t:number,rounds:Rd[])=>{const occ=[...Array(12)].map((_,i)=>i);const pos:[number,number][]=occ.map((_,i)=>slotXY(i));const trail:[number,number][]=[slotXY(0)];
 for(const r of rounds){if(t>=r.t+r.d){for(const [a,b] of r.sw){const fa=occ[a],fb=occ[b];occ[a]=fb;occ[b]=fa;}
   for(const [a,b] of r.sw){if(occ[a]===0||occ[b]===0){trail.push(slotXY(occ[a]===0?a:b));}}continue;}
  if(t>r.t){const u=eio((t-r.t)/r.d);for(const [a,b] of r.sw){const fa=occ[a],fb=occ[b];const [ax,ay]=slotXY(a),[bx,by]=slotXY(b);const dx=bx-ax,dy=by-ay,dl=Math.hypot(dx,dy)||1;const nx=-dy/dl,ny=dx/dl;const arc=Math.sin(u*Math.PI)*70;
    pos[fa]=[ax+dx*u+nx*arc,ay+dy*u+ny*arc];pos[fb]=[bx-dx*u-nx*arc,by-dy*u-ny*arc];
    if(fa===0||fb===0){const p=pos[0];trail.push(p);}}}
  break;}
 occ.forEach((f,k)=>{const moving=rounds.some(r=>t>r.t&&t<r.t+r.d&&r.sw.some(([a,b])=>a===k||b===k));if(!moving)pos[f]=slotXY(k);});
 return {pos,occ,trail};};
const Fish:React.FC<{x:number;y:number;f:number;dark:boolean;t:number;glow?:boolean;s?:number}>=({x,y,f,dark,t,glow,s=1})=>{const F=FISH[f];const body=dark?'#2b2445':F.c;const wag=Math.sin(t*7+f)*10;const bob=Math.sin(t*2.2+f*1.3)*6;
 const pat=dark?null:F.p==='heart'?<path d="M10 -6 C10 -22 -12 -22 -12 -6 C-12 6 10 16 10 22 C10 16 32 6 32 -6 C32 -22 10 -22 10 -6Z" transform="translate(-6 0) scale(.9)" fill="#fff" stroke={INK} strokeWidth={3}/>
  :F.p==='star'?<path d="M0 -24 L7 -8 L24 -7 L11 4 L15 21 L0 12 L-15 21 L-11 4 L-24 -7 L-7 -8Z" fill="#fff6a8" stroke={INK} strokeWidth={3}/>
  :F.p==='dots'?<g fill="#fff" opacity={.85}>{[[-30,-18],[0,-26],[20,10],[-14,16],[-44,4]].map(([a,b],i)=><circle key={i} cx={a} cy={b} r={7}/>)}</g>
  :F.p==='scales'?<g stroke={INK} strokeWidth={3} fill="none" opacity={.5}>{[-40,-14,12].map((a,i)=><path key={i} d={`M${a} -20 q12 10 0 20 M${a} 4 q12 10 0 20`}/>)}</g>
  :F.p==='zig'?<path d="M-50 0 L-34 -16 L-18 0 L-2 -16 L14 0 L30 -16" stroke="#fff" strokeWidth={7} fill="none" strokeLinejoin="round"/>
  :F.p==='chev'?<path d="M-40 -26 L-14 0 L-40 26 M-10 -30 L16 0 L-10 30" stroke="#bfe3ff" strokeWidth={8} fill="none"/>
  :F.p==='stripes'?<g fill="#ff8c1a">{[-40,-12,16].map((a,i)=><rect key={i} x={a} y={-52} width={12} height={104} rx={6}/>)}</g>
  :F.p==='clown'?<g fill="#fff" stroke={INK} strokeWidth={3}>{[-38,0].map((a,i)=><rect key={i} x={a} y={-56} width={18} height={112} rx={9}/>)}</g>:null;
 return <g transform={`translate(${x} ${y+bob}) scale(${s})`}>
  {glow&&<circle r={120} fill={Y} opacity={.35+.15*Math.sin(t*8)}/>}
  <ellipse cx={4} cy={74} rx={70} ry={10} fill="#000" opacity={.12}/>
  <path d={`M-82 0 L-130 ${-40+wag} L-122 0 L-130 ${40+wag}Z`} fill={body} stroke={INK} strokeWidth={6} strokeLinejoin="round"/>
  <path d="M-20 -52 Q10 -84 40 -50Z" fill={body} stroke={INK} strokeWidth={5} strokeLinejoin="round"/>
  <defs><clipPath id={'fc'+f}><ellipse rx={92} ry={58}/></clipPath></defs>
  <ellipse rx={92} ry={58} fill={body} stroke={INK} strokeWidth={6}/>
  <g clipPath={`url(#fc${f})`}>{pat}</g>
  <ellipse rx={92} ry={58} fill="none" stroke={INK} strokeWidth={6}/>
  <circle cx={54} cy={-12} r={17} fill="#fff" stroke={INK} strokeWidth={4}/><circle cx={58} cy={-12} r={8} fill={INK}/><circle cx={61} cy={-15} r={3} fill="#fff"/>
  <path d="M76 18 q8 6 0 12" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round"/>
  <path d="M-6 10 q14 24 30 6" fill={dark?'#3b3360':'#000'} opacity={dark?1:.12} stroke={INK} strokeWidth={4}/>
 </g>;};
const Squid=({x,y,p}:{x:number;y:number;p:number})=><g transform={`translate(${x} ${y}) scale(${p})`}>
 {[-48,-24,0,24,48].map((a,i)=><path key={i} d={`M${a} 30 q${i%2?14:-14} 50 0 90`} stroke="#d9487f" strokeWidth={18} fill="none" strokeLinecap="round"/>)}
 <path d="M-70 40 Q-80 -110 0 -120 Q80 -110 70 40Z" fill="#ff7eb6" stroke={INK} strokeWidth={7}/>
 <circle cx={-26} cy={-10} r={24} fill="#fff" stroke={INK} strokeWidth={5}/><circle cx={26} cy={-10} r={24} fill="#fff" stroke={INK} strokeWidth={5}/><circle cx={-22} cy={-6} r={10} fill={INK}/><circle cx={30} cy={-6} r={10} fill={INK}/>
 <ellipse cx={0} cy={26} rx={12} ry={16} fill={INK}/></g>;
const Fisch:React.FC<{lang:'de'}>=({lang})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;const dur=(X.W as any).duration;
 const d0=s(5)+.6;const RD:Rd[]=[{t:s(2)+.15,d:.75,sw:COLR[0]},{t:s(2)+1.0,d:.75,sw:COLR[1]},...DARKR.map((sw,i)=>({t:d0+i*.8,d:.72,sw}))];
 // Replay (schnell)
 const rp0=s(13),rk=.22;const RP:Rd[]=RD.map((r,i)=>({t:rp0+i*rk,d:rk*.9,sw:r.sw}));
 const replay=t>=s(13)&&t<s(15);
 const stt=replay?state(t,RP):t>=s(13)?state(1e9,RD):state(t,RD);
 const inkA=s(3)+.45,dark=t>=inkA+.6;const inkP=t<inkA?0:t<inkA+.6?eio((t-inkA)/.6):1-eio((t-inkA-1.0)/.9);
 const sqP=t>=s(3)&&t<s(4)+.6?PB(t,s(3),.35)*(1-cl((t-s(4)-.2)/.4)):0;
 const numsOn=t>=s(6)&&t<s(11);
 const solved=t>=s(12);
 const bubbles=[...Array(14)].map((_,i)=>{const x=(i*173)%1000+40,sp=60+(i*37)%60;const y=1900-((t*sp+i*211)%1500);return <circle key={'bb'+i} cx={x+Math.sin(t*2+i)*10} cy={y} r={6+(i%4)*3} fill="none" stroke="#e8fbff" strokeWidth={3} opacity={cl((y-420)/300)*.8}/>;});
 return <AbsoluteFill style={{background:'#2a9fd6'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fdcf0"/><stop offset=".5" stopColor="#2aa7d8"/><stop offset="1" stopColor="#1a6fa8"/></linearGradient>
    <radialGradient id="ink" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#2b1d4a"/><stop offset=".75" stopColor="#3b2a66" stopOpacity=".95"/><stop offset="1" stopColor="#3b2a66" stopOpacity="0"/></radialGradient>
   </defs>
   <g transform={cam(t,dur,s(12),540,1040)}>
    <rect width={1080} height={1920} fill="url(#sea)"/>
    {[160,420,700,930].map((x,i)=><path key={'ray'+i} d={`M${x-40} 0 L${x+40} 0 L${x+160} 1300 L${x+20} 1300Z`} fill="#fff" opacity={.07+.03*Math.sin(t*.8+i)}/>)}
    <path d="M0 60 q60 -18 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#e8fbff" strokeWidth={6} fill="none" opacity={.6}/>
    <path d="M-20 1560 Q260 1500 540 1540 Q820 1500 1100 1550 L1100 1960 L-20 1960Z" fill="#f2d49b" stroke={INK} strokeWidth={7}/>
    {[[120,1600],[300,1640],[700,1620],[920,1660],[480,1700]].map(([x,y],i)=><ellipse key={'pb'+i} cx={x} cy={y} rx={20+i*3} ry={12} fill="#cfae74" stroke={INK} strokeWidth={4}/>)}
    {[[70,1580],[130,1590],[960,1580],[1020,1590]].map(([x,y],i)=><path key={'sw'+i} d={`M${x} ${y} Q${x+30*Math.sin(t*1.5+i)} ${y-180} ${x+10*Math.sin(t*1.5+i+1)} ${y-360}`} stroke="#2f9e44" strokeWidth={22} fill="none" strokeLinecap="round"/>)}
    {bubbles}
    {/* Fische */}
    {[...Array(12)].map((_,fi)=>{const [x,y]=stt.pos[fi];const isT=fi===0;const dk=dark&&!(isT&&(solved||replay));const glow=isT&&(t<s(3)||solved&&!replay&&t<s(13)||(replay));
      return <g key={'f'+fi} opacity={(replay||solved)&&!isT&&t<s(14)?.55:1}><Fish x={x} y={y} f={fi} dark={dk} t={t} glow={glow&&(t<s(3)||t>=s(12))}/></g>;})}
    {/* Spur im Replay */}
    {replay&&stt.trail.length>1&&<polyline points={stt.trail.map(p=>p.join(',')).join(' ')} fill="none" stroke={Y} strokeWidth={10} strokeDasharray="6 16" strokeLinecap="round"/>}
    {/* Ziel-Fisch obenauf neu zeichnen, damit er sichtbar bleibt */}
    {(t<s(3)||t>=s(12))&&(()=>{const [x,y]=stt.pos[0];return <Fish x={x} y={y} f={0} dark={false} t={t}/>;})()}
    {/* Nummern */}
    {numsOn&&[...Array(12)].map((_,k)=>{const [x,y]=slotXY(k);const p=PB(t,s(6)+k*.06,.3);return <g key={'n'+k} transform={`translate(${x-12} ${y+4}) scale(${p})`}><circle r={40} fill="#fff" stroke={INK} strokeWidth={6}/><text y={17} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={INK}>{k+1}</text></g>;})}
    {solved&&!replay&&t<s(13)&&(()=>{const [x,y]=slotXY(7);return <g transform={`translate(${x} ${y-110}) scale(${PB(t,s(12),.3)})`}><circle r={44} fill="#2f9e44" stroke={INK} strokeWidth={7}/><text y={19} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill="#fff">8</text></g>;})()}
    {/* Pfeil auf Ziel */}
    {t<s(3)&&(()=>{const [x,y]=slotXY(0);const b=Math.sin(t*6)*10;return <g opacity={PB(t,.1,.3)}><g transform={`translate(${x} ${y-150+b})`}><path d="M-22 -60 L22 -60 L22 -14 L46 -14 L0 34 L-46 -14 L-22 -14Z" fill={Y} stroke={INK} strokeWidth={6} strokeLinejoin="round"/></g>{tag(x+170,y-150+b,X.mine,R,'#fff',34)}</g>;})()}
    {/* Tintenfisch + Tinte */}
    {inkP>0&&<g opacity={inkP}>{[[540,1030,620],[300,860,380],[800,900,380],[350,1260,360],[760,1250,380],[540,700,340]].map(([x,y,r],i)=><circle key={'ik'+i} cx={x+Math.sin(t*3+i)*12} cy={y} r={r*(.6+.4*inkP)} fill="url(#ink)"/>)}
      {[[400,900],[700,1100],[500,1300]].map(([x,y],i)=><path key={'swl'+i} d={`M${x} ${y} q40 -40 80 0 q-40 40 -80 0`} stroke="#7a5ab8" strokeWidth={8} fill="none" opacity={.8}/>)}</g>}
    {sqP>0&&<Squid x={210} y={480} p={sqP}/>}
   </g>
   {vign}
   {t<s(5)&&!(t>=s(3)&&t<s(4))&&cards(t,S,X.cards,[0])}
   {t>=s(3)&&t<s(4)&&cards(t,S,X.cards,[3])}
   {t>=s(5)&&t<s(6)&&t>d0-.3&&<g>{tag(540,300,X.blink,Y,N,56)}</g>}
   {t>=s(6)&&t<s(8)&&cards(t,S,X.cards,[6])}
   {countdown(t,S,[8,9,10])}
   {stamp(t,s(11),Math.max(.9,s(12)-s(11)),X.sol)}
   {t>=s(12)&&t<s(13)&&(()=>{const p=PB(t,s(12),.35);const w=X.ans.length*100*.6+140;return <g transform={`translate(540 300) rotate(-5) scale(${p})`}><rect x={-w/2} y={-100} width={w} height={200} rx={28} fill="#2f9e44" stroke={N} strokeWidth={12}/><text y={38} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={100} fill="#fff">{X.ans}</text></g>;})()}
   {flash(t,s(12))}
   {t>=s(13)&&t<s(15)&&cards(t,S,X.cards,[])}
   {t>=s(15)&&(()=>{const p=PB(t,s(15),.35);return <g transform={`translate(540 330) scale(${p})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/>{tag(0,150,X.heart,C,N,52)}</g>;})()}
  </svg>
 </AbsoluteFill>;
};
export const FI:React.FC<{lang:'de'}>=({lang})=><Fisch lang={lang}/>;
