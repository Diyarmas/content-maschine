import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,cl,eio,PB,FONT,sents,cards,countdown,stamp,qb,tag,fig,cam,flash,vign} from './kit';
import WD from './w_zahnrad3_de.json'; import WE from './w_zahnrad3_en.json'; import WS from './w_zahnrad3_es.json'; import WP from './w_zahnrad3_pt.json';
// Zahnrad 3: Räder 1-2-3 im Dreieck (ungerader Ring) -> blockiert. Eimer bleibt.
const L:any={
 de:{W:WD,name:'OPA OTTO',sol:'LÖSUNG',done:'BLOCKIERT!',cw:'IM UHRZEIGERSINN',
  cards:{0:['3 VON 4','LIEGEN FALSCH'],1:['4 ZAHNRÄDER','GREIFEN INEINANDER'],2:['RAD 1, 2 UND 3:','EIN DREIECK'],3:['EIMER RECHTS','AN RAD 4'],4:['RAD 1 DREHT','IM UHRZEIGERSINN'],5:['HOCH ODER','RUNTER?'],13:['RAD 3 MÜSSTE','BEIDES!'],16:['EIMER BLEIBT','HÄNGEN']}},
 en:{W:WE,name:'GRANDPA FRANK',sol:'ANSWER',done:'JAMMED!',cw:'CLOCKWISE',
  cards:{0:['3 OUT OF 4','GET THIS WRONG'],1:['4 GEARS','LOCKED TOGETHER'],2:['GEARS 1, 2, 3:','A TRIANGLE'],3:['BUCKET ON THE','RIGHT OF GEAR 4'],4:['GEAR 1 TURNS','CLOCKWISE'],5:['UP OR','DOWN?'],13:['GEAR 3 WOULD','NEED BOTH!'],16:['THE BUCKET','STAYS PUT']}},
 es:{W:WS,name:'ABUELO RAMÓN',sol:'SOLUCIÓN',done:'¡BLOQUEADO!',cw:'SENTIDO DEL RELOJ',
  cards:{0:['3 DE CADA 4','FALLAN'],1:['4 ENGRANAJES','ENCAJADOS'],2:['1, 2 Y 3:','UN TRIÁNGULO'],3:['CUBO A LA','DERECHA DEL 4'],4:['EL 1 GIRA EN','SENTIDO DEL RELOJ'],5:['¿SUBE O','BAJA?'],13:['¡EL 3 TENDRÍA','QUE HACER AMBAS!'],16:['EL CUBO','NO SE MUEVE']}},
 pt:{W:WP,name:'VÔ ZÉ',sol:'SOLUÇÃO',done:'TRAVOU!',cw:'SENTIDO HORÁRIO',
  cards:{0:['3 EM CADA 4','ERRAM'],1:['4 ENGRENAGENS','ENCAIXADAS'],2:['1, 2 E 3:','UM TRIÂNGULO'],3:['BALDE À DIREITA','DA ENGRENAGEM 4'],4:['A 1 GIRA NO','SENTIDO HORÁRIO'],5:['SOBE OU','DESCE?'],13:['A 3 TERIA QUE','FAZER OS DOIS!'],16:['O BALDE','FICA PARADO']}},
};
const OPA={n:'',c:'#6a4c93',hair:'bald',hc:'#ddd',skin:'#f1c7a3',h:500,beard:'#ddd',glasses:1};
// Mittenabstand 180, gleichseitiges Dreieck -> alle OFF 0 greifen
const GX=[360,540,450,720],GY=[800,800,956,800],GR=100,TE=12;
const COL=['#e76f51','#2a9d8f','#e9c46a','#3d7ea6'];
const gearPath=()=>{let d='';for(let i=0;i<TE*2;i++){const a0=i/(TE*2)*Math.PI*2,a1=(i+1)/(TE*2)*Math.PI*2,r=i%2?GR*.8:GR;d+=(i?'L':'M')+(Math.cos(a0)*r).toFixed(1)+' '+(Math.sin(a0)*r).toFixed(1)+'L'+(Math.cos(a1)*r).toFixed(1)+' '+(Math.sin(a1)*r).toFixed(1);}return d+'Z';};
const GP=gearPath();
const arrow=(x:number,y:number,cw:boolean,sc:number)=><g transform={`translate(${x} ${y}) scale(${sc})`}><rect x={-62} y={-32} width={124} height={56} rx={16} fill={cw?G:R} stroke={N} strokeWidth={5}/><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff">{cw?'↻':'↺'}</text></g>;
const Zahnrad3:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;const dur=(X.W as any).duration;
  const sol=s(10),solved=t>=s(11);
  const jam=t>=s(15)&&t<s(17);
  const jit=(i:number)=>jam?Math.sin(t*55+i*2)*3:0;
  const ropeX=510+(GX[3]+GR-12-540)*1.3,bucketY=1340+(jam?Math.sin(t*40)*3:0);
  const showSol=t<s(15);
  const hl=(a:number,b:number,on:boolean)=>on&&<line x1={GX[a]} y1={GY[a]} x2={GX[b]} y2={GY[b]} stroke={Y} strokeWidth={14} strokeLinecap="round" opacity={.9}/>;
  return <AbsoluteFill style={{background:'#2e2a27'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,sol,540,1000)}>
    <rect width={1080} height={1920} fill="#cdb79e"/>
    {[...Array(13)].map((_,i)=><rect key={i} x={0} y={i*150} width={1080} height={6} fill="#bba387"/>)}
    <rect x={90} y={470} width={900} height={830} rx={24} fill="#8a6a4a" stroke={N} strokeWidth={8}/>
    {[...Array(5)].map((_,i)=><circle key={i} cx={140+i*200} cy={510} r={10} fill="#5a4030"/>)}
    <g transform="translate(510 900) scale(1.3) translate(-540 -856)">
{GX.map((x,i)=><g key={i}>
      <g transform={`translate(${x} ${GY[i]}) rotate(${jit(i)})`}><path d={GP} fill={COL[i]} stroke={N} strokeWidth={7} strokeLinejoin="round"/><circle r={GR*.42} fill="none" stroke={N} strokeWidth={5} opacity={.5}/>{[0,1,2,3].map(k=><line key={k} x1={0} y1={0} x2={Math.cos(k*Math.PI/2)*GR*.66} y2={Math.sin(k*Math.PI/2)*GR*.66} stroke={N} strokeWidth={6} opacity={.35}/>)}</g>
    </g>)}
    {hl(0,2,t>=s(12)&&t<s(13))}{hl(1,2,t>=s(13)&&t<s(14))}{hl(0,1,t>=s(11)&&t<s(12))}
    {GX.map((x,i)=><g key={'h'+i}><circle cx={x} cy={GY[i]} r={24} fill="#ddd" stroke={N} strokeWidth={6}/><text x={x} y={GY[i]+12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={N}>{i+1}</text></g>)}
    {solved&&showSol&&arrow(GX[0],GY[0]-150,true,PB(t,s(11),.3))}
    {solved&&showSol&&t>=s(11)+1&&arrow(GX[1],GY[1]-150,false,PB(t,s(11)+1,.3))}
    {showSol&&t>=s(12)&&arrow(GX[2]-75,GY[2]+150,false,PB(t,s(12),.3))}
    {showSol&&t>=s(13)&&arrow(GX[2]+75,GY[2]+150,true,PB(t,s(13),.3))}
    {t>=s(14)&&t<s(17)&&<g transform={`translate(${GX[2]} ${GY[2]+20}) scale(${PB(t,s(14),.3)*.75})`}><circle r={72} fill="#fff" stroke={R} strokeWidth={12}/><path d="M-36 -36 L36 36 M36 -36 L-36 36" stroke={R} strokeWidth={16} strokeLinecap="round"/></g>}
    {t>=s(4)&&t<s(10)&&<g transform={`translate(${GX[0]} ${GY[0]-150}) scale(${PB(t,s(4),.3)})`}><rect x={-62} y={-32} width={124} height={56} rx={16} fill={G} stroke={N} strokeWidth={5}/><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff">↻</text></g>}
    </g>
    <line x1={ropeX} y1={900+(GY[3]-856)*1.3} x2={ropeX} y2={bucketY-70} stroke="#7a5a2a" strokeWidth={8}/>
    <g transform={`translate(${ropeX} ${bucketY})`}><path d="M-55 -70 Q0 -125 55 -70" fill="none" stroke={N} strokeWidth={6}/><path d="M-64 -70 L-50 34 L50 34 L64 -70Z" fill="#9aa5b1" stroke={N} strokeWidth={7}/><rect x={-64} y={-78} width={128} height={16} rx={6} fill="#7d8894" stroke={N} strokeWidth={5}/></g>
    {t>=s(16)&&<g transform={`translate(${ropeX-150} ${bucketY-20}) scale(${PB(t,s(16),.3)})`}><rect x={-60} y={-40} width={120} height={70} rx={14} fill="#fff" stroke={N} strokeWidth={5}/><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={N}>±0</text></g>}
    <rect x={-20} y={1560} width={1120} height={400} fill="#7a4a2a"/>
    {fig(220,1840,'opa3_'+lang,OPA,X.name,1.0,{look:6,arm:t>=s(4)&&t<s(6)?'up':'down'})}
    {t>=s(4)&&t<s(6)&&tag(600,1440,X.cw,'#fff',N,38)}
    </g>
    {t>=s(5)&&t<s(10)&&qb(t,250,1060,1.1)}
    {vign}
    {cards(t,S,X.cards,[5,13])}
    {countdown(t,S,[7,8,9])}
    {stamp(t,sol,.8,X.sol)}
    {stamp(t,s(15)+.1,2.2,X.done,820,100)}
    {flash(t,s(11))}
   </svg>
  </AbsoluteFill>;
};
export const Zahnrad3DE:React.FC=()=><Zahnrad3 lang="de"/>;
export const Zahnrad3EN:React.FC=()=><Zahnrad3 lang="en"/>;
export const Zahnrad3ES:React.FC=()=><Zahnrad3 lang="es"/>;
export const Zahnrad3PT:React.FC=()=><Zahnrad3 lang="pt"/>;
