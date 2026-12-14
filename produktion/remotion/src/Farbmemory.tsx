import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,eio,PB,FONT,sents,cam,flash,vign,tag} from './kit';
import D1 from './w_fm_de.json';
// Farbmemory (Vorlage Diyar 14.12.): 6 Farben merken (5 s) -> Karten drehen auf Zahlen -> 5 Fragen "Wo war X?" -> "Welche Farbe fehlt?" -> Lila.
// Sätze DE: 0 Merk dir · 1 fünf Sekunden (+5 s) · 2/3 Gelb→6 · 4/5 Blau→1 · 6/7 Orange→3 · 8/9 Grün→5 · 10/11 Rot→2 · 12 Letzte Frage · 13 Welche fehlt (+3 s) · 14 Lila · 15 Wie viele · 16 Kommentare · 17 Alle sechs · 18 tippe doppelt
const INK='#1d2540';
type Cl={n:string;c:string;hi:string};
const COL:Record<string,Cl>={
 rot:{n:'ROT',c:'#e63946',hi:'#ff6b75'},gruen:{n:'GRÜN',c:'#2bb24c',hi:'#5fd97a'},lila:{n:'LILA',c:'#9b5de5',hi:'#c08cff'},
 blau:{n:'BLAU',c:'#2f6fe0',hi:'#5f97ff'},gelb:{n:'GELB',c:'#ffd23f',hi:'#ffe98a'},orange:{n:'ORANGE',c:'#ff8c1a',hi:'#ffb15e'}};
const GRID=['rot','gruen','lila','blau','gelb','orange'];
const NUMS=[2,5,4,1,6,3];
const L:any={de:{W:D1,memo:'MERK DIR DIE FARBEN!',sec:'NUR 5 SEKUNDEN',where:(c:string)=>`WO WAR ${c}?`,at:(n:number)=>`BEI DER ${n}!`,last:'LETZTE FRAGE',miss:'WELCHE FARBE FEHLT?',was:'LILA!',how:'WIE VIELE HATTEST DU?',com:'IN DIE KOMMENTARE!',dt:'TIPPE DOPPELT!',round:'RUNDE',
 col:{rot:'ROT',gruen:'GRÜN',lila:'LILA',blau:'BLAU',gelb:'GELB',orange:'ORANGE'}}};
const QS=['gelb','blau','orange','gruen','rot'];
const CW=360,CH=300,GX=[332,748],GY=[650,984,1318];
const pos=(k:number):[number,number]=>[GX[k%2],GY[Math.floor(k/2)]];
const face=(k:number,showNum:boolean,col:Cl,glow:number,badge:boolean)=>{
 if(showNum)return <g><rect x={-CW/2} y={-CH/2} width={CW} height={CH} rx={34} fill={C} stroke={INK} strokeWidth={8}/>
  <rect x={-CW/2+18} y={-CH/2+18} width={CW-36} height={CH-36} rx={22} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="14 10" opacity={.35}/>
  <text y={66} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={190} fill={INK}>{NUMS[k]}</text></g>;
 return <g><rect x={-CW/2} y={-CH/2} width={CW} height={CH} rx={34} fill={col.c} stroke={INK} strokeWidth={8}/>
  <path d={`M${-CW/2+30} ${-CH/2+40} Q${-CW/2+30} ${-CH/2+24} ${-CW/2+60} ${-CH/2+24} L${CW/2-90} ${-CH/2+24}`} stroke={col.hi} strokeWidth={16} strokeLinecap="round" fill="none" opacity={.9}/>
  <circle cx={CW/2-50} cy={CH/2-46} r={16} fill="#000" opacity={.12}/>
  {badge&&<g transform={`translate(${CW/2-44} ${-CH/2+44})`}><circle r={36} fill={C} stroke={INK} strokeWidth={6}/><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={46} fill={INK}>{NUMS[k]}</text></g>}
  {glow>0&&<g opacity={glow}><rect x={-CW/2-16} y={-CH/2-16} width={CW+32} height={CH+32} rx={46} fill="none" stroke="#fff" strokeWidth={20}/><rect x={-CW/2-16} y={-CH/2-16} width={CW+32} height={CH+32} rx={46} fill="none" stroke={Y} strokeWidth={10}/></g>}</g>;
};
const ring=(t:number,a:number,b:number,n:number)=>{if(t<a-.2||t>b+.15)return null;const u=cl((t-a)/(b-a));const p=PB(t,a-.2,.3)*(1-cl((t-b)/.15));const left=Math.max(1,Math.ceil(n*(1-u)-1e-6));const circ=2*Math.PI*70;
 return <g transform={`translate(540 1600) scale(${p})`}><circle r={92} fill="#000" opacity={.25} cx={6} cy={10}/><circle r={88} fill={C} stroke={INK} strokeWidth={9}/><circle r={70} fill="none" stroke={R} strokeWidth={16} strokeDasharray={`${circ*(1-u)} ${circ}`} transform="rotate(-90)" strokeLinecap="round"/><text y={36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={104} fill={INK}>{left}</text></g>;};
const header=(t:number,a:number,txt:string,chip?:string,bg='#fff',fg=INK)=>{const p=PB(t,a,.32);const size=txt.length>18?70:84;const w=txt.length*size*.66+(chip?190:80);
 return <g transform={`translate(540 330) scale(${p}) rotate(${-2*(1-p)})`}><rect x={-w/2+8} y={-size*.95+12} width={w} height={size*1.9} rx={30} fill="#000" opacity={.25}/><rect x={-w/2} y={-size*.95} width={w} height={size*1.9} rx={30} fill={bg} stroke={INK} strokeWidth={8}/>
  {chip&&<g><rect x={w/2-124} y={-48} width={92} height={92} rx={20} fill={chip==='?'?C:chip} stroke={INK} strokeWidth={7}/>{chip==='?'&&<text x={w/2-78} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={80} fill={INK}>?</text>}</g>}
  <text x={chip?-62:0} y={size*.36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={fg}>{txt}</text></g>;};
const burst=(t:number,a:number,x:number,y:number,c:string)=>{if(t<a||t>a+.9)return null;const u=(t-a)/.9;return <g opacity={1-u}>{[...Array(12)].map((_,i)=>{const an=i/12*Math.PI*2;const r=170+200*eio(u);return <circle key={i} cx={x+Math.cos(an)*r} cy={y+Math.sin(an)*r*.85} r={18*(1-u)+5} fill={i%2?c:Y} stroke={INK} strokeWidth={4}/>;})}</g>;};
const FM:React.FC<{lang:'de'}>=({lang})=>{
 const X=L[lang];const t=useCurrentFrame()/30;const S=sents(X.W);const s=(k:number)=>S[k].a;const dur=X.W.duration+1;
 const flipT=s(2)-.45;
 const revealT:Record<number,number>={};QS.forEach((c,i)=>{revealT[GRID.indexOf(c)]=s(3+2*i)-.05;});revealT[GRID.indexOf('lila')]=s(14)-.05;
 // aktuelle Überschrift
 let hd:any=null;
 if(t<flipT){hd=header(t,0,X.memo);}
 else{for(let i=QS.length-1;i>=0;i--){const q=2+2*i,an=3+2*i;if(t>=s(an)-.05&&t<s(an+1)-.05){hd=header(t,s(an)-.05,X.at(NUMS[GRID.indexOf(QS[i])]),undefined,Y);break;}if(t>=s(q)-.25&&t<s(an)-.05){hd=header(t,s(q)-.25,X.where(X.col[QS[i]]),COL[QS[i]].c);break;}}
  if(t>=s(12)-.1&&t<s(13)-.1)hd=header(t,s(12)-.1,X.last,undefined,R,'#fff');
  if(t>=s(13)-.1&&t<s(14)-.05)hd=header(t,s(13)-.1,X.miss,'?');
  if(t>=s(14)-.05&&t<s(15)-.1)hd=header(t,s(14)-.05,X.was,undefined,COL.lila.c,'#fff');
  if(t>=s(15)-.1&&t<s(16)-.1)hd=header(t,s(15)-.1,X.how);
  if(t>=s(16)-.1)hd=header(t,s(16)-.1,X.com,undefined,Y);}
 const solved=(k:number)=>t>=revealT[k];
 const allOpen=t>=s(14)-.05;
 return <AbsoluteFill style={{background:'#f3ead8'}}>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
   <defs><radialGradient id="bgg" cx=".5" cy=".45" r=".75"><stop offset="0" stopColor="#fff6dc"/><stop offset="1" stopColor="#f2c879"/></radialGradient></defs>
   <rect width={1080} height={1920} fill="url(#bgg)"/>
   {[...Array(16)].map((_,i)=>{const x=(i*263)%1080,y=(i*389)%1920;const c=[COL.rot.c,COL.blau.c,COL.gruen.c,COL.gelb.c,COL.lila.c,COL.orange.c][i%6];return <circle key={'bd'+i} cx={x} cy={y+Math.sin(t*1.2+i)*14} r={18+(i%3)*10} fill={c} opacity={.22}/>;})}
   <g transform={cam(t,dur,s(14))}>
    <rect x={92} y={438} width={896} height={1060} rx={54} fill="#000" opacity={.22} transform="translate(10 16)"/>
    <rect x={92} y={438} width={896} height={1060} rx={54} fill={N} stroke={INK} strokeWidth={10}/>
    <rect x={112} y={458} width={856} height={1020} rx={40} fill="none" stroke="#ffffff" strokeWidth={4} opacity={.12}/>
    {GRID.map((cn,k)=>{const [x,y]=pos(k);const col=COL[cn];
     const pin=PB(t,.05+k*.07,.35);
     // Drehung 1: Farbe -> Zahl (flipT), Drehung 2: Zahl -> Farbe (revealT)
     const f1=cl((t-(flipT+k*.05))/.38),f2=cl((t-revealT[k])/.38);
     let showNum=f1>=.5,sx=Math.abs(Math.cos(Math.PI*f1));
     if(t>=revealT[k]){showNum=f2<.5;sx=Math.abs(Math.cos(Math.PI*f2));}
     const lift=1+.08*Math.sin(Math.PI*(t>=revealT[k]?f2:f1));
     const glow=t>=revealT[k]?Math.max(0,1-(t-revealT[k]-.35)/1.4):0;
     const asked=QS.findIndex((c,i)=>c===cn&&t>=s(2+2*i)-.25&&t<revealT[k]);
     const shake=0*asked;
     return <g key={cn} transform={`translate(${x+shake} ${y}) scale(${pin*lift*Math.max(.02,sx)} ${pin*lift})`}>{face(k,showNum,col,glow,(solved(k)&&!allOpen)||(t>=s(15)-.1))}</g>;})}
    {GRID.map((cn,k)=>{const [x,y]=pos(k);return <g key={'b'+k}>{burst(t,revealT[k]+.15,x,y,COL[cn].c)}</g>;})}
   </g>
   {vign}
   {hd}
   {t<flipT&&t>.4&&(()=>{const p=PB(t,.4,.3);return <g transform={`translate(540 1740) scale(${p})`}>{tag(0,0,X.sec,R,'#fff',48)}</g>;})()}
   {ring(t,S[1].b+.05,s(2)-.5,5)}
   {QS.map((_,i)=>{const q=2+2*i;return <g key={'r'+i}>{ring(t,S[q].b+.05,s(q+1)-.1,3)}</g>;})}
   {ring(t,S[13].b+.05,s(14)-.1,3)}
   {/* Fortschritt */}
   {t>=flipT&&<g transform="translate(540 1760)">{GRID.map((cn,i)=>{const k=[...QS,'lila'][i];const done=t>=revealT[GRID.indexOf(k)];return <circle key={'pd'+i} cx={(i-2.5)*62} cy={0} r={done?22:16} fill={done?COL[k].c:'#ffffff'} stroke={INK} strokeWidth={6} opacity={t>=s(15)-.1?0:1}/>;})}</g>}
   {flash(t,s(14)-.05)}
   {t>=s(17)-.1&&(()=>{const p=PB(t,s(17)-.1,.35);const b=1+.08*Math.sin(t*9);return <g transform={`translate(540 1640) scale(${p*b})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/>{tag(0,150,X.dt,C,N,52)}</g>;})()}
  </svg>
 </AbsoluteFill>;
};
export const FMC:React.FC<{lang:'de'}>=({lang})=><FM lang={lang}/>;
