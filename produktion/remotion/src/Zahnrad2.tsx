import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,cl,eio,PB,FONT,sents,cards,countdown,stamp,qb,tag,fig,cam,flash,vign} from './kit';
import WD from './w_zahnrad2_de.json'; import WE from './w_zahnrad2_en.json'; import WS from './w_zahnrad2_es.json'; import WP from './w_zahnrad2_pt.json';
// Zahnrad Teil 2: Räder 1-3 greifen ineinander, offener Riemen 3->4 (keine Umkehr), 4-5 greifen. Rad 1 CW -> Rad 5 CCW -> Eimer HOCH.
const L:any={
 de:{W:WD,name:'OPA OTTO',sol:'LÖSUNG',done:'HOCH!',cw:'IM UHRZEIGERSINN',belt:'RIEMEN',
  cards:{0:['TEIL 2 –','MIT HAKEN!'],1:['3 ZAHNRÄDER','GREIFEN INEINANDER'],2:['RAD 3 → RIEMEN','→ RAD 4 → RAD 5'],3:['EIMER RECHTS','AN RAD 5'],4:['RAD 1 DREHT','IM UHRZEIGERSINN'],5:['HOCH ODER','RUNTER?'],12:['ACHTUNG:','DER RIEMEN!'],13:['RIEMEN DREHT','NICHT UM'],15:['SEIL WIRD','AUFGEWICKELT']}},
 en:{W:WE,name:'GRANDPA FRANK',sol:'ANSWER',done:'UP!',cw:'CLOCKWISE',belt:'BELT',
  cards:{0:['PART 2 –','WITH A CATCH!'],1:['3 GEARS','LOCKED TOGETHER'],2:['GEAR 3 → BELT','→ GEAR 4 → GEAR 5'],3:['BUCKET ON THE','RIGHT OF GEAR 5'],4:['GEAR 1 TURNS','CLOCKWISE'],5:['UP OR','DOWN?'],12:['WATCH OUT:','THE BELT!'],13:['A BELT DOES','NOT REVERSE'],15:['THE ROPE','WINDS UP']}},
 es:{W:WS,name:'ABUELO RAMÓN',sol:'SOLUCIÓN',done:'¡SUBE!',cw:'SENTIDO DEL RELOJ',belt:'CORREA',
  cards:{0:['2ª PARTE –','¡CON TRAMPA!'],1:['3 ENGRANAJES','ENCAJADOS'],2:['3 → CORREA','→ 4 → 5'],3:['CUBO A LA','DERECHA DEL 5'],4:['EL 1 GIRA EN','SENTIDO DEL RELOJ'],5:['¿SUBE O','BAJA?'],12:['¡OJO:','LA CORREA!'],13:['LA CORREA','NO INVIERTE'],15:['LA CUERDA','SE ENROLLA']}},
 pt:{W:WP,name:'VÔ ZÉ',sol:'SOLUÇÃO',done:'SOBE!',cw:'SENTIDO HORÁRIO',belt:'CORREIA',
  cards:{0:['PARTE 2 –','COM PEGADINHA!'],1:['3 ENGRENAGENS','ENCAIXADAS'],2:['3 → CORREIA','→ 4 → 5'],3:['BALDE À DIREITA','DA ENGRENAGEM 5'],4:['A 1 GIRA NO','SENTIDO HORÁRIO'],5:['SOBE OU','DESCE?'],12:['ATENÇÃO:','A CORREIA!'],13:['CORREIA NÃO','INVERTE O GIRO'],15:['A CORDA','SE ENROLA']}},
};
const OPA={n:'',c:'#6a4c93',hair:'bald',hc:'#ddd',skin:'#f1c7a3',h:500,beard:'#ddd',glasses:1};
// Mittenabstand 180 = Außenradius 100 + Fußkreis 80 -> Zähne greifen sichtbar
const GX=[280,446,612,612,778],GY=[640,710,640,1060,1130],GR=100,TE=12,DIR=[1,-1,1,1,-1],OFF=[0,15,0,0,15];
const COL=['#e76f51','#2a9d8f','#e9c46a','#3d7ea6','#e63946'];
const gearPath=()=>{let d='';for(let i=0;i<TE*2;i++){const a0=i/(TE*2)*Math.PI*2,a1=(i+1)/(TE*2)*Math.PI*2,r=i%2?GR*.8:GR;d+=(i?'L':'M')+(Math.cos(a0)*r).toFixed(1)+' '+(Math.sin(a0)*r).toFixed(1)+'L'+(Math.cos(a1)*r).toFixed(1)+' '+(Math.sin(a1)*r).toFixed(1);}return d+'Z';};
const GP=gearPath();
const Zahnrad2:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=s(10),solved=t>=s(11);
  const spin1=t>=s(4)&&t<s(5)+.5?(t-s(4))*40:0;
  const sp=solved?(t-s(11))*40:0;
  const ang=(i:number)=>OFF[i]+(solved?DIR[i]*sp:(i===0?spin1:0));
  const arrowAt=[s(11),s(11)+1.0,s(11)+2.0,s(13)+.6,s(14)];
  const rise=t>=s(15)?eio(cl((t-s(15))/1.8))*110:0;
  const ropeX=GX[4]+GR-12,bucketY=1340-rise;
  const beltHi=t>=s(12)&&t<s(14);
  const dash=solved?-(t-s(11))*120:0;
  return <AbsoluteFill style={{background:'#2e2a27'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,sol,540,1000)}>
    <rect width={1080} height={1920} fill="#cdb79e"/>
    {[...Array(13)].map((_,i)=><rect key={i} x={0} y={i*150} width={1080} height={6} fill="#bba387"/>)}
    <rect x={90} y={470} width={900} height={830} rx={24} fill="#8a6a4a" stroke={N} strokeWidth={8}/>
    {[...Array(5)].map((_,i)=><circle key={i} cx={140+i*200} cy={510} r={10} fill="#5a4030"/>)}
    {/* Riemen (offen) zwischen Riemenscheiben an Rad 3 und Rad 4 */}
    <g>{[-58,58].map(dx=><line key={dx} x1={GX[2]+dx} y1={GY[2]} x2={GX[3]+dx} y2={GY[3]} stroke={beltHi?Y:'#2b2b2b'} strokeWidth={beltHi?20:16} strokeDasharray="30 14" strokeDashoffset={dx>0?-dash:dash}/>)}</g>
    {GX.map((x,i)=><g key={i}>
      <g transform={`translate(${x} ${GY[i]}) rotate(${ang(i)})`}><path d={GP} fill={COL[i]} stroke={N} strokeWidth={7} strokeLinejoin="round"/><circle r={GR*.42} fill="none" stroke={N} strokeWidth={5} opacity={.5}/>{[0,1,2,3].map(k=><line key={k} x1={0} y1={0} x2={Math.cos(k*Math.PI/2)*GR*.66} y2={Math.sin(k*Math.PI/2)*GR*.66} stroke={N} strokeWidth={6} opacity={.35}/>)}</g>
      {(i===2||i===3)&&<circle cx={x} cy={GY[i]} r={58} fill="#555" stroke={N} strokeWidth={6}/>}
      <circle cx={x} cy={GY[i]} r={24} fill="#ddd" stroke={N} strokeWidth={6}/>
      <text x={x} y={GY[i]+12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={N}>{i+1}</text>
    </g>)}
    {beltHi&&tag(GX[2]+175,850,X.belt,Y,N,40)}
    {GX.map((x,i)=>solved&&t>=arrowAt[i]&&<g key={'a'+i} transform={`translate(${i===3?x-175:x} ${i===3?GY[i]:GY[i]+(i===1||i===4?150:-150)})`}><rect x={-62} y={-32} width={124} height={56} rx={16} fill={DIR[i]>0?G:R} stroke={N} strokeWidth={5}/><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff">{DIR[i]>0?'↻':'↺'}</text></g>)}
    {t>=s(4)&&t<s(10)&&<g transform={`translate(${GX[0]} ${GY[0]-150}) scale(${PB(t,s(4),.3)})`}><rect x={-62} y={-32} width={124} height={56} rx={16} fill={G} stroke={N} strokeWidth={5}/><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff">↻</text></g>}
    {/* Seil + Eimer */}
    <line x1={ropeX} y1={GY[4]} x2={ropeX} y2={bucketY-70} stroke="#7a5a2a" strokeWidth={8}/>
    <g transform={`translate(${ropeX} ${bucketY})`}><path d="M-55 -70 Q0 -125 55 -70" fill="none" stroke={N} strokeWidth={6}/><path d="M-64 -70 L-50 34 L50 34 L64 -70Z" fill="#9aa5b1" stroke={N} strokeWidth={7}/><rect x={-64} y={-78} width={128} height={16} rx={6} fill="#7d8894" stroke={N} strokeWidth={5}/></g>
    {t>=s(15)&&<g transform={`translate(${ropeX+70} ${GY[4]+90})`} opacity={PB(t,s(15),.3)}><path d="M0 110 L0 20" stroke={Y} strokeWidth={16} strokeLinecap="round"/><path d="M-26 40 L0 0 L26 40Z" fill={Y} stroke={N} strokeWidth={4}/></g>}
    <rect x={-20} y={1560} width={1120} height={400} fill="#7a4a2a"/>
    {fig(220,1840,'opa2_'+lang,OPA,X.name,1.0,{look:6,arm:t>=s(4)&&t<s(6)?'up':'down'})}
    {t>=s(4)&&t<s(6)&&tag(600,1440,X.cw,'#fff',N,38)}
    </g>
    {t>=s(5)&&t<s(10)&&qb(t,330,1060,1.1)}
    {vign}
    {cards(t,S,X.cards,[5,12])}
    {countdown(t,S,[7,8,9])}
    {stamp(t,sol,.8,X.sol)}
    {stamp(t,e(16)+.1,2.2,X.done,560,120)}
    {flash(t,s(11))}
   </svg>
  </AbsoluteFill>;
};
export const Zahnrad2DE:React.FC=()=><Zahnrad2 lang="de"/>;
export const Zahnrad2EN:React.FC=()=><Zahnrad2 lang="en"/>;
export const Zahnrad2ES:React.FC=()=><Zahnrad2 lang="es"/>;
export const Zahnrad2PT:React.FC=()=><Zahnrad2 lang="pt"/>;
