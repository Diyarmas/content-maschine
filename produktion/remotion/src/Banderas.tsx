import React from 'react';
import {useCurrentFrame, AbsoluteFill, delayRender, continueRender} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,cam,flash,vign} from './kit';
import D3 from './w_fl_es.json';
import FL from './flags_es.json';
// FLAGGEN ES (22.12., Diyar-Idee): „Elige la bandera de tu país“ – 12 Flaggen (gemeinfreie SVGs svg-country-flags/Wikimedia, Original-Proportionen) in Muscheln, Pulpo mischt. Basis Perla.
// „¿Dónde está tu perla?“ (Fisch-Reihe T3, ES 16.12.): 12 Muscheln, Pulpo schließt sie und tauscht sie mit Tentakeln. Mechanik/Runden wie Fisch v2.
// alt: „Wo ist dein Fisch?“ – Ziel: roter Fisch mit Herz (Fisch 0, Start Platz 0). Tausche siehe ROUNDS; Ende Platz 7 = Nummer 8.
// Sätze: 0 Merk dir · 1 Der rote · 2 nicht aus den Augen (2 bunte Tausche) · 3 Tintenfisch · 4 gleich · 5 Und los (danach 12 Runden) · 6 Wo? · 7 Kommentare · 8-10 Countdown · 11 Lösung: · 12 Nummer acht · 13 Weg · 14-15 CTA
const INK='#1d2540';
const L:any={
 es:{W:D3,sol:'SOLUCIÓN',blink:'¡NO PARPADEES!',heart:'¡TOCA DOS VECES!',lock:'¡MEMORÍZALA!',cards:{2:['¡NO LA PIERDAS','DE VISTA!'],3:['¡CUIDADO!'],4:['TODAS LAS CONCHAS','SE CIERRAN'],6:['¿DÓNDE ESTÁ','TU BANDERA?'],7:['¡ESCRIBE','SU NÚMERO!'],12:['ASÍ LAS MOVIÓ','EL PULPO'],13:['¿LA TENÍAS?']}},
};
const SX=[250,540,830],SY=[690,920,1150,1380];
const slotXY=(k:number):[number,number]=>[SX[k%3],SY[Math.floor(k/3)]];
const FISH=[
 {c:'#e63946',p:'heart'},{c:'#ff7eb6',p:'star'},{c:'#8e6bbf',p:'dots'},
 {c:'#eef1f4',p:'none'},{c:'#9ad66b',p:'scales'},{c:'#2d8a4e',p:'dots'},
 {c:'#2ec4b6',p:'zig'},{c:'#a0673a',p:'none'},{c:'#3a6fd8',p:'chev'},
 {c:'#ffd23f',p:'stripes'},{c:'#ff8c1a',p:'clown'},{c:'#8fd3f4',p:'dots'}];
const FISH2=[
 {c:'#3a6fd8',p:'star'},{c:'#ffd23f',p:'heart'},{c:'#e63946',p:'dots'},
 {c:'#9ad66b',p:'zig'},{c:'#ff8c1a',p:'none'},{c:'#8e6bbf',p:'stripes'},
 {c:'#eef1f4',p:'chev'},{c:'#ff7eb6',p:'scales'},{c:'#2d8a4e',p:'none'},
 {c:'#8fd3f4',p:'heart'},{c:'#a0673a',p:'dots'},{c:'#2ec4b6',p:'clown'}];
const FLG=[['mx','MÉXICO'],['es','ESPAÑA'],['co','COLOMBIA'],['ar','ARGENTINA'],['ve','VENEZUELA'],['pe','PERÚ'],['cl','CHILE'],['ec','ECUADOR'],['cu','CUBA'],['bo','BOLIVIA'],['gt','GUATEMALA'],['do','REP. DOMINICANA']];
type Rd={t:number;d:number;sw:[number,number][]};
const COLR:[number,number][][]=[[[0,4]],[[1,2]]];
const mkDark=(seed:number):[number,number][][]=>{let z=seed;const rnd=()=>{z=(z*1103515245+12345)%2147483648;return z/2147483648;};const R:[number,number][][]=[];
 for(let i=0;i<16;i++){const used=new Set<number>();const pr:[number,number][]=[];let g=0;while(pr.length<2&&g<200){g++;const a=Math.floor(rnd()*12);const r=Math.floor(a/3),c=a%3;const dr=Math.floor(rnd()*3)-1,dc=Math.floor(rnd()*3)-1;const r2=r+dr,c2=c+dc;
  if((dr===0&&dc===0)||r2<0||r2>3||c2<0||c2>2)continue;const b=r2*3+c2;if(used.has(a)||used.has(b))continue;used.add(a);used.add(b);pr.push([a,b]);}R.push(pr);}return R;};
const DARKR=mkDark(41);const DARK2=mkDark(29);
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
let PAL=FISH;
const Fish:React.FC<{x:number;y:number;f:number;dark:boolean;t:number;glow?:boolean;s?:number;cl?:number;name?:number}>=({x,y,f,t,s=1,cl:cp=0,name=0})=>{const [code]=FLG[f];const fl=(FL as any)[code];const bob=Math.sin(t*2.2+f*1.3)*4;const open=1-cp;
 const MW=204,MH=128;const sc=Math.min(MW/fl.w,MH/fl.h);const fw=fl.w*sc,fh=fl.h*sc;
 const lid="M-95 8 Q-92 -70 0 -82 Q92 -70 95 8 Q0 22 -95 8Z";
 const fy=-62-fh/2+ (1-eio(open))*(fh*0.5+40);
 return <g transform={`translate(${x} ${y+bob}) scale(${s})`}>
  <ellipse cx={0} cy={62} rx={90} ry={12} fill="#000" opacity={.15}/>
  <g transform={`translate(0 ${-40*open}) rotate(${-10*open})`}><path d={lid} fill="#e8cfa2" stroke={INK} strokeWidth={6} strokeLinejoin="round"/>
   {[-60,-30,0,30,60].map((a,i)=><path key={i} d={`M0 12 L${a} -74`} stroke={INK} strokeWidth={3} opacity={.25}/>)}</g>
  {open>.02&&<g opacity={cl(open*3)} transform={`translate(0 ${fy}) scale(${.4+.6*eio(open)})`}>
   <rect x={-fw/2-7} y={-7} width={fw+14} height={fh+14} rx={8} fill="#fff" stroke={INK} strokeWidth={5}/>
   <image href={fl.d} x={-fw/2} y={0} width={fw} height={fh} preserveAspectRatio="none"/>
   <rect x={-fw/2} y={0} width={fw} height={fh} fill="none" stroke={INK} strokeWidth={2} opacity={.5}/></g>}
  <path d="M-95 8 Q-90 58 0 62 Q90 58 95 8 Q0 22 -95 8Z" fill="#f3e3c3" stroke={INK} strokeWidth={6} strokeLinejoin="round"/>
  {cp>.98&&<g><path d={lid} fill="#e8cfa2" stroke={INK} strokeWidth={6} strokeLinejoin="round"/>{[-60,-30,0,30,60].map((a,i)=><path key={i} d={`M0 12 L${a} -74`} stroke={INK} strokeWidth={3} opacity={.25}/>)}</g>}
  {name>0&&<g opacity={name}><rect x={-88} y={20} width={176} height={34} rx={12} fill={INK}/><text y={45} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={FLG[f][1].length>10?17:23} fill="#fff">{FLG[f][1]}</text></g>}
 </g>;};
const Octo=({x,y,p,t}:{x:number;y:number;p:number;t:number})=><g transform={`translate(${x} ${y+Math.sin(t*2)*10}) scale(${p})`}>
 <path d="M-95 30 Q-105 -150 0 -160 Q105 -150 95 30Z" fill="#c0398a" stroke={INK} strokeWidth={8}/>
 {[[-40,-90],[30,-110],[55,-60],[-60,-40]].map(([a,b],i)=><circle key={i} cx={a} cy={b} r={10} fill="#e07ab6"/>)}
 <circle cx={-34} cy={-20} r={28} fill="#fff" stroke={INK} strokeWidth={5}/><circle cx={34} cy={-20} r={28} fill="#fff" stroke={INK} strokeWidth={5}/>
 <circle cx={-28} cy={-14} r={12} fill={INK}/><circle cx={40} cy={-14} r={12} fill={INK}/><path d="M-62 -58 L-12 -44 M62 -58 L12 -44" stroke={INK} strokeWidth={9} strokeLinecap="round"/>
 <path d="M-20 18 Q0 34 20 18" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round"/></g>;
const tent=(x0:number,y0:number,x1:number,y1:number,t:number,k:number)=>{const mx=(x0+x1)/2+Math.sin(t*6+k)*60,my=(y0+y1)/2-40;
 const d=`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`;return <g key={'tn'+k}><path d={d} stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round"/><path d={d} stroke="#c0398a" strokeWidth={24} fill="none" strokeLinecap="round"/>
 {[.3,.5,.7,.88].map((u,i)=>{const px=(1-u)*(1-u)*x0+2*(1-u)*u*mx+u*u*x1,py=(1-u)*(1-u)*y0+2*(1-u)*u*my+u*u*y1;return <circle key={i} cx={px} cy={py} r={6} fill="#ffd1ea"/>;})}</g>;};
let H:number|null=null;let LOADED=false;
const Perla:React.FC<{lang:'es';v?:number}>=({lang,v=1})=>{
 if(!LOADED&&H===null){H=delayRender('flags');Promise.all(Object.values(FL as any).map((o:any)=>{const im=new Image();im.src=o.d;return im.decode().catch(()=>{});})).then(()=>{LOADED=true;continueRender(H!);});}
 PAL=v===2?FISH2:FISH;const DK=v===2?DARK2:DARKR;
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;const dur=(X.W as any).duration;
 const d0=s(5)+.6;const RD:Rd[]=[{t:s(2)+.15,d:.75,sw:COLR[0]},{t:s(2)+1.0,d:.75,sw:COLR[1]},...DK.map((sw,i)=>({t:d0+i*.55,d:.5,sw}))];
 // Replay (schnell)
 const rp0=s(12),rk=.12;const RP:Rd[]=RD.map((r,i)=>({t:rp0+i*rk,d:rk*.9,sw:r.sw}));
 const replay=t>=s(12)&&t<s(12)+RD.length*rk+.2;const after=t>=s(12);
 const stt=after?state(t,RP):state(t,RD);
 const clA=s(4)+.2,clP=t<clA?0:cl((t-clA)/.8);const dark=t>=clA+.8;const inkP=0;
 const sqP=t>=s(3)&&t<s(6)?PB(t,s(3),.35)*(1-cl((t-s(6)+.4)/.4)):0;const octY=480;
 const numsOn=t>=s(6)&&t<s(11);
 const solved=after;
 const bubbles=[...Array(14)].map((_,i)=>{const x=(i*173)%1000+40,sp=60+(i*37)%60;const y=1900-((t*sp+i*211)%1500);return <circle key={'bb'+i} cx={x+Math.sin(t*2+i)*10} cy={y} r={6+(i%4)*3} fill="none" stroke="#e8fbff" strokeWidth={3} opacity={cl((y-420)/300)*.8}/>;});
 return <AbsoluteFill style={{background:'#2a9fd6'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">{v===2?<><stop offset="0" stopColor="#9ff0dc"/><stop offset=".5" stopColor="#1fb5a8"/><stop offset="1" stopColor="#0f6f7a"/></>:<><stop offset="0" stopColor="#7fdcf0"/><stop offset=".5" stopColor="#2aa7d8"/><stop offset="1" stopColor="#1a6fa8"/></>}</linearGradient>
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
    {[...Array(12)].map((_,fi)=>{const [x,y]=stt.pos[fi];return <g key={'f'+fi}><Fish x={x} y={y} f={fi} dark={dark&&!solved} t={t} cl={solved?0:clP} name={solved&&!replay?cl((t-(s(12)+RD.length*rk+.2))/.4):0}/></g>;})}
    {sqP>0&&!solved&&(()=>{const mv:any[]=[];RD.forEach((r,ri)=>{if(t>r.t-.15&&t<r.t+r.d+.05&&ri>=2)r.sw.forEach(([a,b],j)=>{const fa=stt.occ[a],fb=stt.occ[b];[fa,fb].forEach((ff,q)=>{const [px,py]=stt.pos[ff];mv.push(tent(540+(q?40:-40)+j*20,octY+20,px,py-40,t,ri*4+j*2+q));});});});return mv;})()}
    {/* Nummern */}
    {numsOn&&[...Array(12)].map((_,k)=>{const [x,y]=slotXY(k);const p=PB(t,s(6)+k*.06,.3);return <g key={'n'+k} transform={`translate(${x-12} ${y+4}) scale(${p})`}><circle r={40} fill="#fff" stroke={INK} strokeWidth={6}/><text y={17} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={INK}>{k+1}</text></g>;})}
    {solved&&!replay&&[...Array(12)].map((_,k)=>{const [x,y]=slotXY(k);const p=PB(t,s(12)+RD.length*rk+.2+k*.04,.3);return <g key={'m'+k} transform={`translate(${x-118} ${y-128}) scale(${p})`}><circle r={30} fill="#fff" stroke={INK} strokeWidth={5}/><text y={13} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill={INK}>{k+1}</text></g>;})}
    {/* Tintenfisch + Tinte */}
    {inkP>0&&<g opacity={inkP}>{[[540,1030,620],[300,860,380],[800,900,380],[350,1260,360],[760,1250,380],[540,700,340]].map(([x,y,r],i)=><circle key={'ik'+i} cx={x+Math.sin(t*3+i)*12} cy={y} r={r*(.6+.4*inkP)} fill="url(#ink)"/>)}
      {[[400,900],[700,1100],[500,1300]].map(([x,y],i)=><path key={'swl'+i} d={`M${x} ${y} q40 -40 80 0 q-40 40 -80 0`} stroke="#7a5ab8" strokeWidth={8} fill="none" opacity={.8}/>)}</g>}
    {sqP>0&&<Octo x={540} y={octY} p={sqP*.85} t={t}/>}
   </g>
   {vign}
   {t<s(2)&&(()=>{const p=PB(t,0,.35);return <g transform={`translate(540 300) rotate(-3) scale(${p})`}><rect x={-450} y={-120} width={900} height={230} rx={34} fill={Y} stroke={N} strokeWidth={10}/><text y={-22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={84} fill={N}>¡ELIGE LA BANDERA</text><text y={72} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={84} fill={N}>DE TU PAÍS!</text></g>;})()}
   {t>=s(2)&&t<s(5)&&!(t>=s(3)&&t<s(4))&&cards(t,S,X.cards,[])}
   {t<s(2)&&(()=>{const u=cl(t/s(2));return <g transform="translate(540 545)"><rect x={-300} y={-26} width={600} height={52} rx={26} fill="#1d3557" stroke={INK} strokeWidth={6}/><rect x={-294} y={-20} width={588*(1-u)} height={40} rx={20} fill={Y}/>{tag(0,-70,X.lock,'#fff',INK,36)}</g>;})()}
   {t>=s(3)&&t<s(4)&&cards(t,S,X.cards,[3])}
   {t>=s(5)&&t<s(6)&&t>d0-.3&&<g>{tag(540,240,X.blink,Y,N,56)}</g>}
   {t>=s(6)&&t<s(8)&&cards(t,S,X.cards,[6])}
   {countdown(t,S,[8,9,10])}
   {stamp(t,s(11),Math.max(.9,s(12)-s(11)),X.sol)}
   
   {flash(t,s(12))}
   {t>=s(12)&&t<s(14)&&cards(t,S,X.cards,[])}
   {t>=s(13)&&(()=>{const p=PB(t,s(13),.35);return <g transform={`translate(540 1745) rotate(-2) scale(${p})`}>{tag(0,0,'¡COMENTA TU PAÍS!',Y,N,64)}</g>;})()}
   {t>=s(14)&&(()=>{const p=PB(t,s(14),.35);return <g transform={`translate(540 330) scale(${p})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/>{tag(0,150,X.heart,C,N,52)}</g>;})()}
  </svg>
 </AbsoluteFill>;
};
export const BanderasES:React.FC=()=><Perla lang="es"/>;
