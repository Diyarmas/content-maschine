import React from 'react';
import {useCurrentFrame, AbsoluteFill, staticFile} from 'remotion';
import {N,Y,R,G,P,PB,cl,FONT,sents,cards,countdown,stamp,flash,vign,bubble,qb,tag} from './kit';
import WD from './w_buch03_de.json';
// Buch-Look Test: Fall 03 Currywurst. Bild 2047x778.
// 0 Hook,1 Bude,2 Dieter/Jan,3 Tisch,4 Alex,5 Peter,6 Luigi,7 8 Euro,8 Zettel,9 Frage,10 CTA,11-13 CD,14 Lösung:,15 Peter,16 Zettel,17 Karte nicht,18 Luigi,19 Outro
const IW=2047,IH=778,BS=900/IH;
const ALEX=[1432,285],PETER=[1626,290],LUIGI=[1865,250],JAN=[875,300],DIETER=[270,330],REG=[955,470],PLATE=[1880,500];
const ease=(x:number)=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const Buch03:React.FC=()=>{
  const f=useCurrentFrame(),t=f/30,W:any=WD,S=sents(W),s=(k:number)=>S[k].a;const dur=W.duration;
  // Kamera-Keyframes: [zeit, cx, cy, zoom]
  const K:[number,number,number,number][]=[[0,1650,380,1.05],[s(1)-.2,1650,380,1.1],[s(1)+.3,500,400,1.0],[s(2)+.2,600,380,1.25],[s(3),1650,420,1.35],[s(4),ALEX[0],ALEX[1]+90,1.75],[s(5),PETER[0],PETER[1]+90,1.75],[s(6),LUIGI[0],LUIGI[1]+90,1.75],[s(7),PLATE[0]-40,PLATE[1],2.3],[s(8),REG[0],REG[1]-40,2.0],[s(9),1650,430,1.35],[s(14),1650,430,1.35],[s(15),PETER[0],PETER[1]+90,1.9],[s(16),REG[0],REG[1]-40,2.0],[s(18),PLATE[0]-40,PLATE[1]-60,2.0],[s(19),1250,390,0.95],[dur+2,1250,390,0.95]];
  let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;const b=K[i],a=K[Math.max(0,i-1)];const u=i===0?1:ease(cl((t-b[0])/.8));
  const cx=a[1]+(b[1]-a[1])*u,cy=a[2]+(b[2]-a[2])*u,z=(a[3]+(b[3]-a[3])*u)*(1+.015*Math.sin(t*.7));
  const sc=BS*z,tx=540-cx*sc,ty=960-cy*sc;
  const solved=t>=s(15);
  const ring=(p:number[],col:string,r=95,k='r')=><circle key={k} cx={p[0]} cy={p[1]} r={r} fill="none" stroke={col} strokeWidth={10} opacity={.95}/>;
  const note=(sh:number)=><g transform={`translate(${REG[0]-150} ${REG[1]+30}) rotate(-3) scale(${sh})`}>
     <rect x={0} y={0} width={300} height={110} fill="#fffdf5" stroke={N} strokeWidth={4}/><rect x={110} y={-14} width={80} height={26} fill={Y} opacity={.85} transform="rotate(3 150 0)"/>
     <text x={150} y={48} textAnchor="middle" fontFamily="Lora, serif" fontStyle="italic" fontWeight={700} fontSize={30} fill={N}>Kartengerät kaputt –</text>
     <text x={150} y={88} textAnchor="middle" fontFamily="Lora, serif" fontStyle="italic" fontWeight={700} fontSize={30} fill={R}>nur Bargeld!</text></g>;
  const noteShow=t>=s(8)-.2;
  const coins=t>=s(7)&&<g transform={`translate(${PLATE[0]+40} ${PLATE[1]+5}) scale(${PB(t,s(7),.35)})`}><rect x={-46} y={-20} width={92} height={40} rx={6} fill="#9fd49a" stroke={N} strokeWidth={3}/><text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={N}>8 €</text></g>;
  const X:any={0:['NICHT','BEZAHLT!'],3:['TISCH 4','ALEX · PETER · LUIGI'],4:['ALEX','„BAR BEZAHLT“'],5:['PETER','„MIT KARTE“'],6:['LUIGI','„GELD UNTERM TELLER“'],7:['8 EURO','UNTERM TELLER'],8:['ACHTUNG','DER ZETTEL'],9:['WER HAT NICHT','BEZAHLT?'],17:['KARTE?','UNMÖGLICH'],18:['LUIGI','HAT BEZAHLT']};
  return <AbsoluteFill style={{background:'#1b1424'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs><filter id="bl"><feGaussianBlur stdDeviation="28"/></filter></defs>
    <image href={staticFile('buch/seite012.jpg')} x={-1500+ (1650-cx)*0.3} y={0} width={IW*1920/IH} height={1920} filter="url(#bl)" opacity={.55}/>
    <rect width={1080} height={1920} fill="#120c1a" opacity={.35}/>
    <g transform={`translate(${tx} ${ty}) scale(${sc})`}>
      <rect x={-8} y={-8} width={IW+16} height={IH+16} rx={10} fill="#fff"/>
      <image href={staticFile('buch/seite012.jpg')} x={0} y={0} width={IW} height={IH}/>
      {noteShow&&note(t<s(8)+.4?PB(t,s(8)-.2,.4):1)}
      {coins}
      {t>=s(4)&&t<s(5)&&ring(ALEX,'#fff',90,'a')}
      {t>=s(5)&&t<s(6)&&ring(PETER,'#fff',90,'p')}
      {t>=s(6)&&t<s(7)&&ring(LUIGI,'#fff',95,'l')}
      {t>=s(6)&&t<s(7)&&<g transform={`translate(${LUIGI[0]+150} ${LUIGI[1]+20}) scale(.5)`}>{bubble(0,0,['Mein Ofen!'],PB(t,s(6)+.2,.3),46)}</g>}
      {t>=s(9)&&t<s(15)&&[ALEX,PETER,LUIGI].map((p,k)=><g key={'q'+k}>{qb(t,p[0],p[1]-140,.7)}</g>)}
      {t>=s(9)&&t<s(15)&&[[ALEX,'ALEX'],[PETER,'PETER'],[LUIGI,'LUIGI']].map(([p,n]:any,k)=><g key={'n'+k} transform={`translate(${p[0]} ${p[1]+300}) scale(.62)`}>{tag(0,0,n,'#fff',N,44)}</g>)}
      {solved&&t<s(16)&&ring(PETER,G,100,'ps')}
      {t>=s(16)&&t<s(18)&&<rect x={REG[0]-165} y={REG[1]+12} width={330} height={145} fill="none" stroke={R} strokeWidth={8} rx={8} opacity={.9}/>}
      {t>=s(17)&&t<s(18)&&<g transform={`translate(${REG[0]+190} ${REG[1]-70}) scale(${PB(t,s(17),.3)})`}><rect x={-50} y={-32} width={100} height={64} rx={8} fill="#5b8fd9" stroke={N} strokeWidth={4}/><rect x={-50} y={-14} width={100} height={12} fill={N}/><path d="M-60 -45 L60 45 M60 -45 L-60 45" stroke={R} strokeWidth={10} strokeLinecap="round"/></g>}
      {t>=s(18)&&t<s(19)&&ring([PLATE[0]+30,PLATE[1]],G,80,'pl')}
    </g>
    <g transform="translate(540 1600)">{t<s(1)&&<g opacity={1-P(t,s(1)-.4,.4)}><rect x={-330} y={-50} width={660} height={84} rx={42} fill={Y} stroke={N} strokeWidth={6}/><text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={N}>FALL 3 AUS DEM BUCH</text></g>}</g>
    {vign}
    {cards(t,S,X,[9])}
    {countdown(t,S,[11,12,13])}
    {stamp(t,s(14),.9,'LÖSUNG')}
    {stamp(t,s(15),Math.max(1,s(16)-s(15)),'PETER!')}
    {stamp(t,S[19].b+.1,2,'PETER!',660,100)}
    {flash(t,s(15))}
   </svg>
  </AbsoluteFill>;
};
export const Buch03DE:React.FC=()=><Buch03/>;
