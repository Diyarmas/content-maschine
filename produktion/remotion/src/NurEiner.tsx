import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot} from 'remotion';
import {Y,R,C,cl,eio,PB,FONT,stamp,tag,flash} from './kit';
import TT from './ne_t.json';
// „Nur einer lebt“ (Viral-Research 20.12., Idee 2): 4×4 Pinguine, alle eingefroren, nur C3 atmet + blinzelt.
// Zeiten je Sprache aus ne_t.json: cd = Countdown-Start (8 s), sol = Lösung, s1 = Erklärung, s2 = CTA, end = Videoende.
const INK='#1d2540';
const L:any={
 de:{t1:'NUR EINER LEBT!',t2:'FINDEST DU IHN?',cm:'SCHREIB DIE KOORDINATE 👇',up:'ZEIT!',why:'ER ATMET & BLINZELT 👀',cta:'TIPPE DOPPELT, WENN DU IHN HATTEST 🔥'},
 en:{t1:'ONLY ONE IS ALIVE!',t2:'CAN YOU FIND HIM?',cm:'COMMENT THE COORDINATE 👇',up:"TIME'S UP!",why:"HE'S BREATHING & BLINKING 👀",cta:'DOUBLE TAP IF YOU GOT HIM 🔥'},
 es:{t1:'¡SOLO UNO ESTÁ VIVO!',t2:'¿LO ENCUENTRAS?',cm:'ESCRIBE LA COORDENADA 👇',up:'¡TIEMPO!',why:'RESPIRA Y PARPADEA 👀',cta:'TOCA DOS VECES SI LO ENCONTRASTE 🔥'},
 pt:{t1:'SÓ UM ESTÁ VIVO!',t2:'CONSEGUES ENCONTRÁ-LO?',cm:'ESCREVE A COORDENADA 👇',up:'ACABOU O TEMPO!',why:'RESPIRA E PISCA 👀',cta:'TOCA DUAS VEZES SE O ENCONTRASTE 🔥'},
 fr:{t1:'UN SEUL EST VIVANT\u00a0!',t2:'TU LE TROUVES\u00a0?',cm:'ÉCRIS LA COORDONNÉE 👇',up:'TEMPS ÉCOULÉ\u00a0!',why:'IL RESPIRE ET CLIGNE DES YEUX 👀',cta:"TAPE DEUX FOIS SI TU L'AS TROUVÉ 🔥"}};
const COLS=4,ROWS=4,X0=232,DX=205,Y0=905,DY=238;const TC=2,TR=2;// Lösung C3
const pos=(c:number,r:number):[number,number]=>[X0+c*DX,Y0+r*DY];
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const SC=['#e4572e','#2a9d8f','#8e7dbe','#f4a261'];
const txt=(x:number,y:number,s:string,size:number,fill:string,op=1,stroke=14)=><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} stroke={INK} strokeWidth={stroke} paintOrder="stroke" opacity={op}>{s}</text>;
const fit=(s:string,max:number,w=1000)=>Math.min(max,w/(s.length*.6));
// Pinguin: Füße auf (x,y), ~200 px hoch. br = Atem-Phase (0..1 Amplitude), bl = Lid zu (0..1), fl = Flügelschlag
const Peng=({x,y,col,br,bl,fl,sc}:{x:number;y:number;col:string;br:number;bl:number;fl:number;sc:number})=>{
 const sy=1+.042*br,sx=1+.016*br;const eyeRy=11*(1-bl*.92);
 return <g transform={`translate(${x} ${y}) scale(${sc})`}>
  <ellipse cx={4} cy={2} rx={64} ry={14} fill="#0b2a44" opacity={.28}/>
  <ellipse cx={-22} cy={-4} rx={22} ry={9} fill="#f08a24" stroke={INK} strokeWidth={4}/>
  <ellipse cx={22} cy={-4} rx={22} ry={9} fill="#f08a24" stroke={INK} strokeWidth={4}/>
  <g transform={`scale(${sx} ${sy})`}>
   <g transform={`translate(-54 -98) rotate(${18+fl*40})`}><ellipse cx={0} cy={22} rx={15} ry={46} fill="#24324f" stroke={INK} strokeWidth={4}/></g>
   <g transform={`translate(54 -98) rotate(${-18-fl*40})`}><ellipse cx={0} cy={22} rx={15} ry={46} fill="#24324f" stroke={INK} strokeWidth={4}/></g>
   <ellipse cx={0} cy={-92} rx={60} ry={86} fill="#24324f" stroke={INK} strokeWidth={5}/>
   <ellipse cx={0} cy={-72} rx={41} ry={62} fill="#fbfaf5"/>
   <ellipse cx={0} cy={-150} rx={38} ry={24} fill="#fbfaf5"/>
   {[-15,15].map(e=><g key={e}><ellipse cx={e} cy={-152} rx={10} ry={Math.max(1.2,eyeRy)} fill="#fff" stroke={INK} strokeWidth={3}/>{bl<.6&&<circle cx={e+2} cy={-151} r={5} fill={INK}/>}</g>)}
   <path d="M-11 -138 L11 -138 L0 -124Z" fill="#f08a24" stroke={INK} strokeWidth={3} strokeLinejoin="round"/>
   <path d="M-50 -116 Q0 -100 50 -116 L48 -100 Q0 -86 -48 -100Z" fill={col} stroke={INK} strokeWidth={4}/>
   <path d="M26 -104 L40 -62 L22 -64 L16 -100Z" fill={col} stroke={INK} strokeWidth={4} strokeLinejoin="round"/>
  </g>
 </g>;};
const NE:React.FC<{lang:string}>=({lang})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],T=(TT as any)[lang];
 const tu=T.cd+8;const solved=t>=T.sol;
 const left=Math.max(1,Math.ceil(8-(t-T.cd)));const timer=t>=T.cd-.2&&t<tu+.1;
 const blinks=[T.cd+1.9,T.cd+4.6,T.cd+6.8,T.s1+.15,T.s1+1.1];
 const blinkAt=(tt:number)=>Math.max(0,...blinks.map(b=>{const u=(tt-b)/.22;return u>0&&u<1?Math.sin(u*Math.PI):0;}));
 const z=1+.04*eio(t/T.end)+(solved?.06*Math.exp(-(t-T.sol)*2.2):0);const cam=`translate(540 1180) scale(${z}) translate(-540 -1180)`;
 return <AbsoluteFill style={{background:'#cfe6f5'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f3b63"/><stop offset=".33" stopColor="#5b86b8"/><stop offset=".36" stopColor="#e9f4fb"/><stop offset="1" stopColor="#bcd9ee"/></linearGradient>
   </defs>
   <rect width={1080} height={1920} fill="url(#sky)"/>
   <g transform={cam}>
    {/* Eisberge am Horizont */}
    <path d="M0 700 L120 560 L210 640 L330 520 L470 690 L600 580 L720 660 L860 540 L1000 650 L1080 600 L1080 700Z" fill="#dcecf7" stroke="#9cc3df" strokeWidth={4}/>
    <rect y={690} width={1080} height={1230} fill="#eef6fb"/>
    {[...Array(9)].map((_,i)=><ellipse key={'s'+i} cx={rnd(i+5)*1080} cy={760+rnd(i+9)*1100} rx={90+rnd(i)*80} ry={10} fill="#cfe2f0" opacity={.7}/>)}
    {[...Array(ROWS)].map((_,r)=>[...Array(COLS)].map((_,c)=>{const i=r*COLS+c;const [x,y]=pos(c,r);const isT=i===TR*COLS+TC;const dim=solved&&!isT;
      const pop=PB(t,.05+i*.025,.35);
      const br=isT?(Math.sin(t*2*Math.PI/1.7)*.5+.5)*(solved?1.6:1):0;
      const bl=isT?blinkAt(t):0;const fl=isT&&solved?Math.max(0,Math.sin((t-T.sol)*9))*cl((T.sol+1.6-t)/1.6):0;
      return <g key={'p'+i} opacity={dim?.3:1}>
       {isT&&solved&&<ellipse cx={x} cy={y-112} rx={112+4*Math.sin(t*8)} ry={142+4*Math.sin(t*8)} fill="none" stroke={Y} strokeWidth={10}/>}
       <Peng x={x} y={y} col={SC[(c+r)%4]} br={br} bl={bl} fl={fl} sc={pop*(isT&&solved?1.25:1.06)}/></g>;}))}
    {[...Array(COLS)].map((_,c)=>{const [x]=pos(c,0);const hl=solved&&c===TC;return <g key={'ca'+c}>{txt(x,Y0-252,'ABCD'[c],hl?70:56,hl?Y:'#fff',1,10)}</g>;})}
    {[...Array(ROWS)].map((_,r)=>{const [,y]=pos(0,r);const hl=solved&&r===TR;return <g key={'ra'+r}>{txt(X0-158,y-70,String(r+1),hl?70:56,hl?Y:'#fff',1,10)}</g>;})}
    {solved&&(()=>{const [x,y]=pos(TC,TR);return <g transform={`translate(${x} ${y-290}) scale(${PB(t,T.sol,.35)})`}>{tag(0,0,'C3',Y,INK,52)}</g>;})()}
   </g>
   {/* Schneefall */}
   {[...Array(70)].map((_,i)=>{const sp=40+rnd(i+20)*50;const x=(rnd(i+30)*1080+Math.sin(t*.9+i)*24)%1080;const y=((rnd(i+40)*1920+t*sp)%1980)-30;return <circle key={'f'+i} cx={x} cy={y} r={2.5+rnd(i+60)*4} fill="#fff" opacity={.85}/>;})}
   {/* Titel */}
   {!(t>=tu&&t<T.sol)&&<g transform={`translate(540 230) scale(${PB(t,0,.35)})`}>{txt(0,0,X.t1,fit(X.t1,96),'#fff',1,16)}{txt(0,100,X.t2,fit(X.t2,92),Y,1,16)}</g>}
   {timer&&(()=>{const u=cl((t-T.cd)/8);const circ=2*Math.PI*48;return <g transform={`translate(540 470) scale(${PB(t,T.cd-.2,.3)})`}><circle r={62} fill={C} stroke={INK} strokeWidth={7}/><circle r={48} fill="none" stroke={left<=3?R:Y} strokeWidth={12} strokeDasharray={`${circ*(1-u)} ${circ}`} transform="rotate(-90)" strokeLinecap="round"/>{txt(0,22,String(left),64,left<=3?R:INK,1,0)}</g>;})()}
   {t>=T.cd&&t<tu&&txt(540,1790,X.cm,fit(X.cm,58,980),'#fff',cl((t-T.cd)/.3),12)}
   {stamp(t,tu,T.sol-tu+.15,X.up,700,96)}
   {flash(t,T.sol)}
   {t>=T.s1&&t<T.s2&&<g transform={`translate(540 1790) scale(${PB(t,T.s1,.3)})`}>{txt(0,0,X.why,fit(X.why,58,1000),'#fff',1,12)}</g>}
   {t>=T.s2&&<g transform={`translate(540 1780) scale(${PB(t,T.s2,.35)*(.97+.03*Math.sin(t*6))})`}><rect x={-500} y={-62} width={1000} height={124} rx={62} fill={Y} stroke={INK} strokeWidth={8}/>{txt(0,18,X.cta,fit(X.cta,50,930),INK,1,0)}</g>}
  </svg>
 </AbsoluteFill>;
};
const Root:React.FC=()=><>{['de','en','es','pt','fr'].map(l=><Composition key={l} id={'NE'+l.toUpperCase()} component={NE as any} durationInFrames={Math.round((TT as any)[l].end*30)} fps={30} width={1080} height={1920} defaultProps={{lang:l}}/>)}</>;
registerRoot(Root);
