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
const Zahnrad3HQ:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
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
    <defs>
     <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b4a32"/><stop offset=".55" stopColor="#8a6446"/><stop offset="1" stopColor="#5a3d29"/></linearGradient>
     <radialGradient id="lamp" cx=".5" cy=".18" r=".7"><stop offset="0" stopColor="#ffe2a8" stopOpacity=".55"/><stop offset=".5" stopColor="#ffcf80" stopOpacity=".12"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
     <linearGradient id="board" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c99a64"/><stop offset="1" stopColor="#9c7140"/></linearGradient>
     <pattern id="peg" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="22" cy="22" r="5" fill="#6e4e2c" opacity=".55"/><circle cx="21" cy="21" r="5" fill="none" stroke="#e3bd8a" strokeWidth="1.2" opacity=".5"/></pattern>
     <linearGradient id="bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8703f"/><stop offset=".12" stopColor="#8b5a30"/><stop offset="1" stopColor="#4a2d17"/></linearGradient>
     <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfe6ec"/><stop offset=".5" stopColor="#9aa7b3"/><stop offset="1" stopColor="#5f6b77"/></linearGradient>
     <radialGradient id="brass" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff2b8"/><stop offset=".45" stopColor="#e2b54a"/><stop offset="1" stopColor="#8a6418"/></radialGradient>
     {COL.map((c,i)=><radialGradient key={i} id={'g'+i} cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#fff" stopOpacity=".55"/><stop offset=".25" stopColor={c}/><stop offset="1" stopColor={c} stopOpacity="1"/></radialGradient>)}
     <radialGradient id="gshade" cx=".5" cy=".5" r=".5"><stop offset=".55" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".35"/></radialGradient>
     <filter id="ds" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="9"/><feOffset dx="10" dy="14"/><feComponentTransfer><feFuncA type="linear" slope=".45"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
     <filter id="soft"><feGaussianBlur stdDeviation="14"/></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#wall)"/>
    {[...Array(9)].map((_,i)=><g key={i}><rect x={i*124-10} y={0} width={124} height={1600} fill={i%2?'#7d5a3e':'#86603f'} opacity={.55}/><line x1={i*124-10} y1={0} x2={i*124-10} y2={1600} stroke="#3f2a1a" strokeWidth={5} opacity={.6}/>{[0,1,2].map(k=><path key={k} d={`M${i*124+20+k*28} ${120+k*380} q14 60 0 120 q-12 70 4 150`} stroke="#5d402a" strokeWidth={3} fill="none" opacity={.35}/>)}</g>)}
    <g opacity={.9}><rect x={830} y={150} width={190} height={250} rx={10} fill="#2b3b5c" stroke="#2a1a10" strokeWidth={10}/><rect x={838} y={158} width={174} height={234} fill="url(#lamp)"/><line x1={925} y1={150} x2={925} y2={400} stroke="#2a1a10" strokeWidth={8}/><line x1={830} y1={275} x2={1020} y2={275} stroke="#2a1a10" strokeWidth={8}/><circle cx={975} cy={205} r={18} fill="#fff6d0" opacity={.9}/></g>
    <g><rect x={40} y={300} width={210} height={16} rx={4} fill="#5a3a20"/>{[0,1,2].map(k=><rect key={k} x={60+k*60} y={232-k*8} width={38} height={68+k*8} rx={6} fill={['#c0392b','#2e86ab','#f2c14e'][k]} stroke="#2a1a10" strokeWidth={4}/>)}</g>
    <g transform="translate(540 0)"><line x1={0} y1={0} x2={0} y2={90} stroke="#2a1a10" strokeWidth={6}/><path d="M-70 150 Q0 70 70 150Z" fill="#2f4f3f" stroke="#1d130c" strokeWidth={6}/><ellipse cx={0} cy={152} rx={34} ry={12} fill="#fff3c4"/></g>
    <rect width={1080} height={1920} fill="url(#lamp)"/>
    <rect x={102} y={486} width={900} height={830} rx={26} fill="#000" opacity={.35} filter="url(#soft)"/>
    <rect x={90} y={470} width={900} height={830} rx={24} fill="url(#board)" stroke="#3b2414" strokeWidth={9}/>
    <rect x={108} y={488} width={864} height={794} rx={16} fill="url(#peg)"/>
    <rect x={108} y={488} width={864} height={794} rx={16} fill="none" stroke="#f0cf9c" strokeWidth={3} opacity={.5}/>
    {[[120,500],[960,500],[120,1270],[960,1270]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={14} fill="url(#steel)" stroke="#2a1a10" strokeWidth={4}/><line x1={x-8} y1={y} x2={x+8} y2={y} stroke="#2a1a10" strokeWidth={3}/></g>)}
    <g transform="translate(510 900) scale(1.3) translate(-540 -856)">
{GX.map((x,i)=><g key={i}>
      <g transform={`translate(${x} ${GY[i]}) rotate(${jit(i)})`} filter="url(#ds)"><path d={GP} fill={`url(#g${i})`} stroke="#1e1712" strokeWidth={6} strokeLinejoin="round"/><circle r={GR*.78} fill="url(#gshade)"/>
       <circle r={GR*.6} fill="none" stroke="#1e1712" strokeWidth={4} opacity={.55}/><circle r={GR*.58} fill="none" stroke="#fff" strokeWidth={2} opacity={.35} strokeDasharray="60 300"/>
       {[0,1,2,3,4,5].map(k=><circle key={k} cx={Math.cos(k*Math.PI/3+.5)*GR*.4} cy={Math.sin(k*Math.PI/3+.5)*GR*.4} r={GR*.1} fill="#1e1712" opacity={.55}/>)}
       <path d={GP} fill="none" stroke="#fff" strokeWidth={3} opacity={.35} strokeDasharray="40 140" transform="rotate(-20)"/></g>
    </g>)}
    {hl(0,2,t>=s(12)&&t<s(13))}{hl(1,2,t>=s(13)&&t<s(14))}{hl(0,1,t>=s(11)&&t<s(12))}
    {GX.map((x,i)=><g key={'h'+i}><circle cx={x+3} cy={GY[i]+4} r={27} fill="#000" opacity={.3}/><circle cx={x} cy={GY[i]} r={26} fill="url(#brass)" stroke="#1e1712" strokeWidth={5}/><text x={x} y={GY[i]+12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={N}>{i+1}</text></g>)}
    {solved&&showSol&&arrow(GX[0],GY[0]-150,true,PB(t,s(11),.3))}
    {solved&&showSol&&t>=s(11)+1&&arrow(GX[1],GY[1]-150,false,PB(t,s(11)+1,.3))}
    {showSol&&t>=s(12)&&arrow(GX[2]-75,GY[2]+150,false,PB(t,s(12),.3))}
    {showSol&&t>=s(13)&&arrow(GX[2]+75,GY[2]+150,true,PB(t,s(13),.3))}
    {t>=s(14)&&t<s(17)&&<g transform={`translate(${GX[2]} ${GY[2]+20}) scale(${PB(t,s(14),.3)*.75})`}><circle r={72} fill="#fff" stroke={R} strokeWidth={12}/><path d="M-36 -36 L36 36 M36 -36 L-36 36" stroke={R} strokeWidth={16} strokeLinecap="round"/></g>}
    {t>=s(4)&&t<s(10)&&<g transform={`translate(${GX[0]} ${GY[0]-150}) scale(${PB(t,s(4),.3)})`}><rect x={-62} y={-32} width={124} height={56} rx={16} fill={G} stroke={N} strokeWidth={5}/><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff">↻</text></g>}
    </g>
    <line x1={ropeX} y1={900+(GY[3]-856)*1.3} x2={ropeX} y2={bucketY-70} stroke="#8a6a3a" strokeWidth={9}/><line x1={ropeX} y1={900+(GY[3]-856)*1.3} x2={ropeX} y2={bucketY-70} stroke="#c9a46a" strokeWidth={4} strokeDasharray="7 7"/>
    <g transform={`translate(${ropeX} ${bucketY})`}><path d="M-55 -70 Q0 -125 55 -70" fill="none" stroke={N} strokeWidth={6}/><ellipse cx={8} cy={40} rx={60} ry={10} fill="#000" opacity={.25}/><path d="M-64 -70 L-50 34 L50 34 L64 -70Z" fill="url(#steel)" stroke="#1e1712" strokeWidth={7}/><path d="M-40 -60 L-32 24" stroke="#fff" strokeWidth={8} opacity={.45} strokeLinecap="round"/>{[-30,0].map(k=><line key={k} x1={-60} y1={k} x2={60} y2={k} stroke="#4c5761" strokeWidth={3} opacity={.5}/>)}<rect x={-64} y={-78} width={128} height={16} rx={6} fill="#c3ccd4" stroke="#1e1712" strokeWidth={5}/></g>
    {t>=s(16)&&<g transform={`translate(${ropeX-150} ${bucketY-20}) scale(${PB(t,s(16),.3)})`}><rect x={-60} y={-40} width={120} height={70} rx={14} fill="#fff" stroke={N} strokeWidth={5}/><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={N}>±0</text></g>}
    <rect x={-20} y={1560} width={1120} height={400} fill="url(#bench)"/><rect x={-20} y={1560} width={1120} height={14} fill="#c08850"/>{[0,1,2,3,4].map(k=><path key={k} d={`M0 ${1610+k*60} q270 ${k%2?18:-18} 540 0 t540 0`} stroke="#3a2212" strokeWidth={3} fill="none" opacity={.35}/>)}<ellipse cx={220} cy={1842} rx={130} ry={22} fill="#000" opacity={.35}/>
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
export const Zahnrad3HQDE:React.FC=()=><Zahnrad3HQ lang="de"/>;
export const Zahnrad3HQEN:React.FC=()=><Zahnrad3HQ lang="en"/>;
export const Zahnrad3HQES:React.FC=()=><Zahnrad3HQ lang="es"/>;
export const Zahnrad3HQPT:React.FC=()=><Zahnrad3HQ lang="pt"/>;
