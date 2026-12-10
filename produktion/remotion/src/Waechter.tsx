import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,bubble,tag,cam,flash,vign} from './kit';
import {Hiker} from './BrueckeArt';
import WD from './w_wa_de.json'; import WE from './w_wa_en.json'; import WS from './w_wa_es.json'; import WP from './w_wa_pt.json'; import WF from './w_wa_fr.json';
// NEUAUFLAGE Brücke/Wächter (Gefangener) als Winter-Brücke zum Weihnachtsmarkt.
// Regel: Wärter schaut alle 5 Min; wen er sieht, schickt er zurück, woher er kommt. Brücke 8 Min, Rennen unmöglich.
// Lösung: Start direkt nach Blick, bei ~4:50 umdrehen, um 5:00 sieht er sie Richtung Dorf -> schickt sie zum Markt, ~8:20 drüben (vor 10:00).
// 22 Sätze: 0 Frage · 1 Markt/gesperrt · 2 alle 5 Min · 3 zurück woher · 4 8 Min · 5 nicht rennen · 6 wie · 7 Kommentare · 8-10 Countdown · 11 Lösung: · 12 dreht sich um
// 13 Start nach Blick · 14 kurz vor 5 umdrehen · 15 er sieht Richtung Dorf · 16 denkt vom Markt · 17 zurück zum Markt · 18 3 Min später drüben · 19 Hattest du · 20 Button halten · 21 Emoji
const L:any={
 de:{W:WD,nm:'ELLA',shut:'GESPERRT',dorf:'DORF',markt:'MARKT',min:'MIN',sol:'LÖSUNG',ans:'SIE DREHT SICH UM!',
  k2:['ALLE 5 MIN','SCHAU ICH RAUS!'],k3:['ZURÜCK!'],k16:['DIE KOMMT','VOM MARKT!'],k17:['ZURÜCK ZUM','MARKT!'],
  cards:{0:['WIE KOMMT ELLA','ÜBER DIE BRÜCKE?'],1:['MARKT DRÜBEN,','BRÜCKE GESPERRT'],3:['WEN ER SIEHT:','ZURÜCK, WOHER','ER KOMMT'],4:['ÜBER DIE BRÜCKE:','8 MINUTEN'],5:['RENNEN?','ZU GLATT!'],6:['WIE SCHAFFT','SIE ES?'],7:['DEINE IDEE IN','DIE KOMMENTARE!'],13:['START: DIREKT','NACH SEINEM BLICK'],14:['KURZ VOR 5 MIN:','UMDREHEN!'],15:['ER SIEHT:','RICHTUNG DORF'],16:['ER DENKT: SIE','KOMMT VOM MARKT'],18:['3 MIN SPÄTER:','DRÜBEN!'],19:['HATTEST DU ES?']}},
 en:{W:WE,nm:'RUBY',shut:'CLOSED',dorf:'VILLAGE',markt:'MARKET',min:'MIN',sol:'ANSWER',ans:'SHE TURNS AROUND!',
  k2:['EVERY 5 MIN','I LOOK OUT!'],k3:['GO BACK!'],k16:['SHE CAME FROM','THE MARKET!'],k17:['BACK TO THE','MARKET!'],
  cards:{0:['HOW DOES RUBY','CROSS THE BRIDGE?'],1:['MARKET ACROSS,','BRIDGE CLOSED'],3:['ANYONE HE SEES:','BACK WHERE','THEY CAME FROM'],4:['TO CROSS:','8 MINUTES'],5:['RUNNING?','TOO ICY!'],6:['HOW DOES','SHE DO IT?'],7:['YOUR IDEA IN','THE COMMENTS!'],13:['START: RIGHT','AFTER HIS LOOK'],14:['JUST BEFORE 5:','TURN AROUND!'],15:['HE SEES:','HEADING TO VILLAGE'],16:['HE THINKS: SHE','CAME FROM MARKET'],18:['3 MIN LATER:','ACROSS!'],19:['DID YOU GET IT?']}},
 es:{W:WS,nm:'CARLA',shut:'CERRADO',dorf:'PUEBLO',markt:'MERCADO',min:'MIN',sol:'SOLUCIÓN',ans:'¡SE DA LA VUELTA!',
  k2:['CADA 5 MIN','¡ME ASOMO!'],k3:['¡DE VUELTA!'],k16:['¡VIENE DEL','MERCADO!'],k17:['¡VUELVE AL','MERCADO!'],
  cards:{0:['¿CÓMO CRUZA','CARLA EL PUENTE?'],1:['MERCADO ENFRENTE,','PUENTE CERRADO'],3:['A QUIEN VE:','DE VUELTA POR','DONDE VINO'],4:['PARA CRUZAR:','8 MINUTOS'],5:['¿CORRER?','¡HIELO!'],6:['¿CÓMO LO','CONSIGUE?'],7:['¡TU IDEA EN LOS','COMENTARIOS!'],13:['SALE JUSTO','DESPUÉS DE MIRAR'],14:['ANTES DE 5 MIN:','¡MEDIA VUELTA!'],15:['ÉL VE:','HACIA EL PUEBLO'],16:['ÉL CREE: VIENE','DEL MERCADO'],18:['3 MIN DESPUÉS:','¡AL OTRO LADO!'],19:['¿LO SABÍAS?']}},
 pt:{W:WP,nm:'RITA',shut:'FECHADA',dorf:'VILA',markt:'FEIRA',min:'MIN',sol:'SOLUÇÃO',ans:'ELA DÁ MEIA-VOLTA!',
  k2:['DE 5 EM 5 MIN','EU ESPREITO!'],k3:['DE VOLTA!'],k16:['ELA VEM','DA FEIRA!'],k17:['VOLTA PARA','A FEIRA!'],
  cards:{0:['COMO A RITA','ATRAVESSA A PONTE?'],1:['FEIRA EM FRENTE,','PONTE FECHADA'],3:['QUEM ELE VÊ:','VOLTA PARA','ONDE VEIO'],4:['PARA ATRAVESSAR:','8 MINUTOS'],5:['CORRER?','GELO!'],6:['COMO É QUE','ELA CONSEGUE?'],7:['A TUA IDEIA','NOS COMENTÁRIOS!'],13:['PARTE LOGO','DEPOIS DO OLHAR'],14:['ANTES DOS 5 MIN:','MEIA-VOLTA!'],15:['ELE VÊ:','RUMO À VILA'],16:['ELE PENSA: VEM','DA FEIRA'],18:['3 MIN DEPOIS:','DO OUTRO LADO!'],19:['ACERTASTE?']}},
 fr:{W:WF,nm:'CHLOÉ',shut:'FERMÉ',dorf:'VILLAGE',markt:'MARCHÉ',min:'MIN',sol:'SOLUTION',ans:'ELLE FAIT DEMI-TOUR !',
  k2:['TOUTES LES 5 MIN','JE REGARDE !'],k3:['DEMI-TOUR !'],k16:['ELLE VIENT','DU MARCHÉ !'],k17:['RETOUR AU','MARCHÉ !'],
  cards:{0:['COMMENT CHLOÉ','TRAVERSE LE PONT ?'],1:['MARCHÉ EN FACE,','PONT FERMÉ'],3:["QUI IL VOIT :","RENVOYÉ D'OÙ","IL VIENT"],4:['POUR TRAVERSER :','8 MINUTES'],5:['COURIR ?','VERGLAS !'],6:['COMMENT','FAIT-ELLE ?'],7:['TON IDÉE EN','COMMENTAIRE !'],13:['ELLE PART JUSTE','APRÈS SON REGARD'],14:['AVANT 5 MIN :','DEMI-TOUR !'],15:['IL VOIT :','VERS LE VILLAGE'],16:['IL CROIT : ELLE','VIENT DU MARCHÉ'],18:['3 MIN PLUS TARD :','ARRIVÉE !'],19:["TU L'AVAIS ?"]}},
};
const EMO:any={de:'GEDRÜCKT HALTEN → EMOJI',en:'PRESS & HOLD → EMOJI',es:'MANTÉN PULSADO → EMOJI',pt:'SEGURA → EMOJI',fr:'RESTE APPUYÉ → EMOJI'};
const X0=245,X1=905,DY=1172,SC=.82;
const ELLA={jacket:'#2a9d8f',jacketD:'#1d6f66',hat:'beanie' as const,hatC:'#e63946',girl:true,hair:'#7a3e1d',skin:'#f1c7a3'};
const GHOST={jacket:'#6c757d',jacketD:'#495057',hat:'cap' as const,hatC:'#343a40',hair:'#3b2a20',skin:'#e0b08a'};
const big=(t:number,a:number,txt:string,bg:string,fg:string,stroke:string,rot=-5)=>{const p=PB(t,a,.35);const sz=Math.min(100,860/(txt.length*.6));const w=txt.length*sz*.6+120;
 return <g transform={`translate(540 300) rotate(${rot}) scale(${p})`}><rect x={-w/2} y={-100} width={w} height={200} rx={28} fill={bg} stroke={stroke} strokeWidth={12}/><text y={sz*.36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={sz} fill={fg}>{txt}</text></g>;};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:560,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
const fmt=(m:number)=>{const tot=Math.round(m*60);return `${Math.floor(tot/60)}:${String(tot%60).padStart(2,'0')}`;};
const Waechter:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const T1=Math.max(s(14)+.4,e(14)-.55); // Umdrehen
  // Ella: Position in Minuten, Blickrichtung
  let m=0,dir=1,walking=false;
  if(t>=s(13)){
   if(t<T1){m=4.83*eio(cl((t-s(13))/(T1-s(13))));walking=true;}
   else if(t<s(15)+.8){dir=-1;m=4.83-.16*eio(cl((t-T1)/(s(15)+.8-T1)));walking=true;}
   else if(t<s(18)){m=4.67;dir=t>=s(17)+.35?1:-1;}
   else {m=4.67+3.33*eio(cl((t-s(18))/Math.max(1,e(18)-s(18))));walking=t<e(18);}
  }
  const ex=X0+(X1-X0)*m/8;
  // Uhr
  let cm=0;if(t>=s(13)){if(t<T1)cm=4.83*cl((t-s(13))/(T1-s(13)));else if(t<s(15))cm=4.83+.17*cl((t-T1)/Math.max(.2,s(15)-T1));else if(t<s(18))cm=5;else cm=5+3.33*cl((t-s(18))/Math.max(1,e(18)-s(18)));}
  const look=(t>=s(2)&&t<e(3)+.3)||(t>=s(15)-.1&&t<e(17)+.3);
  const lookA=t>=s(15)-.1?s(15)-.1:s(2);
  const lp=look?PB(t,lookA,.35):0;
  const point=(t>=s(3)&&t<e(3)+.3)?-1:(t>=s(17)&&t<e(17)+.3)?1:0;
  // Geist (Regel-Demo in Satz 3): läuft rechts, wird zurückgeschickt
  const gOn=t>=s(2)&&t<s(4);const gFlip=t>=s(3)+.5;const gx=gFlip?680-160*eio(cl((t-s(3)-.6)/1.4)):520+160*eio(cl((t-s(2))/Math.max(.5,s(3)-s(2))));
  const snow=[...Array(70)].map((_,i)=>{const sp=40+(i%5)*14;const x=((i*137)%1080)+Math.sin(t*1.3+i)*18;const y=((i*211)+t*sp)%1940-20;return <circle key={'sn'+i} cx={x} cy={y} r={i%4?3:5} fill="#fff" opacity={.75}/>;});
  return <AbsoluteFill style={{background:'#0b1433'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1433"/><stop offset=".6" stopColor="#1e3270"/><stop offset="1" stopColor="#3a4f96"/></linearGradient>
     <linearGradient id="wice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3f5"/><stop offset="1" stopColor="#7fb2d6"/></linearGradient>
     <linearGradient id="wsnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset="1" stopColor="#d6e4f2"/></linearGradient>
     <radialGradient id="wmk" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffd27a" stopOpacity=".55"/><stop offset="1" stopColor="#ffd27a" stopOpacity="0"/></radialGradient>
     <linearGradient id="wbeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe08a" stopOpacity=".5"/><stop offset="1" stopColor="#ffe08a" stopOpacity="0"/></linearGradient>
    </defs>
    <g transform={cam(t,dur,s(11),540,1100)}><g transform="translate(0 120)">
     <rect width={1080} height={1920} fill="url(#wsky)"/>
     {[...Array(40)].map((_,i)=><circle key={'st'+i} cx={(i*233+37)%1080} cy={60+((i*151)%560)} r={i%6?2.2:3.4} fill="#fff" opacity={.4+.4*((i*7)%10)/10}/>)}
     <path d="M900 120 A62 62 0 1 0 960 220 A50 50 0 1 1 900 120Z" fill="#ffe08a" stroke="#c9a640" strokeWidth={3}/>
     {/* Dorf links hinten */}
     <g>
      {[[20,930,120,150],[150,960,110,120],[260,945,100,135],[360,975,90,100]].map(([x,y,w,h],i)=><g key={'h'+i}>
       <rect x={x} y={y} width={w} height={h+40} fill={['#3c3a5c','#47406a','#3a4466','#4a3c5e'][i]} stroke={N} strokeWidth={5}/>
       <path d={`M${x-14} ${y+4} L${x+w/2} ${y-56} L${x+w+14} ${y+4}Z`} fill="#5b2e3c" stroke={N} strokeWidth={5} strokeLinejoin="round"/>
       <path d={`M${x-10} ${y} L${x+w/2} ${y-52} L${x+w+10} ${y} L${x+w-6} ${y+6} L${x+w/2} ${y-36} L${x+6} ${y+6}Z`} fill="#fff"/>
       <rect x={x+w*.22} y={y+30} width={w*.22} height={30} fill={Y} opacity={.85}/><rect x={x+w*.58} y={y+30} width={w*.22} height={30} fill={Y} opacity={.6}/></g>)}
      <rect x={300} y={820} width={30} height={130} fill="#3a3456" stroke={N} strokeWidth={4}/><path d="M290 826 L315 760 L340 826Z" fill="#5b2e3c" stroke={N} strokeWidth={4}/>
     </g>
     {/* Markt rechts hinten */}
     <ellipse cx={850} cy={1000} rx={320} ry={160} fill="url(#wmk)"/>
     <g>
      {[[640,975,'#e63946'],[760,960,'#2a9d8f'],[880,975,'#e63946']].map(([x,y,c],i)=><g key={'m'+i}>
       <rect x={(x as number)+8} y={(y as number)+40} width={104} height={90} fill="#7a4a26" stroke={N} strokeWidth={5}/>
       <rect x={(x as number)+20} y={(y as number)+56} width={80} height={36} fill={Y} opacity={.8}/>
       <path d={`M${x} ${(y as number)+44} L${(x as number)+60} ${(y as number)-10} L${(x as number)+120} ${(y as number)+44}Z`} fill={c as string} stroke={N} strokeWidth={5} strokeLinejoin="round"/>
       {[0,1,2,3].map(k=><path key={k} d={`M${(x as number)+k*30} ${(y as number)+44} q15 18 30 0`} fill="#fff" stroke={N} strokeWidth={3}/>)}</g>)}
      <g transform="translate(1010 1110)">{[[0,-250,70],[0,-180,95],[0,-100,120]].map(([x,y,w],i)=><path key={i} d={`M${-w} ${y+100} L0 ${y} L${w} ${y+100}Z`} fill={['#2f7d4f','#2a6f45','#245f3c'][i]} stroke={N} strokeWidth={5} strokeLinejoin="round"/>)}
       {[[-30,-120,R],[25,-90,Y],[-50,-40,'#4cc9f0'],[45,-30,R],[0,-180,Y]].map(([x,y,c],i)=><circle key={i} cx={x as number} cy={y as number} r={9} fill={c as string} opacity={.6+.4*((Math.floor(t*2)+i)%2)}/>)}
       <path d="M0 -268 L8 -250 L28 -248 L12 -236 L16 -216 L0 -226 L-16 -216 L-12 -236 L-28 -248 L-8 -250Z" fill={Y} stroke={N} strokeWidth={4}/></g>
      <path d="M620 930 Q760 970 1080 920" stroke="#222" strokeWidth={3} fill="none"/>
      {[640,690,740,790,840,890,940,990,1040].map((x,i)=><circle key={'l'+i} cx={x} cy={930+30*Math.sin(((x-620)/460)*Math.PI)-(x>900?10:0)} r={8} fill={[Y,'#ff6b6b','#4cc9f0'][i%3]} opacity={.6+.4*((Math.floor(t*2)+i)%2)}/>)}
     </g>
     {/* Ufer + Eis */}
     <rect x={0} y={1140} width={1080} height={780} fill="url(#wice)"/>
     {[[300,1300,120],[520,1420,160],[760,1330,110],[420,1600,140],[680,1700,180]].map(([x,y,w],i)=><path key={'c'+i} d={`M${x} ${y} l${w*.3} 20 l${w*.25} -14 l${w*.45} 22`} stroke="#ffffff" strokeWidth={4} fill="none" opacity={.8}/>)}
     <path d="M-20 1140 L190 1140 Q230 1400 170 1920 L-20 1920Z" fill="url(#wsnow)" stroke={N} strokeWidth={5}/>
     <path d="M1100 1140 L930 1140 Q880 1400 950 1920 L1100 1920Z" fill="url(#wsnow)" stroke={N} strokeWidth={5}/>
     {/* Brücke */}
     {[330,545,760].map(x=><rect key={'p'+x} x={x-16} y={DY+30} width={32} height={120} fill="#6b4226" stroke={N} strokeWidth={5}/>)}
     <path d={`M200 ${DY-100} L950 ${DY-100}`} stroke={N} strokeWidth={14}/><path d={`M200 ${DY-100} L950 ${DY-100}`} stroke="#c98d4e" strokeWidth={7}/>
     <path d={`M200 ${DY-50} L950 ${DY-50}`} stroke={N} strokeWidth={10}/><path d={`M200 ${DY-50} L950 ${DY-50}`} stroke="#c98d4e" strokeWidth={4}/>
     {[...Array(14)].map((_,i)=>{const x=210+i*57;return <g key={'r'+i}><rect x={x-7} y={DY-112} width={14} height={114} fill="#a8723a" stroke={N} strokeWidth={4}/><rect x={x-9} y={DY-118} width={18} height={10} rx={4} fill="#fff"/></g>;})}
     <rect x={180} y={DY} width={780} height={34} rx={6} fill="#b97c3c" stroke={N} strokeWidth={6}/>
     <path d={`M186 ${DY+2} L954 ${DY+2}`} stroke="#fff" strokeWidth={7} opacity={.9}/>
     {[...Array(18)].map((_,i)=><line key={'pl'+i} x1={215+i*42} y1={DY+6} x2={190+i*42} y2={DY+32} stroke={N} strokeWidth={3} opacity={.6}/>)}
     {/* Glatteis-Glitzer (Satz 5) */}
     {t>=s(5)&&t<s(7)&&[...Array(9)].map((_,i)=>{const x=260+i*75,p=.5+.5*Math.sin(t*9+i*1.7);return <path key={'gl'+i} d={`M${x} ${DY-6-14*p} L${x+4} ${DY-6} L${x} ${DY-6+14*p} L${x-4} ${DY-6}Z M${x-14*p} ${DY-6} L${x} ${DY-2} L${x+14*p} ${DY-6} L${x} ${DY-10}Z`} fill="#fff" opacity={.95}/>;})}
     {/* Schild GESPERRT */}
     <g transform={`translate(575 ${DY-160}) rotate(-3)`}><rect x={-112} y={-30} width={224} height={60} rx={10} fill={R} stroke={N} strokeWidth={5}/><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={Math.min(38,190/(X.shut.length*.6))} fill="#fff">{X.shut}</text>
      <line x1={-90} y1={30} x2={-90} y2={58} stroke={N} strokeWidth={5}/><line x1={90} y1={30} x2={90} y2={58} stroke={N} strokeWidth={5}/></g>
     {/* Wärterhäuschen */}
     {look&&<path d={`M150 1005 L1000 ${900} L1000 ${DY+10} L150 1045Z`} fill="url(#wbeam)" opacity={lp}/>}
     <g transform="translate(92 1172) scale(1.25) translate(-92 -1172)">
      <rect x={14} y={975} width={156} height={197} fill="#8b5a2b" stroke={N} strokeWidth={6}/>
      {[0,1,2,3].map(k=><line key={k} x1={14} y1={1010+k*40} x2={170} y2={1010+k*40} stroke={N} strokeWidth={3} opacity={.35}/>)}
      <path d="M-6 985 L92 905 L190 985Z" fill="#6b2f2f" stroke={N} strokeWidth={6} strokeLinejoin="round"/>
      <path d="M-2 980 L92 902 L186 980 L170 988 L92 925 L14 988Z" fill="#fff"/>
      <rect x={52} y={1012} width={84} height={70} fill={look?'#ffe08a':'#2b2a40'} stroke={N} strokeWidth={6}/>
      {/* Läden */}
      <rect x={52-(look?38*lp:0)} y={1012} width={42} height={70} fill="#5e3c22" stroke={N} strokeWidth={4}/>
      <rect x={94+(look?38*lp:0)} y={1012} width={42} height={70} fill="#5e3c22" stroke={N} strokeWidth={4}/>
      {look&&<g transform={`translate(94 ${1052-10*lp})`} opacity={lp}>
       <circle r={30} fill="#f1c7a3" stroke={N} strokeWidth={5}/>
       <path d="M-32 -8 Q-30 -40 0 -40 Q30 -40 32 -8Z" fill="#1d3557" stroke={N} strokeWidth={4}/><rect x={-36} y={-12} width={72} height={10} rx={5} fill="#1d3557" stroke={N} strokeWidth={3}/>
       <circle cx={-9} cy={2} r={4} fill={N}/><circle cx={11} cy={2} r={4} fill={N}/>
       <path d="M-14 14 Q0 6 14 14 Q0 20 -14 14Z" fill="#6b4a2e"/>
       {point!==0&&<g><path d={`M${point*20} 20 L${point*86} ${8}`} stroke="#1d3557" strokeWidth={14} strokeLinecap="round"/><circle cx={point*90} cy={7} r={9} fill="#f1c7a3" stroke={N} strokeWidth={3}/></g>}
      </g>}
      <rect x={70} y={1100} width={46} height={72} fill="#5e3c22" stroke={N} strokeWidth={4}/>
     </g>
     {/* Bemaßung 8 MIN (Satz 4) */}
     {t>=s(4)&&t<s(7)&&<g opacity={PB(t,s(4),.35)}>
      <line x1={X0} y1={DY+90} x2={X1} y2={DY+90} stroke={N} strokeWidth={8}/><line x1={X0} y1={DY+90} x2={X1} y2={DY+90} stroke={Y} strokeWidth={4}/>
      <path d={`M${X0} ${DY+90} l22 -14 l0 28Z M${X1} ${DY+90} l-22 -14 l0 28Z`} fill={Y} stroke={N} strokeWidth={3}/>
      {tag(560,DY+92,'8 '+X.min,Y,N,42)}</g>}
     {/* Geist-Demo */}
     {gOn&&<g opacity={.75}><g transform={`translate(${gx} ${DY}) scale(${(gFlip?-1:1)*SC} ${SC}) translate(${-gx} ${-DY})`}><Hiker x={gx} y={DY} {...GHOST} step={Math.sin(t*12)*.6} face={6}/></g>
      {gFlip&&<g transform={`translate(${gx} ${DY+90})`} opacity={PB(t,s(3)+.5,.3)}>{tag(0,0,'← '+X.dorf,'#fff',N,30)}</g>}</g>}
     {/* Ella */}
     <g transform={`translate(${ex} ${DY}) scale(${dir*SC} ${SC}) translate(${-ex} ${-DY})`}><Hiker x={ex} y={DY} {...ELLA} step={walking?Math.sin(t*12)*.6:0} face={6}/></g>
     {tag(ex,DY-300,X.nm,'#2a9d8f','#fff',30)}
     {/* Richtung unter Ella (15-17) */}
     {t>=s(15)&&t<s(18)&&<g transform={`translate(${ex} ${DY+92})`}>{tag(0,0,dir<0?'← '+X.dorf:X.markt+' →',dir<0?R:'#2f9e44','#fff',34)}</g>}
     {/* Ankunft */}
     {t>=e(18)-.2&&<g transform={`translate(${ex} ${DY-370}) scale(${PB(t,e(18)-.2,.3)})`}><circle r={34} fill="#2f9e44" stroke={N} strokeWidth={6}/><path d="M-15 0 L-4 12 L16 -12" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round"/></g>}
    </g>{snow}
    </g>
    {vign}
    {/* Wärter-Blasen */}
    {t>=s(2)&&t<s(3)&&bubble(330,960,X.k2,PB(t,s(2)+.2,.3),40,-190)}
    {t>=s(3)&&t<e(3)+.3&&bubble(300,975,X.k3,PB(t,s(3)+.4,.3),46,-160)}
    {t>=s(16)&&t<s(17)&&bubble(300,975,X.k16,PB(t,s(16),.3),40,-160)}
    {t>=s(17)&&t<e(17)+.3&&bubble(300,975,X.k17,PB(t,s(17),.3),40,-160)}
    {/* Uhr */}
    {t>=s(13)&&t<s(20)&&<g transform={`translate(540 790) scale(${PB(t,s(13),.3)})`}><rect x={-170} y={-52} width={340} height={104} rx={52} fill={C} stroke={N} strokeWidth={7}/>
      <circle cx={-110} cy={0} r={32} fill="#fff" stroke={N} strokeWidth={6}/><line x1={-110} y1={0} x2={-110+22*Math.sin(cm/10*2*Math.PI)} y2={-22*Math.cos(cm/10*2*Math.PI)} stroke={R} strokeWidth={6} strokeLinecap="round"/>
      <text x={40} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={64} fill={Math.abs(cm-5)<.01?R:N}>{fmt(cm)}</text></g>}
    {!(t>=s(8)-.05&&t<s(11))&&t<s(11)&&cards(t,S,X.cards,[6])}
    {t>=s(13)&&cards(t,S,X.cards,[14,16])}
    {countdown(t,S,[8,9,10])}
    {stamp(t,s(11),Math.max(.9,s(12)-s(11)),X.sol)}
    {t>=s(12)&&t<s(13)&&big(t,s(12),X.ans,'#2f9e44','#fff',N)}
    {flash(t,s(12))}
   </svg>
   {cap&&t<s(8)-.05&&<Caps W={X.W} t={t}/>}{cap&&t>=s(12)&&t<s(19)&&<Caps W={X.W} t={t}/>}
   {t>=s(20)-.1&&<div style={{position:'absolute',left:0,right:0,top:1470,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'14px 30px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(20)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {EMO[lang]} 🧠 / 🥔</span></div>}
  </AbsoluteFill>;
};
export const WA:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Waechter lang={lang} cap={cap}/>;
