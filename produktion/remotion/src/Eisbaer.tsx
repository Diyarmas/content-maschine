import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,cam,flash,vign} from './kit';
import {Hiker} from './BrueckeArt';
import WD from './w_eb_de.json'; import WE from './w_eb_en.json'; import WS from './w_eb_es.json'; import WP from './w_eb_pt.json'; import WF from './w_eb_fr.json';
// NEUAUFLAGE Bär/Jäger als Polarforscher. 1 km Süd, 1 km Ost, 1 km Nord -> wieder am Zelt -> nur am Nordpol -> Eisbär -> WEISS.
// 23 Sätze: 0 Frage · 1 los · 2 Süd · 3 Ost · 4 Nord · 5 wieder am Zelt · 6 Bär · 7 Farbe? · 8 Kommentare · 9-11 Countdown · 12 Lösung: · 13 Weiß
// 14 nur ein Ort · 15 Nordpol · 16 jeder Weg Süden · 17 Ost = Bogen · 18 Nord zurück · 19 nur Eisbären · 20 Hattest du · 21 Button · 22 Emoji
const L:any={
 de:{W:WD,nm:'NOAH',dirs:['1 KM SÜD','1 KM OST','1 KM NORD'],pole:'NORDPOL',ans:'WEISS!',bear:'EISBÄR',sol:'LÖSUNG',
  cards:{0:['WELCHE FARBE','HAT DER BÄR?'],1:['NOAH GEHT LOS'],5:['WIEDER AM','ZELT?!'],6:['EIN BÄR','AM ZELT!'],7:['WELCHE','FARBE?'],8:['FARBE IN DIE','KOMMENTARE!'],14:['DAS KLAPPT NUR','AN EINEM ORT'],16:['JEDER WEG','FÜHRT NACH SÜDEN'],17:['OSTEN = BOGEN','UM DEN POL'],18:['NORDEN = ZURÜCK','ZUM ZELT'],19:['NUR EISBÄREN!'],20:['HATTEST DU ES?']}},
 en:{W:WE,nm:'LEO',dirs:['1 KM SOUTH','1 KM EAST','1 KM NORTH'],pole:'NORTH POLE',ans:'WHITE!',bear:'POLAR BEAR',sol:'ANSWER',
  cards:{0:['WHAT COLOR','IS THE BEAR?'],1:['LEO SETS OFF'],5:['BACK AT','THE TENT?!'],6:['A BEAR','AT THE TENT!'],7:['WHAT','COLOR?'],8:['COMMENT','THE COLOR!'],14:['ONLY WORKS','IN ONE PLACE'],16:['EVERY WAY','LEADS SOUTH'],17:['EAST = ARC','AROUND THE POLE'],18:['NORTH = BACK','TO THE TENT'],19:['ONLY POLAR BEARS!'],20:['DID YOU GET IT?']}},
 es:{W:WS,nm:'MATEO',dirs:['1 KM SUR','1 KM ESTE','1 KM NORTE'],pole:'POLO NORTE',ans:'¡BLANCO!',bear:'OSO POLAR',sol:'SOLUCIÓN',
  cards:{0:['¿DE QUÉ COLOR','ES EL OSO?'],1:['MATEO SE VA'],5:['¿OTRA VEZ EN','LA TIENDA?!'],6:['¡UN OSO EN','LA TIENDA!'],7:['¿DE QUÉ','COLOR?'],8:['¡ESCRIBE','EL COLOR!'],14:['SOLO FUNCIONA','EN UN LUGAR'],16:['TODO CAMINO','VA AL SUR'],17:['ESTE = ARCO','ALREDEDOR DEL POLO'],18:['NORTE = VUELTA','A LA TIENDA'],19:['¡SOLO OSOS','POLARES!'],20:['¿LO SABÍAS?']}},
 pt:{W:WP,nm:'BRUNO',dirs:['1 KM SUL','1 KM LESTE','1 KM NORTE'],pole:'POLO NORTE',ans:'BRANCO!',bear:'URSO POLAR',sol:'SOLUÇÃO',
  cards:{0:['DE QUE COR','É O URSO?'],1:['O BRUNO PARTE'],5:['OUTRA VEZ','NA TENDA?!'],6:['UM URSO','NA TENDA!'],7:['DE QUE','COR?'],8:['ESCREVE','A COR!'],14:['SÓ FUNCIONA','NUM SÍTIO'],16:['TODOS OS CAMINHOS','VÃO PARA SUL'],17:['LESTE = ARCO','À VOLTA DO POLO'],18:['NORTE = VOLTA','À TENDA'],19:['SÓ URSOS','POLARES!'],20:['ACERTASTE?']}},
 fr:{W:WF,nm:'LOUIS',dirs:['1 KM SUD','1 KM EST','1 KM NORD'],pole:'PÔLE NORD',ans:'BLANC !',bear:'OURS POLAIRE',sol:'SOLUTION',
  cards:{0:['DE QUELLE COULEUR',"EST L'OURS ?"],1:['LOUIS PART'],5:['DE RETOUR À','LA TENTE ?!'],6:['UN OURS','À LA TENTE !'],7:['QUELLE','COULEUR ?'],8:['ÉCRIS LA','COULEUR !'],14:["ÇA MARCHE QU'À",'UN SEUL ENDROIT'],16:['TOUT CHEMIN','MÈNE AU SUD'],17:['EST = ARC','AUTOUR DU PÔLE'],18:['NORD = RETOUR','À LA TENTE'],19:['QUE DES OURS','POLAIRES !'],20:["TU L'AVAIS ?"]}},
};
const EMO:any={de:'GEDRÜCKT HALTEN → EMOJI',en:'PRESS & HOLD → EMOJI',es:'MANTÉN PULSADO → EMOJI',pt:'SEGURA → EMOJI',fr:'RESTE APPUYÉ → EMOJI'};
const GY=1340;
const NOAH={jacket:'#f28c28',jacketD:'#c46a12',hat:'beanie' as const,hatC:'#1d3557',hair:'#5a3a22',skin:'#f1c7a3',glasses:true};
const big=(t:number,a:number,txt:string,bg:string,fg:string,rot=-5)=>{const p=PB(t,a,.35);const sz=Math.min(110,860/(txt.length*.6));const w=txt.length*sz*.6+140;
 return <g transform={`translate(540 300) rotate(${rot}) scale(${p})`}><rect x={-w/2+8} y={-92} width={w} height={200} rx={28} fill="#000" opacity={.3}/><rect x={-w/2} y={-100} width={w} height={200} rx={28} fill={bg} stroke={N} strokeWidth={12}/><text y={sz*.36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={sz} fill={fg}>{txt}</text></g>;};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:490,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
// Bär (schaut nach links), Füße bei y
const Bear=({x,y,white,sc=1,chew=0}:{x:number;y:number;white:number;sc?:number;chew?:number})=>{const c0=[43,47,69],c1=[244,246,251];const mix=c0.map((v,i)=>Math.round(v+(c1[i]-v)*white));const fc=`rgb(${mix.join(',')})`;
 const sh=white>.5?'#c9d6e6':'#1b1e30';
 return <g transform={`translate(${x} ${y}) scale(${sc})`}>
  <ellipse cx={0} cy={4} rx={150} ry={16} fill="#000" opacity={.18}/>
  {[[-80,0],[-40,0],[50,0],[90,0]].map(([lx],i)=><rect key={i} x={lx-20} y={-70} width={40} height={72} rx={16} fill={fc} stroke={N} strokeWidth={6}/>)}
  <ellipse cx={10} cy={-95} rx={130} ry={72} fill={fc} stroke={N} strokeWidth={7}/>
  <path d="M60 -150 Q100 -120 110 -80" stroke={sh} strokeWidth={14} opacity={.35} fill="none" strokeLinecap="round"/>
  <g transform={`translate(-120 ${-120+chew*4})`}>
   <circle cx={-6} cy={-50} r={15} fill={fc} stroke={N} strokeWidth={6}/><circle cx={40} cy={-52} r={15} fill={fc} stroke={N} strokeWidth={6}/>
   <ellipse cx={14} cy={-8} rx={54} ry={48} fill={fc} stroke={N} strokeWidth={7}/>
   <ellipse cx={-30} cy={8} rx={30} ry={22} fill={fc} stroke={N} strokeWidth={6}/>
   <ellipse cx={-50} cy={0} rx={10} ry={8} fill={N}/>
   <circle cx={8} cy={-18} r={6} fill={white>.5?N:'#fff'}/>
  </g>
 </g>;};
const Eisbaer:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  // Noah: steht am Zelt, geht in Satz 1 nach links raus, kommt in Satz 5 von rechts zurück
  let nx=400,ndir=1,nwalk=false,nop=1;
  if(t>=s(1)&&t<s(5)){const u=cl((t-s(1))/1.6);nx=400-560*eio(u);ndir=-1;nwalk=u<1;}
  if(t>=s(5)){const u=cl((t-s(5))/1.4);nx=s(5)<=t?(u<1?-160+560*eio(u):400):400;ndir=1;nwalk=u<1;}
  const bearOn=t>=s(6);const bearIn=PB(t,s(6),.5);const white=t>=s(13)?eio(cl((t-s(13))/.6)):0;
  const mapOn=t>=s(2)&&t<s(7)+.2;const mp=PB(t,s(2),.35);
  const seg=(k:number)=>t<s(k)?0:eio(cl((t-s(k))/Math.max(.6,e(k)-s(k))));
  const g1=seg(2),g2=seg(3),g3=seg(4);
  const MT=[440,800],MA=[440,960],MB=[600,960],MC=[600,800];
  const head=g3>0?[MB[0],MB[1]-160*g3]:g2>0?[MA[0]+160*g2,MA[1]]:[MT[0],MT[1]+160*g1];
  const globeOn=t>=s(14)&&t<s(20);const gp=PB(t,s(14),.4);
  const P=[540,770],RX=160,RY=52,RC=[540,820];const ang=(d:number)=>[RC[0]+RX*Math.cos(d*Math.PI/180),RC[1]+RY*Math.sin(d*Math.PI/180)];
  const A=ang(155),Bp=ang(25);
  const h1=seg(16),h2=seg(17),h3=seg(18);
  const arcPts=(u:number)=>{const n=24,pts:number[][]=[];for(let i=0;i<=n*u;i++){pts.push(ang(155-130*(i/n)));}return pts;};
  const arc=arcPts(h2);
  const gHead=h3>0?[Bp[0]+(P[0]-Bp[0])*h3,Bp[1]+(P[1]-Bp[1])*h3]:h2>0?arc[arc.length-1]:[P[0]+(A[0]-P[0])*h1,P[1]+(A[1]-P[1])*h1];
  const snow=[...Array(50)].map((_,i)=>{const sp=30+(i%5)*10;const x=((i*137)%1080)+Math.sin(t*1.1+i)*14;const y=((i*211)+t*sp)%1940-20;return <circle key={'sn'+i} cx={x} cy={y} r={i%4?3:4.5} fill="#fff" opacity={.8}/>;});
  return <AbsoluteFill style={{background:'#9fd3f0'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <linearGradient id="esky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f8fc9"/><stop offset=".6" stopColor="#9fd3f0"/><stop offset="1" stopColor="#e6f5ff"/></linearGradient>
     <linearGradient id="esnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset="1" stopColor="#d3e5f5"/></linearGradient>
     <radialGradient id="esun" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff3c4" stopOpacity=".9"/><stop offset="1" stopColor="#fff3c4" stopOpacity="0"/></radialGradient>
     <linearGradient id="esea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3d8fd1"/><stop offset="1" stopColor="#1f5fa3"/></linearGradient>
    </defs>
    <g transform={cam(t,dur,s(12),540,1200)}>
     <rect width={1080} height={1920} fill="url(#esky)"/>
     <circle cx={820} cy={760} r={190} fill="url(#esun)"/><circle cx={820} cy={760} r={60} fill="#fff6d6"/>
     {/* Polarlicht */}
     <path d={`M-20 ${260+Math.sin(t)*10} Q270 ${180+Math.sin(t*1.3)*14} 540 ${250} T1100 ${200+Math.sin(t*.8)*12}`} stroke="#7cf2c4" strokeWidth={46} opacity={.25} fill="none" strokeLinecap="round"/>
     {/* Eisberge */}
     <path d="M-20 1060 L90 900 L170 980 L290 850 L400 990 L520 900 L640 1000 L760 880 L880 990 L980 910 L1100 1000 L1100 1080 L-20 1080Z" fill="#cfe6f7" stroke={N} strokeWidth={6} strokeLinejoin="round"/>
     <path d="M90 900 L120 960 L150 950 M290 850 L320 930 L350 920 M760 880 L790 950 L820 940" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round"/>
     <path d="M-20 1060 Q300 1020 540 1050 Q800 1080 1100 1040 L1100 1920 L-20 1920Z" fill="url(#esnow)" stroke={N} strokeWidth={6}/>
     {[[160,1180,90],[820,1200,120],[300,1520,140],[760,1560,110]].map(([x,y,w],i)=><ellipse key={i} cx={x} cy={y} rx={w} ry={14} fill="#b9d3ea" opacity={.6}/>)}
     {/* Zelt */}
     <g transform={`translate(560 ${GY})`}>
      <ellipse cx={0} cy={6} rx={170} ry={18} fill="#000" opacity={.15}/>
      <path d="M-150 0 L0 -230 L150 0Z" fill="#e63946" stroke={N} strokeWidth={8} strokeLinejoin="round"/>
      <path d="M0 -230 L-40 0 L40 0Z" fill="#8f1d2a" stroke={N} strokeWidth={6} strokeLinejoin="round"/>
      <line x1={0} y1={-230} x2={0} y2={-280} stroke={N} strokeWidth={6}/><path d="M0 -280 L46 -266 L0 -252Z" fill={Y} stroke={N} strokeWidth={4}/>
      {/* Frühstück */}
      <rect x={110} y={-30} width={52} height={30} rx={6} fill="#c98d4e" stroke={N} strokeWidth={4}/>
     </g>
     {/* Bär */}
     {bearOn&&<g opacity={cl(bearIn)}><Bear x={880-120*bearIn} y={GY} white={white} sc={.95} chew={Math.sin(t*9)}/>
      {white<.5&&<text x={760} y={GY-200} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={110} fill={Y} stroke={N} strokeWidth={10} paintOrder="stroke">?</text>}
      {t>=s(19)&&tag(760,GY-260,X.bear,'#fff',N,40)}</g>}
     {/* Noah */}
     <g transform={`translate(${nx} ${GY}) scale(${ndir*.8} .8) translate(${-nx} ${-GY})`} opacity={nop}><Hiker x={nx} y={GY} {...NOAH} step={nwalk?Math.sin(t*12)*.6:0} face={6}/></g>
     {nx>-60&&tag(nx,GY-300,X.nm,'#f28c28','#fff',30)}
     {snow}
    </g>
    {vign}
    {/* Karte (Rätselteil) */}
    {mapOn&&<g transform={`translate(0 -34) translate(540 880) scale(${mp}) translate(-540 -880)`}>
     <rect x={228} y={688} width={640} height={392} rx={26} fill="#000" opacity={.25}/>
     <rect x={220} y={680} width={640} height={392} rx={26} fill="#fbf3dc" stroke={N} strokeWidth={8}/>
     {[...Array(7)].map((_,i)=><line key={'gx'+i} x1={260+i*90} y1={700} x2={260+i*90} y2={1052} stroke="#d8c9a0" strokeWidth={3}/>)}
     {[...Array(4)].map((_,i)=><line key={'gy'+i} x1={240} y1={720+i*90} x2={840} y2={720+i*90} stroke="#d8c9a0" strokeWidth={3}/>)}
     <g transform="translate(790 740)"><circle r={36} fill="#fff" stroke={N} strokeWidth={5}/><path d="M0 -28 L10 0 L0 28 L-10 0Z" fill={R} stroke={N} strokeWidth={3}/><text y={-44} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={N}>N</text></g>
     <g transform={`translate(${MT[0]} ${MT[1]})`}><path d="M-26 14 L0 -26 L26 14Z" fill="#e63946" stroke={N} strokeWidth={4}/></g>
     {g1>0&&<line x1={MT[0]} y1={MT[1]} x2={MT[0]} y2={MT[1]+160*g1} stroke={R} strokeWidth={9} strokeLinecap="round" strokeDasharray="2 16"/>}
     {g2>0&&<line x1={MA[0]} y1={MA[1]} x2={MA[0]+160*g2} y2={MA[1]} stroke={R} strokeWidth={9} strokeLinecap="round" strokeDasharray="2 16"/>}
     {g3>0&&<line x1={MB[0]} y1={MB[1]} x2={MB[0]} y2={MB[1]-160*g3} stroke={R} strokeWidth={9} strokeLinecap="round" strokeDasharray="2 16"/>}
     {g1>.5&&<g opacity={g1}>{tag(MT[0]-120,MT[1]+90,X.dirs[0],'#fff',N,30)}</g>}
     {g2>.5&&<g opacity={g2}>{tag(MA[0]+80,MA[1]+44,X.dirs[1],'#fff',N,30)}</g>}
     {g3>.5&&<g opacity={g3}>{tag(MB[0]+130,MB[1]-80,X.dirs[2],'#fff',N,30)}</g>}
     {t>=s(2)&&<circle cx={head[0]} cy={head[1]} r={16} fill="#f28c28" stroke={N} strokeWidth={5}/>}
     {t>=s(5)&&<g opacity={PB(t,s(5),.3)}><line x1={MC[0]-30} y1={MC[1]} x2={MT[0]+34} y2={MT[1]} stroke={N} strokeWidth={5} strokeDasharray="12 10"/>{tag(520,MC[1]-46,'?!',Y,N,40)}</g>}
    </g>}
    {/* Globus (Lösung) */}
    {globeOn&&<g transform={`translate(540 820) scale(${gp*.87}) translate(-540 -890)`}>
     <circle cx={548} cy={898} r={230} fill="#000" opacity={.25}/>
     <circle cx={540} cy={890} r={230} fill="url(#esea)" stroke={N} strokeWidth={8}/>
     <path d="M380 1010 Q420 960 470 990 Q520 1030 470 1070 Q400 1080 380 1010Z M600 1000 Q660 960 700 1010 Q690 1060 630 1060Z" fill="#6cbf6a" stroke={N} strokeWidth={5}/>
     <ellipse cx={540} cy={790} rx={190} ry={70} fill="#f4f8ff" stroke={N} strokeWidth={5}/>
     {[-150,-100,-50,0,50,100,150].map((dx,i)=><path key={'mer'+i} d={`M${P[0]} ${P[1]} Q${540+dx*1.2} ${880} ${540+dx*1.1} ${1110}`} stroke="#1d3557" strokeWidth={2.5} opacity={.35} fill="none"/>)}
     <ellipse cx={RC[0]} cy={RC[1]} rx={RX} ry={RY} fill="none" stroke="#1d3557" strokeWidth={3} strokeDasharray="8 8" opacity={.5}/>
     {t>=s(16)&&[200,240,280,320,0,40,80,120,160].map((d,i)=>{const q=ang(d);const p=PB(t,s(16)+i*.06,.3);return <line key={'ar'+i} x1={P[0]} y1={P[1]} x2={P[0]+(q[0]-P[0])*p} y2={P[1]+(q[1]-P[1])*p} stroke={Y} strokeWidth={4} opacity={.8}/>;})}
     {h1>0&&<line x1={P[0]} y1={P[1]} x2={P[0]+(A[0]-P[0])*h1} y2={P[1]+(A[1]-P[1])*h1} stroke={R} strokeWidth={13} strokeLinecap="round"/>}
     {h2>0&&<polyline points={arc.map(p=>p.join(',')).join(' ')} stroke={R} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round"/>}
     {h3>0&&<line x1={Bp[0]} y1={Bp[1]} x2={Bp[0]+(P[0]-Bp[0])*h3} y2={Bp[1]+(P[1]-Bp[1])*h3} stroke={R} strokeWidth={10} strokeLinecap="round"/>}
     <g transform={`translate(${P[0]} ${P[1]})`}><path d="M-20 10 L0 -22 L20 10Z" fill="#e63946" stroke={N} strokeWidth={4}/><line x1={0} y1={-22} x2={0} y2={-70} stroke={N} strokeWidth={5}/><path d="M0 -70 L40 -58 L0 -46Z" fill={Y} stroke={N} strokeWidth={3}/></g>
     {t>=s(15)&&<g transform={`translate(${P[0]} ${P[1]-112}) scale(${PB(t,s(15),.35)})`}>{tag(0,0,X.pole,R,'#fff',44)}</g>}
     {t>=s(16)&&<circle cx={gHead[0]} cy={gHead[1]} r={15} fill="#f28c28" stroke={N} strokeWidth={5}/>}
    </g>}
    {!(t>=s(9)-.05&&t<s(12))&&t<s(12)&&cards(t,S,X.cards,[7])}
    {t>=s(14)&&cards(t,S,X.cards,[19])}
    {countdown(t,S,[9,10,11])}
    {stamp(t,s(12),Math.max(.9,s(13)-s(12)),X.sol)}
    {t>=s(13)&&t<s(14)&&big(t,s(13),X.ans,'#fff',N)}
    {flash(t,s(13))}
   </svg>
   {cap&&t<s(9)-.05&&<Caps W={X.W} t={t}/>}{cap&&t>=s(13)&&t<s(20)&&<Caps W={X.W} t={t}/>}
   {t>=s(21)-.1&&<div style={{position:'absolute',left:0,right:0,top:1450,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'14px 30px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(21)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {EMO[lang]} 🐻 / 🐧</span></div>}
  </AbsoluteFill>;
};
export const EB:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Eisbaer lang={lang} cap={cap}/>;
