import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,stamp,tag,cam,flash} from './kit';
import WD from './w_kb2_de.json';
// Königsberger Brücken im Luftbild-Look (Qualität wie ParkplatzHQ). N oben, S unten, I Insel, E rechts. 1,2 N-I · 3,4 S-I · 5 N-E · 6 S-E · 7 I-E. Grade 3/3/3/5 -> unmöglich.
// Sätze: 0 Hook · 1 Regel · 2 Finger · 3 15 s los (danach Timer-Lücke) · 4 Zeit um · 5 geschafft? · 6 Kommentare · 7 Lösung: · 8 unmöglich · 9 zählen · 10 3,3,3,5 · 11 betreten/verlassen · 12 Paar · 13 Start/Ziel · 14 alle vier ungerade · 15 Euler · 16-17 CTA
const L:any={de:{W:WD,sol:'LÖSUNG',imp:'UNMÖGLICH!',up:'ZEIT IST UM!',rein:'REIN',raus:'RAUS',heart:'TIPPE DOPPELT!',
 cards:{0:['JEDE BRÜCKE','GENAU EINMAL?'],1:['START + ZIEL EGAL','KEINE BRÜCKE 2×!'],2:['FAHR MIT DEM','FINGER MIT!'],5:['GESCHAFFT?'],6:['JA ODER NEIN?','KOMMENTIERE!'],9:['ZÄHL DIE BRÜCKEN','AN JEDEM UFER'],11:['UFER BETRETEN','= WIEDER RAUS'],12:['BRÜCKEN IMMER','IM PAAR'],13:['UNGERADE NUR AM','START ODER ZIEL'],14:['ALLE 4 UNGERADE','= UNMÖGLICH'],15:['LEONHARD EULER','1736'],16:['HATTEST DU NEIN?']}}};
const INK='#1a1410';
type Land='N'|'S'|'I'|'E';
const BR:[number,number,boolean,number][]=[[250,785,true,160],[420,785,true,160],[250,1120,true,160],[420,1120,true,160],[870,775,true,140],[870,1130,true,140],[585,955,false,170]];
const BADGE:Record<Land,[number,number]>={N:[470,610],S:[330,1300],I:[330,1030],E:[730,1000]};
const DEG:Record<Land,number>={N:3,S:3,E:3,I:5};
const Bridge=({b,st,t}:{b:number;st:string;t:number})=>{const [x,y,v,l]=BR[b];const w=70;const hl=st==='bad'?R:st==='hi'?'#2f9e44':null;
 return <g transform={`translate(${x} ${y}) rotate(${v?0:90})`}>
  <rect x={-w/2} y={-l/2} width={w} height={l} rx={6} fill="#000" opacity={.35} transform="translate(14 16)" filter="url(#kb6)"/>
  {hl&&<rect x={-w/2-26} y={-l/2-18} width={w+52} height={l+36} rx={22} fill={hl} opacity={.85+.15*Math.sin(t*8)} stroke="#fff" strokeWidth={6}/>}
  <rect x={-w/2} y={-l/2} width={w} height={l} rx={5} fill="url(#plank)" stroke={INK} strokeWidth={3}/>
  {[...Array(Math.floor(l/14))].map((_,i)=><line key={i} x1={-w/2+3} x2={w/2-3} y1={-l/2+10+i*14} y2={-l/2+10+i*14} stroke="#5a3a1c" strokeWidth={2} opacity={.55}/>)}
  {[-1,1].map(sx=><g key={sx}><rect x={sx*(w/2+2)-4} y={-l/2-4} width={8} height={l+8} rx={4} fill="#6b4422" stroke={INK} strokeWidth={2}/>
   {[...Array(5)].map((_,i)=><rect key={i} x={sx*(w/2+2)-7} y={-l/2+i*(l/4)-7} width={14} height={14} rx={3} fill="#4a2e16" stroke={INK} strokeWidth={2}/>)}</g>)}
  <g transform={`rotate(${v?0:-90})`}><circle r={25} fill="#f4f1e8" stroke={INK} strokeWidth={4}/><text y={11} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={INK}>{b+1}</text></g>
 </g>;};
const House=({x,y,w,h,r,c}:{x:number;y:number;w:number;h:number;r:number;c:[string,string]})=><g transform={`translate(${x} ${y}) rotate(${r})`}>
 <rect x={-w/2} y={-h/2} width={w} height={h} fill="#000" opacity={.35} transform="translate(12 14)" filter="url(#kb6)"/>
 <rect x={-w/2} y={-h/2} width={w} height={h/2} fill={c[0]} stroke={INK} strokeWidth={3}/><rect x={-w/2} y={0} width={w} height={h/2} fill={c[1]} stroke={INK} strokeWidth={3}/>
 <line x1={-w/2} x2={w/2} y1={0} y2={0} stroke={INK} strokeWidth={3}/>{[...Array(Math.floor(w/12))].map((_,i)=><line key={i} x1={-w/2+6+i*12} x2={-w/2+6+i*12} y1={-h/2} y2={h/2} stroke="#000" opacity={.12} strokeWidth={2}/>)}
 <rect x={w/4-8} y={-h/2+6} width={14} height={12} fill="#8a8178" stroke={INK} strokeWidth={2}/></g>;
const Tree=({x,y,r}:{x:number;y:number;r:number})=><g transform={`translate(${x} ${y})`}><circle r={r} fill="#000" opacity={.32} cx={r*.35} cy={r*.42} filter="url(#kb6)"/><circle r={r} fill="url(#leaf)" stroke="#1d3b1a" strokeWidth={3}/><circle r={r*.45} cx={-r*.3} cy={-r*.3} fill="#9ad27a" opacity={.35}/></g>;
const badge=(x:number,y:number,n:number,p:number)=><g transform={`translate(${x} ${y}) scale(${p})`}><circle r={52} fill="#000" opacity={.3} cx={6} cy={8}/><circle r={50} fill={n%2?R:'#2f9e44'} stroke="#fff" strokeWidth={7}/><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={66} fill="#fff">{n}</text></g>;
const KHQ:React.FC<{lang:'de'}>=({lang})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;const dur=(X.W as any).duration;
 const WS=(k:number)=>(X.W as any).words.filter((w:any)=>w.s>=S[k].a-.01&&w.e<=S[k].b+.01).map((w:any)=>w.s);
 const t10=WS(10);const bT:Record<Land,number>={N:t10[0],S:t10[1],E:t10[2],I:t10[4]};
 const tA=S[3].b+.3,tB=s(4);const timer=t>=tA-.2&&t<tB+.2;const left=Math.max(0,Math.ceil(15*(1-(t-tA)/(tB-tA))));
 const st=(b:number)=>t>=s(11)+.3&&t<s(14)?(b===4||b===5?'hi':b===6&&t>=s(12)?'bad':''):'';
 const showBadges=t>=s(10)&&t<s(16);
 const shake=t>=s(8)&&t<s(8)+.5?Math.sin(t*60)*7*(1-(t-s(8))/.5):0;
 return <AbsoluteFill style={{background:'#5f8f4a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <filter id="kb6"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="kgrain"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .25 0"/></filter>
    <filter id="kgrass"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .18  0 0 0 0 .32  0 0 0 0 .08  0 0 0 .7 0"/></filter>
    <linearGradient id="grs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fb35f"/><stop offset="1" stopColor="#5f9447"/></linearGradient>
    <linearGradient id="riv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f6f8f"/><stop offset=".5" stopColor="#3b86a8"/><stop offset="1" stopColor="#2a5f7c"/></linearGradient>
    <linearGradient id="plank" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5a2e"/><stop offset=".45" stopColor="#c08a52"/><stop offset="1" stopColor="#7a4e26"/></linearGradient>
    <radialGradient id="leaf" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#7cc263"/><stop offset="1" stopColor="#2f6b2a"/></radialGradient>
    <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8cdb4"/><stop offset="1" stopColor="#c9bc9e"/></linearGradient>
   </defs>
   <g transform={`translate(${shake} 0) ${cam(t,dur,s(8),540,950)}`}>
    <g transform="translate(540 960) scale(1.22) translate(-560 -955)">
     <rect x={-200} y={-200} width={1500} height={2400} fill="url(#grs)"/>
     <rect x={-200} y={-200} width={1500} height={2400} filter="url(#kgrass)"/>
     {/* Fluss */}
     <rect x={-200} y={700} width={1500} height={500} fill="url(#riv)"/>
     <rect x={-200} y={700} width={1500} height={500} filter="url(#kgrain)" opacity={.5}/>
     {[...Array(18)].map((_,i)=>{const x=((i*163)%1100)-40+Math.sin(t*.6+i)*16,y=735+((i*89)%430);return <path key={'sh'+i} d={`M${x} ${y} q22 -6 44 0`} stroke="#bfe6f5" strokeWidth={4} fill="none" opacity={.35+.2*Math.sin(t*1.3+i)} strokeLinecap="round"/>;})}
     <g filter="url(#kb6)" opacity={.45}><path d="M-200 740 Q60 724 140 736 Q300 766 480 740 Q640 712 800 734 Q960 758 1300 730" fill="none" stroke="#0d2a3a" strokeWidth={30}/><path d="M-200 1160 Q60 1178 140 1164 Q300 1134 480 1158 Q640 1186 800 1164 Q960 1140 1300 1162" fill="none" stroke="#0d2a3a" strokeWidth={30}/><ellipse cx={330} cy={955} rx={205} ry={132} fill="none" stroke="#0d2a3a" strokeWidth={26}/><path d="M1300 812 L700 810 Q628 812 626 900 L626 1010 Q628 1098 700 1100 L1300 1102" fill="none" stroke="#0d2a3a" strokeWidth={26}/></g>
     {/* Ufer mit Kaimauer */}
     <path d="M-200 -200 L1300 -200 L1300 712 Q960 740 800 716 Q640 694 480 722 Q300 748 140 718 Q60 706 -200 722Z" fill="url(#grs)"/>
     <path d="M-200 -200 L1300 -200 L1300 712 Q960 740 800 716 Q640 694 480 722 Q300 748 140 718 Q60 706 -200 722Z" filter="url(#kgrass)"/>
     <path d="M-200 722 Q60 706 140 718 Q300 748 480 722 Q640 694 800 716 Q960 740 1300 712" fill="none" stroke="#b9b4a8" strokeWidth={16}/><path d="M-200 730 Q60 714 140 726 Q300 756 480 730 Q640 702 800 724 Q960 748 1300 720" fill="none" stroke="#000" strokeWidth={6} opacity={.25}/>
     <path d="M-200 2200 L1300 2200 L1300 1180 Q960 1158 800 1182 Q640 1204 480 1176 Q300 1152 140 1182 Q60 1196 -200 1178Z" fill="url(#grs)"/>
     <path d="M-200 2200 L1300 2200 L1300 1180 Q960 1158 800 1182 Q640 1204 480 1176 Q300 1152 140 1182 Q60 1196 -200 1178Z" filter="url(#kgrass)"/>
     <path d="M-200 1178 Q60 1196 140 1182 Q300 1152 480 1176 Q640 1204 800 1182 Q960 1158 1300 1180" fill="none" stroke="#b9b4a8" strokeWidth={16}/>
     <g><ellipse cx={330} cy={955} rx={196} ry={122} fill="#b9b4a8"/><ellipse cx={330} cy={955} rx={186} ry={113} fill="url(#grs)"/><ellipse cx={330} cy={955} rx={186} ry={113} filter="url(#kgrass)"/></g>
     <path d="M1300 822 L700 820 Q640 822 638 900 L638 1010 Q640 1088 700 1090 L1300 1092Z" fill="#b9b4a8"/>
     <path d="M1300 830 L705 828 Q648 830 646 900 L646 1010 Q648 1080 705 1082 L1300 1084Z" fill="url(#grs)"/><path d="M1300 830 L705 828 Q648 830 646 900 L646 1010 Q648 1080 705 1082 L1300 1084Z" filter="url(#kgrass)"/>
     {/* Straßen */}
     <path d="M250 700 L250 640 Q250 600 300 600 L860 600 Q870 600 870 640 L870 700" fill="none" stroke="url(#road)" strokeWidth={34} strokeLinecap="round"/><path d="M420 700 L420 600" stroke="url(#road)" strokeWidth={34}/>
     <path d="M250 1200 L250 1260 Q250 1300 300 1300 L860 1300 Q870 1300 870 1260 L870 1200" fill="none" stroke="url(#road)" strokeWidth={34} strokeLinecap="round"/><path d="M420 1200 L420 1300" stroke="url(#road)" strokeWidth={34}/>
     <path d="M250 860 Q330 900 420 860 M250 1050 Q330 1010 420 1050 M500 955 L650 955 M720 955 L1100 955 M870 840 L870 1070" fill="none" stroke="url(#road)" strokeWidth={26} strokeLinecap="round"/>
     {/* Häuser */}
     {[[120,560,90,70,0,0],[330,520,80,64,8,1],[620,520,110,70,-4,2],[800,500,90,72,6,0],[1000,560,100,70,-6,1],[640,660,70,50,0,2],[120,1370,96,70,4,1],[380,1390,84,66,-6,2],[620,1380,110,72,3,0],[840,1400,90,70,-4,1],[1010,1360,90,64,8,2],[960,880,80,56,0,0],[1020,1020,84,60,0,1]].map(([x,y,w,h,r,k],i)=><House key={'h'+i} x={x} y={y} w={w} h={h} r={r} c={[['#c0392b','#8e2a1f'],['#d35400','#a04000'],['#7f8c8d','#5d6d6e']][k]}/>)}
     {/* Dom auf der Insel */}
     <g transform="translate(330 950)"><rect x={-70} y={-26} width={140} height={52} fill="#000" opacity={.35} transform="translate(12 14)" filter="url(#kb6)"/><rect x={-70} y={-24} width={140} height={24} fill="#9e8f7c" stroke={INK} strokeWidth={3}/><rect x={-70} y={0} width={140} height={24} fill="#7d705f" stroke={INK} strokeWidth={3}/><rect x={-18} y={-48} width={36} height={96} fill="#8a7c6a" stroke={INK} strokeWidth={3}/><circle cx={-82} cy={0} r={22} fill="#3f7f6f" stroke={INK} strokeWidth={3}/><circle cx={-82} cy={0} r={8} fill="#2a5a4f"/></g>
     {[[90,470,42],[480,460,36],[1040,460,40],[200,640,26],[740,660,24],[1050,900,34],[760,1040,30],[180,1450,44],[520,1470,40],[960,1480,46],[200,880,26],[460,960,24],[160,1020,22]].map(([x,y,r],i)=><Tree key={'t'+i} x={x} y={y} r={r}/>)}
     {[...Array(40)].map((_,i)=>{const x=(i*137)%1100,y=i%2?((i*71)%220)+430:((i*53)%260)+1240;return <circle key={'fl'+i} cx={x} cy={y} r={4} fill={['#f6d743','#ffffff','#e86f9a'][i%3]} opacity={.8}/>;})}
     {/* Boote */}
     <g transform={`translate(${80+Math.sin(t*.4)*14} 1140) rotate(-8)`}><ellipse rx={36} ry={12} fill="#000" opacity={.3} cx={6} cy={8}/><ellipse rx={36} ry={12} fill="#e9e2d0" stroke={INK} strokeWidth={3}/><ellipse rx={22} ry={6} fill="#7a4e26"/></g>
     <g transform={`translate(${1000+Math.sin(t*.5)*12} 790) rotate(6)`}><ellipse rx={30} ry={10} fill="#000" opacity={.3} cx={6} cy={8}/><ellipse rx={30} ry={10} fill="#c0392b" stroke={INK} strokeWidth={3}/></g>
     {/* Brücken */}
     {[0,1,2,3,4,5,6].map(b=><Bridge key={'b'+b} b={b} st={st(b)} t={t}/>)}
     {/* Ufer-Zahlen */}
     {showBadges&&(['N','S','E','I'] as Land[]).map(l=>{const a=bT[l];if(t<a)return null;const [x,y]=BADGE[l];const pulse=t>=s(14)&&t<s(15)?1+.08*Math.sin(t*12):1;return <g key={'bd'+l}>{badge(x,y,DEG[l],PB(t,a,.35)*pulse)}</g>;})}
     {t>=s(11)+.4&&t<s(14)&&<g opacity={PB(t,s(11)+.4,.3)}>{tag(760,700,X.rein,'#2f9e44','#fff',30)}{tag(760,1210,X.raus,'#2f9e44','#fff',30)}</g>}
     {t>=s(12)&&t<s(14)&&<g opacity={PB(t,s(12),.3)}>{tag(585,880,'?',R,'#fff',36)}</g>}
    </g>
   </g>
   <rect width={1080} height={1920} fill="none"/>
   {/* Timer */}
   {timer&&(()=>{const u=cl((t-tA)/(tB-tA));const p=PB(t,tA-.2,.3);const circ=2*Math.PI*118;return <g transform={`translate(540 300) scale(${p})`}><circle r={140} fill="#000" opacity={.3} cx={8} cy={10}/><circle r={135} fill={C} stroke={N} strokeWidth={10}/><circle r={118} fill="none" stroke={u>.66?R:Y} strokeWidth={18} strokeDasharray={`${circ*(1-u)} ${circ}`} transform="rotate(-90)" strokeLinecap="round"/><text y={52} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={150} fill={N}>{left}</text></g>;})()}
   {t>=s(4)&&t<s(5)&&stamp(t,s(4),s(5)-s(4),X.up,640,96)}
   {t<tA-.2&&cards(t,S,X.cards,[0])}
   {t>=s(5)&&t<s(7)&&cards(t,S,X.cards,[6])}
   {stamp(t,s(7),Math.max(.9,s(8)-s(7)),X.sol)}
   {t>=s(8)&&t<s(9)&&(()=>{const p=PB(t,s(8),.3);const w=X.imp.length*58+110;return <g transform={`translate(540 300) rotate(-6) scale(${p})`}><rect x={-w/2} y={-95} width={w} height={190} rx={26} fill={C} stroke={R} strokeWidth={16}/><text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={96} fill={R}>{X.imp}</text></g>;})()}
   {flash(t,s(8))}
   {t>=s(9)&&t<s(17)&&cards(t,S,X.cards,[14])}
   {t>=s(17)&&(()=>{const p=PB(t,s(17),.35);return <g transform={`translate(540 320) scale(${p})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/>{tag(0,150,X.heart,C,N,52)}</g>;})()}
  </svg>
 </AbsoluteFill>;
};
export const KB2:React.FC<{lang:'de'}>=({lang})=><KHQ lang={lang}/>;
