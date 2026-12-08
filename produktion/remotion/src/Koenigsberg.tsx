import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,num,cam,flash,vign} from './kit';
import {Hiker,INK} from './BrueckeArt';
import WD from './w_kb_de.json';
// Königsberger Brückenproblem: N(oben) S(unten) I(Insel) E(rechts). Brücken: 1,2 N-I · 3,4 S-I · 5 N-E · 6 S-E · 7 I-E · (8 N-E Bonus)
// Grade: N3 S3 E3 I5 -> 4 ungerade -> unmöglich. Mit 8: N4 E4 I5 S3 -> Weg von I nach S.
// Sätze: 0 Hook · 1 Finger · 2 Brandt oben · 3 Zählen A · 4 übrig · 5 Insel · 6 Zählen B · 7 zu viel · 8 Geht es? · 9 Kommentare · 10-12 Countdown · 13 Lösung: · 14 unmöglich · 15 zählen · 16 3/3/3/5 · 17 ungerade · 18 betreten/verlassen · 19 zwei Brücken · 20 Start/Ziel · 21 vier zu viele · 22 Euler · 23 +1 Brücke · 24 Zählen C · 25-26 CTA
const L:any={
 de:{W:WD,sol:'LÖSUNG',imp:'UNMÖGLICH!',ok:'GESCHAFFT!',rein:'REIN',raus:'RAUS',neu:'NEU',heart:'TIPPE DOPPELT!',land:['OBEN','UNTEN','INSEL','RECHTS'],
  cards:{0:['JEDE BRÜCKE','GENAU EINMAL?'],1:['FAHR MIT DEM','FINGER MIT!'],2:['VERSUCH 1'],4:['EINE BLEIBT','ÜBRIG!'],5:['VERSUCH 2'],7:['SCHON WIEDER!'],8:['GEHT ES','ÜBERHAUPT?'],9:['JA ODER NEIN?','KOMMENTIERE!'],15:['ZÄHL DIE BRÜCKEN','AN JEDEM UFER'],17:['LAUTER UNGERADE','ZAHLEN!'],18:['UFER BETRETEN','= WIEDER RAUS'],19:['IMMER 2 BRÜCKEN:','REIN + RAUS'],20:['UNGERADE NUR AM','START ODER ZIEL'],21:['4 UNGERADE UFER','= UNMÖGLICH'],22:['LEONHARD EULER','1736'],23:['+1 BRÜCKE:','ES KLAPPT!'],25:['HATTEST DU NEIN?']}},
};
type Land='N'|'S'|'I'|'E';
const ANC:Record<Land,[number,number]>={N:[560,620],S:[560,1305],I:[330,955],E:[870,955]};
// Brücken: [x,y,vertikal?,Länge,A,B]
const BR:[number,number,boolean,number,Land,Land][]=[
 [250,785,true,150,'N','I'],[420,785,true,150,'N','I'],[250,1118,true,150,'S','I'],[420,1118,true,150,'S','I'],
 [870,775,true,130,'N','E'],[870,1128,true,130,'S','E'],[585,955,false,160,'I','E'],[715,775,true,130,'N','E']];
const ends=(b:number,from:Land):[[number,number],[number,number]]=>{const [x,y,v,l,A]=BR[b];const h=l/2;
 const p1:[number,number]=v?[x,y-h]:[x-h,y],p2:[number,number]=v?[x,y+h]:[x+h,y];
 // Ende auf der Seite von 'from'
 const top=(L:Land)=>L==='N'||((L==='I'||L==='E')&&BR[b][4]==='S');
 const firstIsFrom=v?top(from):(from==='I');return firstIsFrom?[p1,p2]:[p2,p1];};
const PATH_A:[number,Land][]=[[0,'I'],[2,'S'],[3,'I'],[1,'N'],[4,'E'],[5,'S']];
const PATH_B:[number,Land][]=[[0,'N'],[1,'I'],[2,'S'],[3,'I'],[6,'E'],[4,'N']];
const PATH_C:[number,Land][]=[[0,'N'],[1,'I'],[2,'S'],[3,'I'],[6,'E'],[4,'N'],[7,'E'],[5,'S']];
const lerp=(a:number,b:number,u:number)=>a+(b-a)*u;
const along=(pts:[number,number][],u:number):[number,number]=>{const seg:number[]=[];let tot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);tot+=d;}
 let r=u*tot;for(let i=0;i<seg.length;i++){if(r<=seg[i]||i===seg.length-1){const v=seg[i]?cl(r/seg[i]):1;return [lerp(pts[i][0],pts[i+1][0],v),lerp(pts[i][1],pts[i+1][1],v)];}r-=seg[i];}return pts[pts.length-1];};
const legPts=(from:Land,b:number,to:Land):[number,number][]=>{const [e1,e2]=ends(b,from);return [ANC[from],e1,e2,ANC[to]];};
// Walk-Zustand: Position, benutzte Brücken, Spur
const walk=(t:number,start:Land,path:[number,Land][],times:number[])=>{let pos:[number,number]=ANC[start];let cur=start;const used:number[]=[];const trail:[number,number][][]=[];let moving=false;
 path.forEach(([b,to],k)=>{const a=times[k]-.6,e=times[k]+.55;const pts=legPts(cur,b,to);
  if(t>=e){used.push(b);trail.push(pts);pos=ANC[to];}
  else if(t>a){const u=eio((t-a)/(e-a));pos=along(pts,u);moving=true;trail.push([...Array(21)].map((_,j)=>along(pts,u*j/20)));if(u>.5)used.push(b);}
  if(t>=e)cur=to;});
 return {pos,used,trail,moving,count:used.length};};
const Bridge:React.FC<{b:number;st:'n'|'ok'|'bad'|'hi';p?:number;lab:number}>=({b,st,p=1,lab})=>{const [x,y,v,l]=BR[b];const w=62;
 const col=st==='ok'?'#7cc36a':st==='bad'?'#e4572e':st==='hi'?Y:'#c08a4a';
 return <g transform={`translate(${x} ${y}) rotate(${v?0:90}) scale(${p})`}>
  <rect x={-w/2-6} y={-l/2} width={w+12} height={l} rx={10} fill="#000" opacity={.22} transform="translate(6 8)"/>
  <rect x={-w/2} y={-l/2} width={w} height={l} rx={8} fill={col} stroke={INK} strokeWidth={6}/>
  {[...Array(Math.floor(l/22))].map((_,i)=><line key={i} x1={-w/2+4} x2={w/2-4} y1={-l/2+16+i*22} y2={-l/2+16+i*22} stroke={INK} strokeWidth={3} opacity={.45}/>)}
  <line x1={-w/2-8} x2={-w/2-8} y1={-l/2+6} y2={l/2-6} stroke={INK} strokeWidth={6} strokeLinecap="round"/><line x1={w/2+8} x2={w/2+8} y1={-l/2+6} y2={l/2-6} stroke={INK} strokeWidth={6} strokeLinecap="round"/>
  <g transform={`rotate(${v?0:-90})`}><circle r={24} fill="#fff" stroke={INK} strokeWidth={5}/><text y={11} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={INK}>{lab}</text></g>
 </g>;};
const House=({x,y,c,r}:{x:number;y:number;c:string;r:string})=><g transform={`translate(${x} ${y})`}><rect x={-28} y={-30} width={56} height={46} fill={c} stroke={INK} strokeWidth={5}/><path d="M-36 -28 L0 -62 L36 -28Z" fill={r} stroke={INK} strokeWidth={5} strokeLinejoin="round"/><rect x={-8} y={-6} width={16} height={22} fill="#7a4a26" stroke={INK} strokeWidth={3}/></g>;
const Tree=({x,y,s=1}:{x:number;y:number;s?:number})=><g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-6} y={-6} width={12} height={22} fill="#7a4a26" stroke={INK} strokeWidth={3}/><circle cy={-22} r={26} fill="#3f9a4a" stroke={INK} strokeWidth={5}/><circle cx={-8} cy={-30} r={8} fill="#6cc46f"/></g>;
const badge=(x:number,y:number,n:number,odd:boolean,p:number)=><g transform={`translate(${x} ${y}) scale(${p})`}><circle r={46} fill={odd?R:'#2f9e44'} stroke={INK} strokeWidth={7}/><text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={62} fill="#fff">{n}</text></g>;
const Koenigsberg:React.FC<{lang:'de'}>=({lang})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
 const WS=(k:number)=>(X.W as any).words.filter((w:any)=>w.s>=S[k].a-.01&&w.e<=S[k].b+.01).map((w:any)=>w.s);
 const ta=WS(3),tb=WS(6),tc=WS(24),t16=WS(16);
 // Phase
 let W:any=null,start:Land='N',maxB=7,phase='';
 if(t>=s(2)&&t<s(5)){W=walk(t,'N',PATH_A,ta);start='N';phase='A';}
 else if(t>=s(5)&&t<s(8)){W=walk(t,'I',PATH_B,tb);start='I';phase='B';}
 else if(t>=s(23)){W=walk(t,'I',PATH_C,tc);start='I';phase='C';maxB=8;}
 const showB8=t>=s(23);
 const left=phase==='A'&&t>=s(4)?6:phase==='B'&&t>=s(7)?5:-1;
 const st=(b:number):'n'|'ok'|'bad'|'hi'=>{if(b===left)return 'bad';if(W&&W.used.includes(b))return 'ok';
  if(t>=s(18)&&t<s(20)&&(b===4||b===5))return 'hi';if(t>=s(19)&&t<s(20)&&b===6)return 'bad';return 'n';};
 // Brandt-Position außerhalb der Wege
 let bp:[number,number]|null=W?W.pos:null;let mv=W?W.moving:false;
 if(t>=s(18)&&t<s(20)){ // Demo: rein über 5, raus über 6
  const a=s(18)+.3,b=s(19)+.2;if(t<b){const u=eio((t-a)/1.4);bp=along(legPts('N',4,'E'),u);mv=u>0&&u<1;}else{const u=eio((t-b)/1.4);bp=along(legPts('E',5,'S'),u);mv=u>0&&u<1;}}
 const shake=t>=s(14)&&t<s(14)+.5?Math.sin(t*60)*7*(1-(t-s(14))/.5):0;
 const deg:Record<Land,number>=showB8?{N:4,S:3,E:4,I:5}:{N:3,S:3,E:3,I:5};
 const badgeT:Record<Land,number>={N:t16[1],S:t16[3],E:t16[5],I:t16[9]};
 const showBadges=t>=s(16)&&t<s(18)||t>=s(20)&&t<s(25);
 const wob=Math.sin(t*2)*4;
 return <AbsoluteFill style={{background:'#cfe9f5'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <linearGradient id="ksky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd3f4"/><stop offset="1" stopColor="#e8f6fb"/></linearGradient>
    <linearGradient id="kwat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4aa3e0"/><stop offset="1" stopColor="#2f7fc4"/></linearGradient>
    <linearGradient id="kgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9bd36a"/><stop offset="1" stopColor="#7bbf52"/></linearGradient>
   </defs>
   <g transform={`translate(${shake} 0) ${cam(t,dur,s(14),540,950)}`}>
    <rect width={1080} height={1920} fill="url(#ksky)"/>
    {[[150,160],[820,120],[520,230]].map(([x,y],i)=><g key={'c'+i} transform={`translate(${x+Math.sin(t*.3+i)*12} ${y})`} opacity={.9}><ellipse rx={80} ry={30} fill="#fff"/><ellipse cx={-40} cy={-14} rx={40} ry={26} fill="#fff"/><ellipse cx={30} cy={-20} rx={46} ry={30} fill="#fff"/></g>)}
    <g transform="translate(540 950) scale(1.22) translate(-560 -950)">
    {/* Karte */}
    <rect x={-20} y={700} width={1120} height={500} fill="url(#kwat)"/>
    {[...Array(14)].map((_,i)=>{const x=((i*157)%1000)+40,y=740+((i*97)%420);return <path key={'w'+i} d={`M${x} ${y} q14 -10 28 0 q14 10 28 0`} stroke="#bfe3ff" strokeWidth={4} fill="none" opacity={.7}/>;})}
    <path d="M-20 440 L1100 440 L1100 712 Q960 740 800 716 Q640 694 480 722 Q300 748 140 718 Q60 706 -20 722Z" fill="url(#kgr)" stroke={INK} strokeWidth={7}/>
    <path d="M-20 1960 L1100 1960 L1100 1180 Q960 1158 800 1182 Q640 1204 480 1176 Q300 1152 140 1182 Q60 1196 -20 1178Z" fill="url(#kgr)" stroke={INK} strokeWidth={7}/>
    <ellipse cx={330} cy={955} rx={192} ry={118} fill="url(#kgr)" stroke={INK} strokeWidth={7}/>
    <path d="M1100 830 L700 828 Q648 830 646 900 L646 1010 Q648 1080 700 1082 L1100 1084Z" fill="url(#kgr)" stroke={INK} strokeWidth={7}/>
    {/* Deko: Häuser, Bäume, Dom */}
    <House x={110} y={560} c="#f4d6a0" r="#d9534f"/><House x={680} y={600} c="#fff1d6" r="#3a6fd8"/><House x={980} y={560} c="#ffd7c2" r="#2a9d8f"/>
    <House x={120} y={1290} c="#fff1d6" r="#e4572e"/><House x={720} y={1300} c="#f4d6a0" r="#8e6bbf"/><House x={990} y={1330} c="#ffd7c2" r="#3a6fd8"/>
    <Tree x={330} y={540} s={.9}/><Tree x={880} y={660} s={.8}/><Tree x={340} y={1360} s={.9}/><Tree x={980} y={1000}/><Tree x={760} y={900} s={.8}/>
    <g transform="translate(330 960)"><rect x={-44} y={-40} width={88} height={60} fill="#e9d8c4" stroke={INK} strokeWidth={5}/><rect x={-18} y={-100} width={36} height={62} fill="#e9d8c4" stroke={INK} strokeWidth={5}/><path d="M-24 -100 L0 -140 L24 -100Z" fill="#2a9d8f" stroke={INK} strokeWidth={5}/><path d="M-52 -40 L0 -66 L52 -40Z" fill="#c0392b" stroke={INK} strokeWidth={5}/><rect x={-8} y={-4} width={16} height={24} fill="#7a4a26" stroke={INK} strokeWidth={3}/></g>
    {/* Brücken */}
    {[0,1,2,3,4,5,6].map(b=><Bridge key={'b'+b} b={b} st={st(b)} lab={b+1} p={st(b)==='bad'?1+.06*Math.sin(t*10):1}/>)}
    {showB8&&<Bridge b={7} st={st(7)} lab={8} p={PB(t,s(23),.4)}/>}
    {showB8&&t<s(24)&&<g opacity={PB(t,s(23)+.2,.3)}>{tag(715,690,X.neu,Y,N,30)}</g>}
    {/* Spur */}
    {W&&W.trail.map((pts:[number,number][],i:number)=><polyline key={'tr'+i} points={pts.map(p=>p.join(',')).join(' ')} fill="none" stroke={R} strokeWidth={9} strokeDasharray="4 18" strokeLinecap="round" opacity={.85}/>)}
    {/* Ufer-Zahlen */}
    {showBadges&&(['N','S','E','I'] as Land[]).map(l=>{const [x,y]=ANC[l];const a=t>=s(20)?s(20):badgeT[l];if(t<a)return null;const odd=deg[l]%2===1;
      const pulse=t>=s(17)&&t<s(18)&&odd?1+.08*Math.sin(t*12):1;return <g key={'bd'+l}>{badge(l==='I'?330:l==='E'?720:l==='N'?470:300,l==='N'?640:l==='S'?1300:l==='I'?1022:1010,deg[l],odd,PB(t,a,.35)*pulse)}</g>;})}
    {/* Rein/Raus-Demo */}
    {t>=s(18)+.4&&t<s(20)&&<g opacity={PB(t,s(18)+.4,.3)}>{tag(760,690,X.rein,'#2f9e44','#fff',30)}</g>}
    {t>=s(19)+.3&&t<s(20)&&<g opacity={PB(t,s(19)+.3,.3)}>{tag(760,1215,X.raus,'#2f9e44','#fff',30)}{tag(585,870,'?',R,'#fff',34)}</g>}
    {/* Brandt */}
    {bp&&<g transform={`translate(${bp[0]} ${bp[1]+10}) scale(.4) translate(${-bp[0]} ${-bp[1]-10})`}><Hiker x={bp[0]} y={bp[1]+10} jacket="#2f5fd0" jacketD="#1f3f94" hat="brandt" glasses step={mv?Math.sin(t*16)*.6:0} face={0}/></g>}
   </g></g>
   {vign}
   {/* Zähler */}
   {W&&((phase==='A'&&t<s(4))||(phase==='B'&&t<s(7))||(phase==='C'&&t<tc[7]+.55))&&<g>{tag(540,300,`${W.count} / ${maxB}`,W.count===maxB?'#2f9e44':C,W.count===maxB?'#fff':N,64)}</g>}
   {t<s(10)&&!(t>=s(3)&&t<s(4))&&!(t>=s(6)&&t<s(7))&&cards(t,S,X.cards,[0,8])}
   {t>=s(15)&&t<s(23)&&cards(t,S,X.cards,[])}
   {t>=s(23)&&t<s(24)&&cards(t,S,X.cards,[23])}
   {t>=s(25)&&t<s(26)&&cards(t,S,X.cards,[])}
   {countdown(t,S,[10,11,12])}
   {stamp(t,s(13),Math.max(.9,s(14)-s(13)),X.sol)}
   {t>=s(14)&&t<s(15)&&(()=>{const p=PB(t,s(14),.3);const w=X.imp.length*58+110;return <g transform={`translate(540 300) rotate(-6) scale(${p})`}><rect x={-w/2} y={-95} width={w} height={190} rx={26} fill={C} stroke={R} strokeWidth={16}/><text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={96} fill={R}>{X.imp}</text></g>;})()}
   {flash(t,s(14))}
   {phase==='C'&&W&&W.count===8&&t>=tc[7]+.55&&t<s(25)&&stamp(t,tc[7]+.55,s(25)-tc[7]-.55,X.ok,640,100)}
   {t>=s(26)&&(()=>{const p=PB(t,s(26),.35);return <g transform={`translate(540 320) scale(${p})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/>{tag(0,150,X.heart,C,N,52)}</g>;})()}
  </svg>
 </AbsoluteFill>;
};
export const KB:React.FC<{lang:'de'}>=({lang})=><Koenigsberg lang={lang}/>;
