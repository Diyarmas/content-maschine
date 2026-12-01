import React from 'react';
import {useCurrentFrame, AbsoluteFill, staticFile} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,CAST,sents,cards,countdown,stamp,qb,num,tag,fig,cam,flash,vign,bubble} from './kit';
import WD from './w_advent_de.json'; import WE from './w_advent_en.json'; import WS from './w_advent_es.json'; import WP from './w_advent_pt.json';
// Wer lügt (Verplappern): Türchen 24 geplündert, nur der Täter weiß, was drin war.
const L:any={
 de:{W:WD,names:['LEA','TOM','MEHMET'],sol:'LÖSUNG',done:'ER HAT SICH VERRATEN!',
  say:{5:['NUR MEIN TÜRCHEN','VON HEUTE: DIE 2'],7:['OBEN BEI DEN','HAUSAUFGABEN'],9:['MAG KEINEN SCHOKO-','WEIHNACHTSMANN']},
  cards:{0:['NUR 1 SATZ','VERRÄT DEN TÄTER'],1:['2. DEZEMBER,','ADVENTSKALENDER'],2:['TÜRCHEN 24','GEPLÜNDERT!'],3:['MAMA FRAGT','DIE KINDER'],10:['WER','WAR ES?'],16:['MEHMET!',''],17:['KEINER SAGTE,','WAS DRIN WAR'],18:['WOHER WEISS','ER DAS?']}},
 en:{W:WE,names:['LUCY','TOM','MAX'],sol:'ANSWER',done:'HE GAVE HIMSELF AWAY!',
  say:{5:['ONLY TODAY\'S','DOOR: NUMBER 2'],7:['UPSTAIRS DOING','MY HOMEWORK'],9:['I DON\'T EVEN LIKE','CHOCOLATE SANTAS']},
  cards:{0:['ONE SENTENCE','GIVES HIM AWAY'],1:['DECEMBER 2ND,','ADVENT CALENDAR'],2:['DOOR 24','RAIDED!'],3:['MUM ASKS','THE KIDS'],10:['WHO','DID IT?'],16:['MAX!',''],17:['NOBODY SAID','WHAT WAS INSIDE'],18:['HOW DOES','HE KNOW?']}},
 es:{W:WS,names:['LUCÍA','TOMÁS','MATEO'],sol:'SOLUCIÓN',done:'¡SE DELATÓ SOLO!',
  say:{5:['SOLO LA DE','HOY: LA 2'],7:['ARRIBA CON','LOS DEBERES'],9:['NI ME GUSTAN','LOS DE CHOCOLATE']},
  cards:{0:['UNA FRASE','LO DELATA'],1:['2 DE DICIEMBRE','ADVIENTO'],2:['¡PUERTITA 24','SAQUEADA!'],3:['MAMÁ','PREGUNTA'],10:['¿QUIÉN','FUE?'],16:['¡MATEO!',''],17:['NADIE DIJO','QUÉ HABÍA'],18:['¿CÓMO LO','SABE?']}},
 pt:{W:WP,names:['ANA','TIAGO','PEDRO'],sol:'SOLUÇÃO',done:'ELE SE ENTREGOU!',
  say:{5:['SÓ A DE','HOJE: A 2'],7:['LÁ EM CIMA','NA LIÇÃO'],9:['NEM GOSTO DE','NOEL DE CHOCOLATE']},
  cards:{0:['UMA FRASE','ENTREGA TUDO'],1:['2 DE DEZEMBRO','ADVENTO'],2:['PORTINHA 24','SAQUEADA!'],3:['A MÃE','PERGUNTA'],10:['QUEM','FOI?'],16:['PEDRO!',''],17:['NINGUÉM DISSE','O QUE TINHA'],18:['COMO ELE','SABE?']}},
};
const B=[{...CAST.lea},{...CAST.tom},{...CAST.mehmet}];
const XS=[270,540,810];
const door=(n:number,x:number,y:number,w:number,h:number,open:boolean,col:string)=><g key={n}>
  {open?<g><rect x={x} y={y} width={w} height={h} rx={8} fill="#3a2418" stroke={N} strokeWidth={5}/><path d={`M${x} ${y} L${x-w*.32} ${y+10} L${x-w*.32} ${y+h-10} L${x} ${y+h}Z`} fill={col} stroke={N} strokeWidth={5}/></g>
   :<rect x={x} y={y} width={w} height={h} rx={8} fill={col} stroke={N} strokeWidth={5}/>}
  <text x={x+w/2} y={y+h/2+16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={n===24?64:40} fill={open?'#fff':N} opacity={open?.8:1}>{n}</text></g>;
const Advent:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
  const sol=s(15),solved=t>=s(16),q=t>=s(10)&&t<s(16);
  const talk=Object.entries(X.say).find(([k])=>t>=s(+k)-.1&&t<e(+k)+.4);
  const show=(i:number)=>t>=s(4+i*2)-.1;
  const open24=t>=s(2);
  const nums=[7,15,2,11,19,4,22,9,13,1,17,6,20,3,12,8,23,16,5,10,18,14,21];
  const cols=['#e63946','#2a9d8f','#e9c46a','#f4a261','#457b9d'];
  return <AbsoluteFill style={{background:'#3d2b1f'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,sol,540,800)}>
    <rect width={1080} height={1920} fill="#f2e2c4"/>
    {[...Array(12)].map((_,i)=><rect key={i} x={i*90} y={0} width={45} height={1180} fill="#ecd7b2"/>)}
    <rect y={1180} width={1080} height={740} fill="#a0522d" stroke={N} strokeWidth={8}/>
    {[...Array(6)].map((_,i)=><line key={i} x1={0} y1={1180+i*120} x2={1080} y2={1180+i*120} stroke="#8a4524" strokeWidth={6}/>)}
    {/* Girlande */}
    <path d="M140 300 Q540 380 940 300" fill="none" stroke="#2d6a4f" strokeWidth={26} strokeLinecap="round"/>
    {[...Array(9)].map((_,i)=><circle key={i} cx={160+i*95} cy={312+Math.sin(i/8*Math.PI)*36} r={14} fill={cols[i%5]} stroke={N} strokeWidth={4}/>)}
    {/* Adventskalender */}
    <g><rect x={170} y={380} width={740} height={600} rx={22} fill="#c1121f" stroke={N} strokeWidth={10}/>
     <rect x={190} y={400} width={700} height={560} rx={14} fill="#9d0208" opacity={.35}/>
     {nums.map((n,i)=>{const c=i%6,r=Math.floor(i/6);const x=205+c*112,y=420+r*130;const op=(n===1||(n===2&&t>=s(5)));return door(n,x,y,96,112,op,cols[(i*2)%5]);})}
     {door(24,205+5*112,420+3*130,96,112,open24,'#ffd166')}
     {open24&&<g><rect x={205+5*112} y={420+3*130} width={96} height={112} rx={8} fill="#2b1b12"/>{t>=s(17)&&<text x={205+5*112+48} y={420+3*130+76} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={70} fill={R}>?</text>}</g>}
    </g>
    {/* Papierfetzen am Boden */}
    {open24&&[...Array(6)].map((_,i)=><rect key={i} x={760+i*22} y={1210+(i%3)*14} width={30} height={18} rx={4} fill="#ffd166" stroke={N} strokeWidth={3} transform={`rotate(${i*31} ${775+i*22} ${1218})`}/>)}
    {[0,1,2].map(i=>{const hi=solved&&i===2,op=solved&&i!==2?.4:1;const bob=talk&&+talk[0]===5+i*2?Math.sin(t*10)*5:0;
      return <g key={i}>{fig(XS[i],1560+bob,'ad_'+lang+i,B[i],X.names[i],1.0,{look:0},op)}{hi&&<circle cx={XS[i]} cy={1320} r={210} fill="none" stroke={G} strokeWidth={12}/>}</g>;})}
    </g>
    {[0,1,2].map(i=>show(i)&&<g key={'n'+i}>{num(XS[i],1640,i+1,solved&&i===2,44)}{tag(XS[i],1745,X.names[i],solved&&i!==2?'#bbb':'#fff',N,40)}</g>)}
    {q&&<g>{XS.map((x,i)=><g key={'q'+i}>{qb(t,x,1010,.8)}</g>)}</g>}
    {talk&&bubble(Math.min(Math.max(XS[(+talk[0]-5)/2],300),780),640,talk[1],PB(t,s(+talk[0])-.1,.3),lang==='es'||lang==='pt'?44:52)}
    {vign}
    {cards(t,S,X.cards,[10])}
    {countdown(t,S,[12,13,14])}
    {stamp(t,sol,.9,X.sol)}
    {stamp(t,e(19)+.1,2.4,X.done,900,76)}
    {flash(t,s(16))}
   </svg>
  </AbsoluteFill>;
};
export const AdventDE:React.FC=()=><Advent lang="de"/>;
export const AdventEN:React.FC=()=><Advent lang="en"/>;
export const AdventES:React.FC=()=><Advent lang="es"/>;
export const AdventPT:React.FC=()=><Advent lang="pt"/>;
