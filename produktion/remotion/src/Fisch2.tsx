import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,cam,flash,vign} from './kit';
import D1 from './w_fi2_de.json';import D2 from './w_fi2_en.json';import D3 from './w_fi2_es.json';import D4 from './w_fi2_pt.json';import D5 from './w_fi2_fr.json';
// „Wo ist dein Fisch?“ – Ziel: roter Fisch mit Herz (Fisch 0, Start Platz 0). Tausche siehe ROUNDS; Ende Platz 7 = Nummer 8.
// Sätze: 0 Merk dir · 1 Der rote · 2 nicht aus den Augen (2 bunte Tausche) · 3 Tintenfisch · 4 gleich · 5 Und los (danach 12 Runden) · 6 Wo? · 7 Kommentare · 8-10 Countdown · 11 Lösung: · 12 Nummer acht · 13 Weg · 14-15 CTA
const INK='#1d2540';
const L:any={
 de:{W:D1,sol:'LÖSUNG',blink:'NICHT BLINZELN!',heart:'TIPPE DOPPELT!',lock:'MERKEN!',cards:{0:['SUCH DIR','EINEN FISCH AUS!'],1:['MERK IHN','DIR GUT!'],2:['NICHT AUS DEN','AUGEN LASSEN!'],3:['ACHTUNG!'],4:['JETZT SEHEN ALLE','GLEICH AUS'],6:['WO IST','DEIN FISCH?'],7:['NUMMER IN DIE','KOMMENTARE!'],12:['SO SIND ALLE','GESCHWOMMEN'],13:['FISCH GEFUNDEN?']}},
 en:{W:D2,sol:'ANSWER',blink:"DON'T BLINK!",heart:'DOUBLE TAP!',lock:'LOCK IN!',cards:{0:['PICK','A FISH!'],1:['REMEMBER','IT WELL!'],2:["DON'T LOSE","SIGHT OF IT!"],3:['WATCH OUT!'],4:['NOW THEY ALL','LOOK THE SAME'],6:['WHERE IS','YOUR FISH?'],7:['COMMENT','ITS NUMBER!'],12:['THIS IS HOW','THEY SWAM'],13:['FOUND YOUR FISH?']}},
 es:{W:D3,sol:'SOLUCIÓN',blink:'¡NO PARPADEES!',heart:'¡TOCA DOS VECES!',lock:'¡MEMORÍZALO!',cards:{0:['¡ELIGE','UN PEZ!'],1:['¡MEMORÍZALO','BIEN!'],2:['¡NO LO PIERDAS','DE VISTA!'],3:['¡CUIDADO!'],4:['AHORA TODOS','SON IGUALES'],6:['¿DÓNDE ESTÁ','TU PEZ?'],7:['¡ESCRIBE','SU NÚMERO!'],12:['ASÍ NADARON','TODOS'],13:['¿LO ENCONTRASTE?']}},
 pt:{W:D4,sol:'SOLUÇÃO',blink:'NÃO PISQUES!',heart:'TOCA DUAS VEZES!',lock:'MEMORIZA!',cards:{0:['ESCOLHE','UM PEIXE!'],1:['MEMORIZA','BEM!'],2:['NÃO O PERCAS','DE VISTA!'],3:['CUIDADO!'],4:['AGORA SÃO','TODOS IGUAIS'],6:['ONDE ESTÁ','O TEU PEIXE?'],7:['ESCREVE','O NÚMERO!'],12:['ASSIM NADARAM','TODOS'],13:['ENCONTRASTE?']}},
 fr:{W:D5,sol:'SOLUTION',blink:'NE CLIGNE PAS !',heart:'TAPE DEUX FOIS !',lock:'RETIENS-LE !',cards:{0:['CHOISIS','UN POISSON !'],1:['RETIENS-LE','BIEN !'],2:['NE LE QUITTE','PAS DES YEUX !'],3:['ATTENTION !'],4:['ILS SE RESSEMBLENT','TOUS'],6:['OÙ EST','TON POISSON ?'],7:['ÉCRIS SON','NUMÉRO !'],12:['VOILÀ COMMENT','ILS ONT NAGÉ'],13:['TU L\'AS TROUVÉ ?']}},
};
const SX=[250,540,830],SY=[690,920,1150,1380];
const slotXY=(k:number):[number,number]=>[SX[k%3],SY[Math.floor(k/3)]];
const FISH=[
 {c:'#ffd23f',p:'chev'},{c:'#2ec4b6',p:'star'},{c:'#ff7eb6',p:'dots'},
 {c:'#3a6fd8',p:'stripes'},{c:'#eef1f4',p:'heart'},{c:'#e63946',p:'zig'},
 {c:'#9ad66b',p:'none'},{c:'#8e6bbf',p:'scales'},{c:'#ff8c1a',p:'dots'},
 {c:'#a0673a',p:'star'},{c:'#2d8a4e',p:'stripes'},{c:'#8fd3f4',p:'clown'}];
type Rd={t:number;d:number;sw:[number,number][]};
const COLR:[number,number][][]=[[[0,4]],[[1,2]]];
const DARKR:[number,number][][]=(()=>{let z=41;const rnd=()=>{z=(z*1103515245+12345)%2147483648;return z/2147483648;};const R:[number,number][][]=[];
 for(let i=0;i<16;i++){const used=new Set<number>();const pr:[number,number][]=[];let g=0;while(pr.length<2&&g<200){g++;const a=Math.floor(rnd()*12);const r=Math.floor(a/3),c=a%3;const dr=Math.floor(rnd()*3)-1,dc=Math.floor(rnd()*3)-1;const r2=r+dr,c2=c+dc;
  if((dr===0&&dc===0)||r2<0||r2>3||c2<0||c2>2)continue;const b=r2*3+c2;if(used.has(a)||used.has(b))continue;used.add(a);used.add(b);pr.push([a,b]);}R.push(pr);}return R;})();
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
const Fisch2:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;const dur=(X.W as any).duration;
 const d0=s(5)+.6;const RD:Rd[]=[{t:s(2)+.15,d:.75,sw:COLR[0]},{t:s(2)+1.0,d:.75,sw:COLR[1]},...DARKR.map((sw,i)=>({t:d0+i*.55,d:.5,sw}))];
 // Replay (schnell)
 const rp0=s(12),rk=.16;const RP:Rd[]=RD.map((r,i)=>({t:rp0+i*rk,d:rk*.9,sw:r.sw}));
 const replay=t>=s(12)&&t<s(12)+RD.length*rk+.2;const after=t>=s(12);
 const stt=after?state(t,RP):state(t,RD);
 const inkA=s(3)+.45,dark=t>=inkA+.6;const inkP=t<inkA?0:t<inkA+.6?eio((t-inkA)/.6):1-eio((t-inkA-1.0)/.9);
 const sqP=t>=s(3)&&t<s(4)+.6?PB(t,s(3),.35)*(1-cl((t-s(4)-.2)/.4)):0;
 const numsOn=t>=s(6)&&t<s(11);
 const solved=after;
 const bubbles=[...Array(14)].map((_,i)=>{const x=(i*173)%1000+40,sp=60+(i*37)%60;const y=1900-((t*sp+i*211)%1500);return <circle key={'bb'+i} cx={x+Math.sin(t*2+i)*10} cy={y} r={6+(i%4)*3} fill="none" stroke="#e8fbff" strokeWidth={3} opacity={cl((y-420)/300)*.8}/>;});
 return <AbsoluteFill style={{background:'#14506e'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5ec8c8"/><stop offset=".5" stopColor="#1f8aa8"/><stop offset="1" stopColor="#14506e"/></linearGradient>
    <radialGradient id="ink" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#2b1d4a"/><stop offset=".75" stopColor="#3b2a66" stopOpacity=".95"/><stop offset="1" stopColor="#3b2a66" stopOpacity="0"/></radialGradient>
   </defs>
   <g transform={cam(t,dur,s(12),540,1040)}>
    <rect width={1080} height={1920} fill="url(#sea)"/>
    {[160,420,700,930].map((x,i)=><path key={'ray'+i} d={`M${x-40} 0 L${x+40} 0 L${x+160} 1300 L${x+20} 1300Z`} fill="#fff" opacity={.07+.03*Math.sin(t*.8+i)}/>)}
    <path d="M0 60 q60 -18 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#e8fbff" strokeWidth={6} fill="none" opacity={.6}/>
    <path d="M-20 1560 Q260 1500 540 1540 Q820 1500 1100 1550 L1100 1960 L-20 1960Z" fill="#f6e2b8" stroke={INK} strokeWidth={7}/>{[[180,1540,"#ff6b9a"],[420,1560,"#ffb347"],[650,1545,"#c77dff"],[880,1540,"#ff6b9a"]].map(([x,y,c]:any,i)=><g key={"co"+i}><path d={`M${x} ${y+20} L${x} ${y-60} M${x} ${y-20} L${x-36} ${y-80} M${x} ${y-30} L${x+34} ${y-90} M${x-20} ${y-50} L${x-46} ${y-40}`} stroke={c} strokeWidth={16} strokeLinecap="round"/></g>)}{[[300,1620],[780,1640]].map(([x,y],i)=><g key={"sf"+i} transform={`translate(${x} ${y}) rotate(${i*20})`}><polygon points="0,-30 9,-9 30,-9 13,4 19,26 0,13 -19,26 -13,4 -30,-9 -9,-9" fill="#ff8c42" stroke={INK} strokeWidth={4} strokeLinejoin="round"/></g>)}
    {[[120,1600],[300,1640],[700,1620],[920,1660],[480,1700]].map(([x,y],i)=><ellipse key={'pb'+i} cx={x} cy={y} rx={20+i*3} ry={12} fill="#cfae74" stroke={INK} strokeWidth={4}/>)}
    {[[70,1580],[130,1590],[960,1580],[1020,1590]].map(([x,y],i)=><path key={'sw'+i} d={`M${x} ${y} Q${x+30*Math.sin(t*1.5+i)} ${y-180} ${x+10*Math.sin(t*1.5+i+1)} ${y-360}`} stroke="#2f9e44" strokeWidth={22} fill="none" strokeLinecap="round"/>)}
    {bubbles}
    {/* Fische */}
    {[...Array(12)].map((_,fi)=>{const [x,y]=stt.pos[fi];return <g key={'f'+fi}><Fish x={x} y={y} f={fi} dark={dark&&!solved} t={t}/></g>;})}
    {/* Nummern */}
    {numsOn&&[...Array(12)].map((_,k)=>{const [x,y]=slotXY(k);const p=PB(t,s(6)+k*.06,.3);return <g key={'n'+k} transform={`translate(${x-12} ${y+4}) scale(${p})`}><circle r={40} fill="#fff" stroke={INK} strokeWidth={6}/><text y={17} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={INK}>{k+1}</text></g>;})}
    {solved&&!replay&&[...Array(12)].map((_,k)=>{const [x,y]=slotXY(k);const p=PB(t,s(12)+RD.length*rk+.2+k*.04,.3);return <g key={'m'+k} transform={`translate(${x+70} ${y-60}) scale(${p})`}><circle r={30} fill="#fff" stroke={INK} strokeWidth={5}/><text y={13} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill={INK}>{k+1}</text></g>;})}
    {/* Tintenfisch + Tinte */}
    {inkP>0&&<g opacity={inkP}>{[[540,1030,620],[300,860,380],[800,900,380],[350,1260,360],[760,1250,380],[540,700,340]].map(([x,y,r],i)=><circle key={'ik'+i} cx={x+Math.sin(t*3+i)*12} cy={y} r={r*(.6+.4*inkP)} fill="url(#ink)"/>)}
      {[[400,900],[700,1100],[500,1300]].map(([x,y],i)=><path key={'swl'+i} d={`M${x} ${y} q40 -40 80 0 q-40 40 -80 0`} stroke="#7a5ab8" strokeWidth={8} fill="none" opacity={.8}/>)}</g>}
    {sqP>0&&<Squid x={210} y={480} p={sqP}/>}
   </g>
   {vign}
   {t<s(5)&&!(t>=s(3)&&t<s(4))&&cards(t,S,X.cards,[0])}
   {t<s(2)&&(()=>{const u=cl(t/s(2));return <g transform="translate(540 500)"><rect x={-300} y={-26} width={600} height={52} rx={26} fill="#1d3557" stroke={INK} strokeWidth={6}/><rect x={-294} y={-20} width={588*(1-u)} height={40} rx={20} fill={Y}/>{tag(0,-70,X.lock,'#fff',INK,36)}</g>;})()}
   {t>=s(3)&&t<s(4)&&cards(t,S,X.cards,[3])}
   {t>=s(5)&&t<s(6)&&t>d0-.3&&<g>{tag(540,300,X.blink,Y,N,56)}</g>}
   {t>=s(6)&&t<s(8)&&cards(t,S,X.cards,[6])}
   {countdown(t,S,[8,9,10])}
   {stamp(t,s(11),Math.max(.9,s(12)-s(11)),X.sol)}
   
   {flash(t,s(12))}
   {t>=s(12)&&t<s(14)&&cards(t,S,X.cards,[])}
   {t>=s(14)&&(()=>{const p=PB(t,s(14),.35);return <g transform={`translate(540 330) scale(${p})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/>{tag(0,150,X.heart,C,N,52)}</g>;})()}
  </svg>
 </AbsoluteFill>;
};
export const FI2:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=><Fisch2 lang={lang}/>;
