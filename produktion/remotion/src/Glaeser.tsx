import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,qb,num,tag,fig,cam,flash,vign} from './kit';
import WD from './w_glas_de.json'; import WE from './w_glas_en.json'; import WS from './w_glas_es.json'; import WP from './w_glas_pt.json';
// Welches Glas ist zuerst voll? Rohr 1->2 verstopft, 1(oben)->3, 3(unten)->5, 2(unten)->4. Lösung: Glas 5.
const L:any={
 de:{W:WD,name:'OPA OTTO',sol:'LÖSUNG',done:'GLAS 5!',plug:'VERSTOPFT',
  cards:{0:['NUR 2 %','SEHEN ES SOFORT'],1:['DER HAHN','GEHT AUF'],3:['EIN ROHR IST','VERSTOPFT!'],4:['WELCHES GLAS IST','ZUERST VOLL?'],10:['ROHR ZU GLAS 2','IST ZU'],11:['WASSER FLIESST','IN GLAS 3'],12:['GLAS 3 → GLAS 5','(UNTEN!)']}},
 en:{W:WE,name:'GRANDPA FRANK',sol:'ANSWER',done:'GLASS 5!',plug:'BLOCKED',
  cards:{0:['ONLY 2%','SEE IT RIGHT AWAY'],1:['THE TAP','TURNS ON'],3:['ONE PIPE IS','BLOCKED!'],4:['WHICH GLASS','FILLS FIRST?'],10:['PIPE TO GLASS 2','IS BLOCKED'],11:['WATER FLOWS','INTO GLASS 3'],12:['GLASS 3 → GLASS 5','(AT THE BOTTOM!)']}},
 es:{W:WS,name:'ABUELO RAMÓN',sol:'SOLUCIÓN',done:'¡VASO 5!',plug:'TAPADO',
  cards:{0:['SOLO EL 2 %','LO VE ENSEGUIDA'],1:['SE ABRE','EL GRIFO'],3:['¡UN TUBO ESTÁ','TAPADO!'],4:['¿QUÉ VASO SE','LLENA PRIMERO?'],10:['EL TUBO AL VASO 2','ESTÁ TAPADO'],11:['EL AGUA VA','AL VASO 3'],12:['VASO 3 → VASO 5','(¡ABAJO!)']}},
 pt:{W:WP,name:'VÔ ZÉ',sol:'SOLUÇÃO',done:'COPO 5!',plug:'ENTUPIDO',
  cards:{0:['SÓ 2 %','VEEM NA HORA'],1:['A TORNEIRA','ABRE'],3:['UM CANO ESTÁ','ENTUPIDO!'],4:['QUAL COPO','ENCHE PRIMEIRO?'],10:['O CANO PRO COPO 2','ESTÁ ENTUPIDO'],11:['A ÁGUA VAI','PRO COPO 3'],12:['COPO 3 → COPO 5','(EMBAIXO!)']}},
};
const OPA={n:'',c:'#6a4c93',hair:'bald',hc:'#ddd',skin:'#f1c7a3',h:500,beard:'#ddd',glasses:1};
// Gläser: [cx, top]
const GL=[[540,460],[270,770],[810,770],[430,1090],[650,1090]];const GW=150,GH=200;
const WATER='#4ea8de';
const glass=(i:number,lvl:number,hi:boolean)=>{const [x,y]=GL[i];return <g key={'g'+i}>
  <rect x={x-GW/2+6} y={y+GH-lvl*GH} width={GW-12} height={lvl*GH} fill={WATER} opacity={.85}/>
  <path d={`M${x-GW/2} ${y} L${x-GW/2+10} ${y+GH} L${x+GW/2-10} ${y+GH} L${x+GW/2} ${y}`} fill="none" stroke={hi?G:N} strokeWidth={hi?12:9} strokeLinejoin="round"/>
  {num(x,y+GH+52,i+1,hi,38)}</g>;};
const pipe=(d:string,flow:boolean,t:number,k:number)=><g key={'p'+k}><path d={d} fill="none" stroke={N} strokeWidth={30} strokeLinejoin="round"/><path d={d} fill="none" stroke="#adb5bd" strokeWidth={18} strokeLinejoin="round"/>{flow&&<path d={d} fill="none" stroke={WATER} strokeWidth={12} strokeLinejoin="round" strokeDasharray="24 14" strokeDashoffset={-t*140}/>}</g>;
const Glaeser:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=s(9),solved=t>=s(10);
  const a1=t>=s(11)?eio(cl((t-s(11))/1.4)):(t>=s(1)&&t<s(9)?.12*cl((t-s(1))/1.5):0);
  const l1=t>=s(11)?.12+a1*.7:a1;            // bis zum oberen Rohr (82 %)
  const f13=t>=s(11)+1.2;                     // Wasser fließt 1 -> 3
  const l3=t>=s(11)+1.4?eio(cl((t-s(11)-1.4)/1.2))*.22:0; // bis zum unteren Rohr
  const f35=t>=s(12);
  const l5=t>=s(12)+.4?eio(cl((t-s(12)-.4)/2.2)):0;
  const tapOn=(t>=s(1)&&t<s(1)+1.6)||t>=s(11);
  const plugHi=t>=s(3)&&t<s(5)||(t>=s(10)&&t<s(11)+.5);
  return <AbsoluteFill style={{background:'#1b263b'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,sol,540,900)}>
    <rect width={1080} height={1920} fill="#e0e1dd"/>
    {[...Array(14)].map((_,i)=><rect key={i} x={0} y={i*120} width={1080} height={4} fill="#cfd1cc"/>)}
    {/* Wasserhahn */}
    <g><rect x={420} y={250} width={240} height={46} rx={14} fill="#adb5bd" stroke={N} strokeWidth={7}/><rect x={512} y={290} width={56} height={70} fill="#adb5bd" stroke={N} strokeWidth={7}/><rect x={600} y={222} width={40} height={30} rx={8} fill={R} stroke={N} strokeWidth={6}/>
     {tapOn&&<rect x={530} y={360} width={20} height={GL[0][1]+GH-360-l1*GH} fill={WATER} opacity={.9}/>}</g>
    {/* Rohre */}
    {pipe(`M${GL[0][0]-GW/2+12} ${GL[0][1]+165} L${GL[1][0]+40} ${GL[0][1]+165} L${GL[1][0]+40} ${GL[1][1]-15}`,false,t,0)}
    {pipe(`M${GL[0][0]+GW/2-4} ${GL[0][1]+40} L${GL[2][0]-40} ${GL[0][1]+40} L${GL[2][0]-40} ${GL[2][1]-15}`,f13,t,1)}
    {pipe(`M${GL[1][0]+GW/2-12} ${GL[1][1]+165} L${GL[3][0]-30} ${GL[1][1]+165} L${GL[3][0]-30} ${GL[3][1]-15}`,false,t,2)}
    {pipe(`M${GL[2][0]-GW/2+12} ${GL[2][1]+165} L${GL[4][0]+30} ${GL[2][1]+165} L${GL[4][0]+30} ${GL[4][1]-15}`,f35,t,3)}
    {/* Stöpsel im Rohr 1->2 */}
    <g transform={`translate(${(GL[0][0]-GW/2+GL[1][0]+40)/2} ${GL[0][1]+165})`}><rect x={-22} y={-26} width={44} height={52} rx={8} fill={R} stroke={plugHi?Y:N} strokeWidth={plugHi?10:6}/></g>
    {plugHi&&tag((GL[0][0]-GW/2+GL[1][0]+40)/2,GL[0][1]+250,X.plug,R,'#fff',34)}
    {glass(0,l1,false)}{glass(1,0,false)}{glass(2,l3,false)}{glass(3,0,false)}{glass(4,l5,t>=s(14))}
    {/* Werkbank + Opa */}
    <rect x={-20} y={1500} width={1120} height={420} fill="#6c584c"/>
    {fig(210,1840,'opa_g_'+lang,OPA,X.name,1.0,{look:6,arm:t>=s(1)&&t<s(2)?'up':'down'})}
    </g>
    {t>=s(4)&&t<s(9)&&<g>{GL.map(([x,y],i)=><g key={'q'+i}>{qb(t,x,y+GH/2,.7)}</g>)}</g>}
    {vign}
    {cards(t,S,X.cards,[4])}
    {countdown(t,S,[6,7,8])}
    {stamp(t,sol,.8,X.sol)}
    {stamp(t,e(14)+.1,2.2,X.done,560,110)}
    {flash(t,s(10))}
   </svg>
  </AbsoluteFill>;
};
export const GlasDE:React.FC=()=><Glaeser lang="de"/>;
export const GlasEN:React.FC=()=><Glaeser lang="en"/>;
export const GlasES:React.FC=()=><Glaeser lang="es"/>;
export const GlasPT:React.FC=()=><Glaeser lang="pt"/>;
