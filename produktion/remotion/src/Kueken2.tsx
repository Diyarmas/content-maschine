import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,cam,flash,vign} from './kit';
import D1 from './w_kk_de.json';import D2 from './w_kk_en.json';import D3 from './w_kk_es.json';import D4 from './w_kk_pt.json';import D5 from './w_kk_fr.json';
// „Wo ist dein Küken?“ (Variante der Fisch-Mechanik, neues Szenario: Bauernhof, Fuchs, Eier) – Ziel: roter Fisch mit Herz (Fisch 0, Start Platz 0). Tausche siehe ROUNDS; Ende Platz 7 = Nummer 8.
// Sätze: 0 Merk dir · 1 Der rote · 2 nicht aus den Augen (2 bunte Tausche) · 3 Tintenfisch · 4 gleich · 5 Und los (danach 12 Runden) · 6 Wo? · 7 Kommentare · 8-10 Countdown · 11 Lösung: · 12 Nummer acht · 13 Weg · 14-15 CTA
const INK='#1d2540';
const L:any={
 de:{W:D1,sol:'LÖSUNG',blink:'NICHT BLINZELN!',heart:'TIPPE DOPPELT!',lock:'MERKEN!',cards:{0:['SUCH DIR','EIN KÜKEN AUS!'],1:['MERK ES','DIR GUT!'],2:['NICHT AUS DEN','AUGEN LASSEN!'],3:['ACHTUNG, FUCHS!'],4:['ALLE IN','IHRE EIER!'],6:['WO IST','DEIN KÜKEN?'],7:['NUMMER IN DIE','KOMMENTARE!'],12:['SO SIND ALLE','GEROLLT'],13:['KÜKEN GEFUNDEN?']}},
 en:{W:D2,sol:'ANSWER',blink:"DON'T BLINK!",heart:'DOUBLE TAP!',lock:'LOCK IN!',cards:{0:['PICK','A CHICK!'],1:['REMEMBER','IT WELL!'],2:["DON'T LOSE","SIGHT OF IT!"],3:['WATCH OUT, FOX!'],4:['EVERYONE INTO','THEIR EGGS!'],6:['WHERE IS','YOUR CHICK?'],7:['COMMENT','ITS NUMBER!'],12:['THIS IS HOW','THEY ROLLED'],13:['FOUND YOUR CHICK?']}},
 es:{W:D3,sol:'SOLUCIÓN',blink:'¡NO PARPADEES!',heart:'¡TOCA DOS VECES!',lock:'¡MEMORÍZALO!',cards:{0:['¡ELIGE','UN POLLITO!'],1:['¡MEMORÍZALO','BIEN!'],2:['¡NO LO PIERDAS','DE VISTA!'],3:['¡CUIDADO, ZORRO!'],4:['¡TODOS A','SUS HUEVOS!'],6:['¿DÓNDE ESTÁ','TU POLLITO?'],7:['¡ESCRIBE','SU NÚMERO!'],12:['ASÍ RODARON','TODOS'],13:['¿LO ENCONTRASTE?']}},
 pt:{W:D4,sol:'SOLUÇÃO',blink:'NÃO PISQUES!',heart:'TOCA DUAS VEZES!',lock:'MEMORIZA!',cards:{0:['ESCOLHE','UM PINTINHO!'],1:['MEMORIZA','BEM!'],2:['NÃO O PERCAS','DE VISTA!'],3:['CUIDADO, RAPOSA!'],4:['TODOS PARA','OS OVOS!'],6:['ONDE ESTÁ','O TEU PINTINHO?'],7:['ESCREVE','O NÚMERO!'],12:['ASSIM ROLARAM','TODOS'],13:['ENCONTRASTE?']}},
 fr:{W:D5,sol:'SOLUTION',blink:'NE CLIGNE PAS !',heart:'TAPE DEUX FOIS !',lock:'RETIENS-LE !',cards:{0:['CHOISIS','UN POUSSIN !'],1:['RETIENS-LE','BIEN !'],2:['NE LE QUITTE','PAS DES YEUX !'],3:['ATTENTION, RENARD !'],4:['TOUS DANS','LEURS ŒUFS !'],6:['OÙ EST','TON POUSSIN ?'],7:['ÉCRIS SON','NUMÉRO !'],12:['VOILÀ COMMENT','ILS ONT ROULÉ'],13:["TU L'AS TROUVÉ ?"]}},
};
const SX=[250,540,830],SY=[690,920,1150,1380];
const slotXY=(k:number):[number,number]=>[SX[k%3],SY[Math.floor(k/3)]];
const FISH=[
 {c:'#ffd23f',p:'santa'},{c:'#ff9ec7',p:'earmuffs'},{c:'#a98be0',p:'scarf'},
 {c:'#ffffff',p:'beanie'},{c:'#9ad66b',p:'antlers'},{c:'#2d8a4e',p:'flake'},
 {c:'#2ec4b6',p:'glasses'},{c:'#b07a4a',p:'bow'},{c:'#4a7be0',p:'star'},
 {c:'#ffb347',p:'crown'},{c:'#e63946',p:'none'},{c:'#9fdcf7',p:'heart'}];
type Rd={t:number;d:number;sw:[number,number][]};
const COLR:[number,number][][]=[[[0,4]],[[1,2]]];
const DARKR:[number,number][][]=(()=>{let z=29;const rnd=()=>{z=(z*1103515245+12345)%2147483648;return z/2147483648;};const R:[number,number][][]=[];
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
const Fish:React.FC<{x:number;y:number;f:number;dark:boolean;t:number;glow?:boolean;s?:number}>=({x,y,f,dark,t,s=1})=>{const F=FISH[f];const bob=Math.abs(Math.sin(t*3+f*1.1))*-8;
 if(dark){const wob=Math.sin(t*6+f)*6;return <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={0} cy={70} rx={64} ry={12} fill="#000" opacity={.15}/>
  <g transform={`rotate(${wob})`}><ellipse cx={0} cy={0} rx={60} ry={76} fill="#f4ead2" stroke={INK} strokeWidth={6}/>
  <ellipse cx={-20} cy={-30} rx={12} ry={20} fill="#fff" opacity={.7}/></g></g>;}
 const acc=F.p==='santa'?<g transform="translate(0 -60)"><path d="M-46 4 Q-30 -60 30 -50 L52 -10 Q20 -20 46 4Z" fill={R} stroke={INK} strokeWidth={5} strokeLinejoin="round"/><rect x={-50} y={-4} width={100} height={18} rx={9} fill="#fff" stroke={INK} strokeWidth={4}/><circle cx={54} cy={-8} r={12} fill="#fff" stroke={INK} strokeWidth={4}/></g>
  :F.p==='earmuffs'?<g><path d="M-58 -10 Q0 -96 58 -10" stroke="#7b2cbf" strokeWidth={9} fill="none"/><circle cx={-58} cy={-4} r={18} fill="#fff" stroke={INK} strokeWidth={4}/><circle cx={58} cy={-4} r={18} fill="#fff" stroke={INK} strokeWidth={4}/></g>
  :F.p==='beanie'?<g transform="translate(0 -56)"><path d="M-48 10 Q-44 -46 0 -48 Q44 -46 48 10Z" fill="#e76f51" stroke={INK} strokeWidth={5}/><rect x={-52} y={0} width={104} height={20} rx={8} fill="#f4a261" stroke={INK} strokeWidth={4}/><circle cx={0} cy={-54} r={14} fill="#fff" stroke={INK} strokeWidth={4}/></g>
  :F.p==='antlers'?<g stroke="#8a5a36" strokeWidth={8} strokeLinecap="round" fill="none"><path d="M-22 -50 L-34 -96 M-30 -78 L-52 -88 M-33 -92 L-24 -110"/><path d="M22 -50 L34 -96 M30 -78 L52 -88 M33 -92 L24 -110"/></g>
  :F.p==='flake'?<g transform="translate(0 30)" stroke="#fff" strokeWidth={6} strokeLinecap="round">{[0,60,120].map(a=><path key={a} d="M-22 0 L22 0 M-14 -6 L-8 0 L-14 6 M14 -6 L8 0 L14 6" transform={`rotate(${a})`}/>)}</g>
  :F.p==='bow'?<g transform="translate(-6 -78)"><path d="M0 0 L-30 -16 L-30 16Z M0 0 L30 -16 L30 16Z" fill={R} stroke={INK} strokeWidth={4} strokeLinejoin="round"/><circle r={8} fill={R} stroke={INK} strokeWidth={4}/></g>
  :F.p==='flower'?<g transform="translate(26 -70)">{[0,72,144,216,288].map(a=><circle key={a} cx={14*Math.cos(a*Math.PI/180)} cy={14*Math.sin(a*Math.PI/180)} r={10} fill="#fff" stroke={INK} strokeWidth={3}/>)}<circle r={8} fill={Y} stroke={INK} strokeWidth={3}/></g>
  :F.p==='glasses'?<g transform="translate(10 -22)" fill="none" stroke={INK} strokeWidth={5}><circle cx={-16} r={14} fill="#ffffff55"/><circle cx={22} r={14} fill="#ffffff55"/><path d="M-2 0 L8 0"/></g>
  :F.p==='cap'?<g transform="translate(0 -62)"><path d="M-46 4 Q-40 -40 0 -42 Q40 -40 46 4Z" fill="#3a6fd8" stroke={INK} strokeWidth={5}/><path d="M20 2 L74 8 L40 14Z" fill="#3a6fd8" stroke={INK} strokeWidth={4}/></g>
  :F.p==='scarf'?<g transform="translate(0 18)"><path d="M-52 0 Q0 22 52 0 L52 16 Q0 38 -52 16Z" fill={R} stroke={INK} strokeWidth={4}/><path d="M-30 20 L-36 56 L-18 56 L-14 26Z" fill={R} stroke={INK} strokeWidth={4}/></g>
  :F.p==='star'?<path d="M0 6 L8 24 L28 25 L13 38 L18 58 L0 47 L-18 58 L-13 38 L-28 25 L-8 24Z" fill={Y} stroke={INK} strokeWidth={4}/>
  :F.p==='tophat'?<g transform="translate(0 -66)"><rect x={-30} y={-58} width={60} height={56} rx={6} fill="#22223a" stroke={INK} strokeWidth={4}/><rect x={-48} y={-6} width={96} height={12} rx={6} fill="#22223a" stroke={INK} strokeWidth={4}/><rect x={-30} y={-20} width={60} height={10} fill={R}/></g>
  :F.p==='crown'?<path d="M-34 -64 L-34 -100 L-17 -82 L0 -108 L17 -82 L34 -100 L34 -64Z" fill={Y} stroke={INK} strokeWidth={5} strokeLinejoin="round"/>
  :F.p==='bowtie'?<g transform="translate(0 22)"><path d="M0 0 L-26 -14 L-26 14Z M0 0 L26 -14 L26 14Z" fill="#7b2cbf" stroke={INK} strokeWidth={4} strokeLinejoin="round"/><circle r={7} fill="#7b2cbf" stroke={INK} strokeWidth={3}/></g>
  :F.p==='heart'?<path d="M0 50 C-30 28 -26 6 -8 10 C-2 12 0 18 0 20 C0 18 2 12 8 10 C26 6 30 28 0 50Z" fill="#fff" stroke={INK} strokeWidth={4}/>
  :F.p==='dots'?<g fill="#fff">{[[-24,24],[20,36],[-4,50],[30,10]].map(([a,b],i)=><circle key={i} cx={a} cy={b} r={8} stroke={INK} strokeWidth={3}/>)}</g>:null;
 const flap=Math.sin(t*9+f)*10;
 return <g transform={`translate(${x} ${y+bob}) scale(${s})`}>
  <ellipse cx={0} cy={70} rx={60} ry={11} fill="#000" opacity={.15}/>
  <path d="M-16 58 l-6 16 M-16 58 l4 16 M16 58 l-4 16 M16 58 l6 16" stroke="#f08c00" strokeWidth={6} strokeLinecap="round"/>
  <ellipse cx={0} cy={10} rx={62} ry={58} fill={F.c} stroke={INK} strokeWidth={6}/>
  <path d={`M-56 10 Q-86 ${-4+flap} -70 ${30+flap/2} Q-60 34 -50 26Z`} fill={F.c} stroke={INK} strokeWidth={5} strokeLinejoin="round"/>
  <path d={`M56 10 Q86 ${-4-flap} 70 ${30-flap/2} Q60 34 50 26Z`} fill={F.c} stroke={INK} strokeWidth={5} strokeLinejoin="round"/>
  <path d="M-8 -54 q8 -22 16 0" stroke={INK} strokeWidth={5} fill={F.c}/>
  <circle cx={-20} cy={-16} r={9} fill={INK}/><circle cx={20} cy={-16} r={9} fill={INK}/><circle cx={-17} cy={-19} r={3} fill="#fff"/><circle cx={23} cy={-19} r={3} fill="#fff"/>
  <path d="M-12 -2 L12 -2 L0 14Z" fill="#f08c00" stroke={INK} strokeWidth={4} strokeLinejoin="round"/>
  <circle cx={-36} cy={4} r={8} fill="#ff8fab" opacity={.6}/><circle cx={36} cy={4} r={8} fill="#ff8fab" opacity={.6}/>
  {acc}
 </g>;};
const Squid=({x,y,p}:{x:number;y:number;p:number})=><g transform={`translate(${x} ${y}) scale(${p})`}>
 <path d="M-70 -60 L-50 -140 L-20 -70Z M70 -60 L50 -140 L20 -70Z" fill="#e8590c" stroke={INK} strokeWidth={7} strokeLinejoin="round"/>
 <path d="M-62 -76 L-52 -118 L-36 -80Z M62 -76 L52 -118 L36 -80Z" fill="#ffd8a8"/>
 <path d="M-90 -40 Q-90 -90 0 -92 Q90 -90 90 -40 Q80 20 0 70 Q-80 20 -90 -40Z" fill="#f76707" stroke={INK} strokeWidth={7}/>
 <path d="M-80 -20 Q-40 10 0 70 Q40 10 80 -20 Q40 0 0 10 Q-40 0 -80 -20Z" fill="#fff4e6" stroke={INK} strokeWidth={5}/>
 <path d="M-52 -34 Q-32 -52 -12 -36 Q-32 -26 -52 -34Z" fill="#fff" stroke={INK} strokeWidth={5}/><path d="M12 -36 Q32 -52 52 -34 Q32 -26 12 -36Z" fill="#fff" stroke={INK} strokeWidth={5}/><circle cx={-26} cy={-35} r={7} fill={INK}/><circle cx={26} cy={-35} r={7} fill={INK}/><path d="M-58 -52 L-14 -42 M58 -52 L14 -42" stroke={INK} strokeWidth={7} strokeLinecap="round"/>
 <ellipse cx={0} cy={58} rx={14} ry={10} fill={INK}/>
 <path d="M-26 32 Q0 54 26 32" stroke={INK} strokeWidth={5} fill="#fff"/><path d="M-14 38 l4 8 M14 38 l-4 8" stroke={INK} strokeWidth={3}/></g>;
const Kueken2:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=>{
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
 
 return <AbsoluteFill style={{background:'#e9f2fb'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fa6d6"/><stop offset=".45" stopColor="#c9dcf2"/><stop offset=".46" stopColor="#f4f8fd"/><stop offset="1" stopColor="#dbe7f3"/></linearGradient>
    <radialGradient id="ink" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#e9d8a6"/><stop offset=".75" stopColor="#d4b483" stopOpacity=".95"/><stop offset="1" stopColor="#d4b483" stopOpacity="0"/></radialGradient>
   </defs>
   <g transform={cam(t,dur,s(12),540,1040)}>
    <rect width={1080} height={1920} fill="url(#sky)"/>
    <circle cx={900} cy={180} r={70} fill="#fff6c9" opacity={.95}/>{[...Array(26)].map((_,i)=>{const y=((i*137+t*70)%1900);return <circle key={"sn"+i} cx={(i*83+Math.sin(t+i)*20)%1080} cy={y} r={4+(i%3)*2} fill="#fff" opacity={.9}/>})}
    {[[160,220],[520,150]].map(([x,y],i)=><g key={'cl'+i} transform={`translate(${x+Math.sin(t*.3+i)*20} ${y})`} fill="#fff" opacity={.9}><ellipse rx={90} ry={34}/><ellipse cx={-50} cy={10} rx={50} ry={28}/><ellipse cx={55} cy={8} rx={56} ry={30}/></g>)}
    <g transform="translate(180 360)"><path d="M-120 140 L-120 0 L0 -80 L120 0 L120 140Z" fill="#c92a2a" stroke={INK} strokeWidth={7} strokeLinejoin="round"/><path d="M-134 6 L0 -96 L134 6 L126 22 L0 -74 L-126 22Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round"/><rect x={-40} y={40} width={80} height={100} fill="#fff4e6" stroke={INK} strokeWidth={6}/><path d="M-40 40 L40 140 M40 40 L-40 140" stroke={INK} strokeWidth={5}/></g>
    <path d="M600 520 L1080 520" stroke="#a0673a" strokeWidth={10}/>{[620,700,780,860,940,1020].map(x=><g key={'fp'+x}><rect x={x} y={470} width={16} height={80} fill="#c08a52" stroke={INK} strokeWidth={4}/><ellipse cx={x+8} cy={470} rx={14} ry={7} fill="#fff" stroke={INK} strokeWidth={3}/></g>)}
    {[...Array(12)].map((_,k)=>{const [x,y]=slotXY(k);return <g key={'ne'+k}><ellipse cx={x} cy={y+62} rx={92} ry={26} fill="#d9b55a" stroke={INK} strokeWidth={5}/><ellipse cx={x-30} cy={y+48} rx={22} ry={7} fill="#fff"/><ellipse cx={x+40} cy={y+52} rx={18} ry={6} fill="#fff"/>{[-60,-30,0,30,60].map(d=><path key={d} d={`M${x+d-14} ${y+52} l28 16`} stroke="#8a6d16" strokeWidth={4}/>)}</g>;})}
    {[[110,1660],[970,1670]].map(([x,y],i)=><g key={'sm'+i}><circle cx={x} cy={y} r={60} fill="#fff" stroke={INK} strokeWidth={6}/><circle cx={x} cy={y-86} r={40} fill="#fff" stroke={INK} strokeWidth={6}/><circle cx={x-13} cy={y-92} r={5} fill={INK}/><circle cx={x+13} cy={y-92} r={5} fill={INK}/><path d={`M${x} ${y-84} l28 6 l-28 6Z`} fill="#f77f00" stroke={INK} strokeWidth={3}/><path d={`M${x-40} ${y-52} Q${x} ${y-36} ${x+40} ${y-52} L${x+40} ${y-40} Q${x} ${y-24} ${x-40} ${y-40}Z`} fill={i?'#2a9d8f':R} stroke={INK} strokeWidth={4}/></g>)}
    {[[320,1760],[540,1790],[760,1760]].map(([x,y],i)=><g key={'ft'+i}><rect x={x-8} y={y-10} width={16} height={30} fill="#6b4226"/><path d={`M${x} ${y-110} L${x-50} ${y-10} L${x+50} ${y-10}Z`} fill="#2d6a4f" stroke={INK} strokeWidth={5} strokeLinejoin="round"/><path d={`M${x} ${y-110} L${x-18} ${y-74} L${x+18} ${y-74}Z`} fill="#fff"/></g>)}
    
    {/* Küken */}
    {[...Array(12)].map((_,fi)=>{const [x,y]=stt.pos[fi];return <g key={'f'+fi}><Fish x={x} y={y} f={fi} dark={dark&&!solved} t={t}/></g>;})}
    {/* Nummern */}
    {numsOn&&[...Array(12)].map((_,k)=>{const [x,y]=slotXY(k);const p=PB(t,s(6)+k*.06,.3);return <g key={'n'+k} transform={`translate(${x-12} ${y+4}) scale(${p})`}><circle r={40} fill="#fff" stroke={INK} strokeWidth={6}/><text y={17} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={INK}>{k+1}</text></g>;})}
    {solved&&!replay&&[...Array(12)].map((_,k)=>{const [x,y]=slotXY(k);const p=PB(t,s(12)+RD.length*rk+.2+k*.04,.3);return <g key={'m'+k} transform={`translate(${x+70} ${y-60}) scale(${p})`}><circle r={30} fill="#fff" stroke={INK} strokeWidth={5}/><text y={13} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill={INK}>{k+1}</text></g>;})}
    {/* Fuchs + Staubwolke */}
    {inkP>0&&<g opacity={inkP}>{[[540,1030,620],[300,860,380],[800,900,380],[350,1260,360],[760,1250,380],[540,700,340]].map(([x,y,r],i)=><circle key={'ik'+i} cx={x+Math.sin(t*3+i)*12} cy={y} r={r*(.6+.4*inkP)} fill="url(#ink)"/>)}
      {[[400,900],[700,1100],[500,1300]].map(([x,y],i)=><path key={'swl'+i} d={`M${x} ${y} q40 -40 80 0 q-40 40 -80 0`} stroke="#b08850" strokeWidth={8} fill="none" opacity={.8}/>)}</g>}
    {sqP>0&&<Squid x={540} y={505} p={sqP*1.35}/>}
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
export const KK2:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=><Kueken2 lang={lang}/>;
