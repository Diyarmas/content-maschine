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
 {c:'#ffd23f',p:'bow'},{c:'#ff9ec7',p:'flower'},{c:'#a98be0',p:'glasses'},
 {c:'#ffffff',p:'none'},{c:'#9ad66b',p:'cap'},{c:'#2d8a4e',p:'scarf'},
 {c:'#2ec4b6',p:'star'},{c:'#b07a4a',p:'tophat'},{c:'#4a7be0',p:'crown'},
 {c:'#ffb347',p:'bowtie'},{c:'#e63946',p:'heart'},{c:'#9fdcf7',p:'dots'}];
type Rd={t:number;d:number;sw:[number,number][]};
const COLR:[number,number][][]=[[[0,4]],[[1,2]]];
const DARKR:[number,number][][]=(()=>{let z=13;const rnd=()=>{z=(z*1103515245+12345)%2147483648;return z/2147483648;};const R:[number,number][][]=[];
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
 const acc=F.p==='bow'?<g transform="translate(-6 -78)"><path d="M0 0 L-30 -16 L-30 16Z M0 0 L30 -16 L30 16Z" fill={R} stroke={INK} strokeWidth={4} strokeLinejoin="round"/><circle r={8} fill={R} stroke={INK} strokeWidth={4}/></g>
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
const Kueken:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=>{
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
 
 return <AbsoluteFill style={{background:'#8ccf5a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd3f4"/><stop offset=".45" stopColor="#cdeffd"/><stop offset=".46" stopColor="#8ccf5a"/><stop offset="1" stopColor="#5aa63a"/></linearGradient>
    <radialGradient id="ink" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#e9d8a6"/><stop offset=".75" stopColor="#d4b483" stopOpacity=".95"/><stop offset="1" stopColor="#d4b483" stopOpacity="0"/></radialGradient>
   </defs>
   <g transform={cam(t,dur,s(12),540,1040)}>
    <rect width={1080} height={1920} fill="url(#sky)"/>
    <circle cx={900} cy={180} r={80} fill="#ffe066" opacity={.9}/>
    {[[160,220],[520,150]].map(([x,y],i)=><g key={'cl'+i} transform={`translate(${x+Math.sin(t*.3+i)*20} ${y})`} fill="#fff" opacity={.9}><ellipse rx={90} ry={34}/><ellipse cx={-50} cy={10} rx={50} ry={28}/><ellipse cx={55} cy={8} rx={56} ry={30}/></g>)}
    <g transform="translate(180 360)"><path d="M-120 140 L-120 0 L0 -80 L120 0 L120 140Z" fill="#c92a2a" stroke={INK} strokeWidth={7} strokeLinejoin="round"/><path d="M-130 4 L0 -92 L130 4" stroke="#fff" strokeWidth={12} fill="none"/><rect x={-40} y={40} width={80} height={100} fill="#fff4e6" stroke={INK} strokeWidth={6}/><path d="M-40 40 L40 140 M40 40 L-40 140" stroke={INK} strokeWidth={5}/></g>
    <path d="M600 520 L1080 520" stroke="#a0673a" strokeWidth={10}/>{[620,700,780,860,940,1020].map(x=><rect key={'fp'+x} x={x} y={470} width={16} height={80} fill="#c08a52" stroke={INK} strokeWidth={4}/>)}
    {[...Array(12)].map((_,k)=>{const [x,y]=slotXY(k);return <g key={'ne'+k}><ellipse cx={x} cy={y+62} rx={92} ry={26} fill="#c9a227" stroke={INK} strokeWidth={5}/>{[-60,-30,0,30,60].map(d=><path key={d} d={`M${x+d-14} ${y+52} l28 16`} stroke="#8a6d16" strokeWidth={4}/>)}</g>;})}
    {[[90,1640],[990,1660]].map(([x,y],i)=><g key={'hb'+i}><rect x={x-80} y={y-60} width={160} height={110} rx={18} fill="#e9c46a" stroke={INK} strokeWidth={6}/>{[-40,0,40].map(d=><path key={d} d={`M${x-70} ${y+d/2} L${x+70} ${y+d/2}`} stroke="#c39b3c" strokeWidth={4}/>)}</g>)}
    {[[300,1720],[540,1760],[780,1730]].map(([x,y],i)=><g key={'gr'+i} stroke="#2f7d32" strokeWidth={6} strokeLinecap="round">{[-20,0,20].map(d=><path key={d} d={`M${x+d} ${y} q${d/2} -30 ${d} -50`} fill="none"/>)}</g>)}
    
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
export const KK:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=><Kueken lang={lang}/>;
