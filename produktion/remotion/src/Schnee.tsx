import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,CAST,sents,cards,stamp,qb,tag,fig,cam,flash,vign,bubble} from './kit';
import W1D from './w_schnee1_de.json'; import W1E from './w_schnee1_en.json';
import W2D from './w_schnee2_de.json'; import W2E from './w_schnee2_en.json';
// Kommissar Brandt – Fall #1 „Spuren im Schnee“ (Zweiteiler). Teil 1: Fall ohne Lösung. Teil 2: Auflösung.
const L:any={
 de:{names:['PETER','GRETA','LARS'],roles:['NACHBAR','HAUSHÄLTERIN','GAST'],sol:'AUFLÖSUNG',done:'LARS WAR ES!',fall:'FALL #1',
  p1:{W:W1D,say:{6:['DIE GANZE NACHT','DRÜBEN ZU HAUSE'],8:['UM 21 UHR','HEIMGEGANGEN'],10:['OBEN IM GÄSTE-','ZIMMER GESCHLAFEN']},
   cards:{0:['KOMMISSAR BRANDT','FALL #1'],1:['SCHNEE BIS','22 UHR'],2:['MITTERNACHT:','KOFFER WEG!'],3:['NUR EINE SPUR –','HAUS ⇄ GARTENHAUS'],4:['DREI','VERDÄCHTIGE'],11:['WER','WAR ES?'],12:['AUFLÖSUNG','MORGEN!']}},
  p2:{W:W2D,cards:{0:['FALL #1:','DIE AUFLÖSUNG'],1:['SPUR: HAUS ⇄','GARTENHAUS'],2:['PETER: KEINE','SPUR VON DRÜBEN'],3:['GRETAS SPUREN','ZUGESCHNEIT'],4:['TÄTER KAM','AUS DEM HAUS'],5:['DER GAST','LARS!']}}},
 en:{names:['FRANK','MARY','OLIVER'],roles:['NEIGHBOUR','HOUSEKEEPER','GUEST'],sol:'ANSWER',done:'IT WAS OLIVER!',fall:'CASE #1',
  p1:{W:W1E,say:{6:['HOME ALL NIGHT,','NEXT DOOR'],8:['WENT HOME','AT 9 P.M.'],10:['ASLEEP IN THE','GUEST ROOM']},
   cards:{0:['INSPECTOR BRADLEY','CASE #1'],1:['SNOW UNTIL','10 P.M.'],2:['MIDNIGHT:','TOOLBOX GONE!'],3:['ONLY ONE TRAIL –','HOUSE ⇄ SHED'],4:['THREE','SUSPECTS'],11:['WHO','DID IT?'],12:['ANSWER','TOMORROW!']}},
  p2:{W:W2E,cards:{0:['CASE #1:','THE ANSWER'],1:['TRAIL: HOUSE ⇄','SHED'],2:['FRANK: NO TRAIL','FROM NEXT DOOR'],3:['MARY\'S TRACKS','SNOWED OVER'],4:['THIEF CAME FROM','THE HOUSE'],5:['THE GUEST,','OLIVER!']}}},
};
const B=[{...CAST.peter},{...CAST.greta},{...CAST.lars}];
const XS=[270,540,810];
// Fußspur: Punkte entlang einer Kurve Haus-Tür (330,905) -> Gartenhaus-Tür (800,905)
const trail=(dy:number)=>[...Array(13)].map((_,i)=>{const u=i/12;return {x:345+u*440,y:930+dy+Math.sin(u*Math.PI)*28,r:(i%2?1:-1)*8};});
const Schnee:React.FC<{lang:'de'|'en';part:1|2}>=({lang,part})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],P=part===1?X.p1:X.p2,S=sents(P.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(P.W as any).duration;
  const solved=part===2&&t>=s(5);
  const snowing=part===1&&t<s(1)+2.5;
  const showTrail=part===2||t>=s(3);
  const talk=part===1?Object.entries(P.say).find(([k])=>t>=s(+k)-.1&&t<e(+k)+.4):undefined;
  const show=(i:number)=>part===2||t>=s(5+i*2)-.1;
  const out=(i:number)=>part===2&&((i===0&&t>=s(2))||(i===1&&t>=s(3)));
  const q=part===1&&t>=s(11);
  const hiTrail=part===2&&t>=s(1)&&t<s(2)+.2;
  return <AbsoluteFill style={{background:'#16213e'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,part===2?s(5):dur+9,540,1000)}>
    <rect width={1080} height={1920} fill="#1b2a4a"/>
    {[...Array(28)].map((_,i)=><circle key={i} cx={(i*137)%1080} cy={60+(i*71)%440} r={i%3?3:5} fill="#fff" opacity={.6}/>)}
    <circle cx={880} cy={260} r={70} fill="#f4f1de"/><circle cx={905} cy={245} r={62} fill="#1b2a4a"/>
    {/* Nachbarhaus rechts hinten (Deko) */}
    <g transform="translate(1000 780)"><rect x={-90} y={-110} width={180} height={130} fill="#6b4f3a" stroke={N} strokeWidth={6}/><path d="M-110 -110 L0 -200 L110 -110Z" fill="#8d2f2f" stroke={N} strokeWidth={6}/><path d="M-110 -110 L0 -200 L110 -110" fill="none" stroke="#fff" strokeWidth={14} opacity={.9}/><rect x={-60} y={-80} width={40} height={40} fill="#f6c90e" stroke={N} strokeWidth={4}/></g>
    {/* Boden Schnee */}
    <path d="M0 880 Q540 850 1080 880 L1080 1920 L0 1920Z" fill="#eef3f8" stroke={N} strokeWidth={6}/>
    {/* Haupthaus */}
    <g transform="translate(300 900)"><rect x={-150} y={-260} width={300} height={260} fill="#c9a27e" stroke={N} strokeWidth={8}/><path d="M-180 -260 L0 -420 L180 -260Z" fill="#7a2e2e" stroke={N} strokeWidth={8}/><path d="M-180 -260 L0 -420 L180 -260" fill="none" stroke="#fff" strokeWidth={22}/><rect x={-110} y={-210} width={70} height={70} fill="#f6c90e" stroke={N} strokeWidth={6}/><rect x={40} y={-210} width={70} height={70} fill="#f6c90e" stroke={N} strokeWidth={6}/><rect x={15} y={-120} width={70} height={120} fill="#5b3a29" stroke={N} strokeWidth={6}/><circle cx={72} cy={-60} r={6} fill="#f6c90e"/></g>
    {/* Gartenhaus */}
    <g transform="translate(820 900)"><rect x={-110} y={-170} width={220} height={170} fill="#8b5e3c" stroke={N} strokeWidth={8}/>{[...Array(5)].map((_,i)=><line key={i} x1={-110+i*44} y1={-170} x2={-110+i*44} y2={0} stroke="#6f4a2f" strokeWidth={5}/>)}<path d="M-135 -170 L0 -250 L135 -170Z" fill="#5e3b26" stroke={N} strokeWidth={8}/><path d="M-135 -170 L0 -250 L135 -170" fill="none" stroke="#fff" strokeWidth={18}/><rect x={-40} y={-110} width={80} height={110} fill={showTrail?'#3a2418':'#6f4a2f'} stroke={N} strokeWidth={6}/>{t>=s(2)&&part===1&&<text x={0} y={-30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={70} fill={R}>?</text>}</g>
    {/* Fußspuren hin und zurück */}
    {showTrail&&[...trail(0),...trail(34)].map((p,i)=>{const op=part===1?cl((t-s(3)-i*.05)/.3):1;return <ellipse key={i} cx={p.x} cy={p.y+p.r*.4} rx={11} ry={17} transform={`rotate(-70 ${p.x} ${p.y})`} fill={hiTrail||solved?'#e76f51':'#8aa0b8'} opacity={op}/>;})}
    {/* Schneefall */}
    {snowing&&[...Array(60)].map((_,i)=>{const x=(i*97+t*40*(i%3+1))%1080,y=((i*53)+t*160*(1+(i%4)*.3))%900;return <circle key={'s'+i} cx={x} cy={y} r={4+(i%3)*2} fill="#fff" opacity={.85}/>;})}
    {[0,1,2].map(i=>{const hi=solved&&i===2,op=out(i)||(solved&&i!==2)?.35:1;const bob=talk&&+talk[0]===6+i*2?Math.sin(t*10)*5:0;
      return <g key={i}>{fig(XS[i],1530+bob,'sn_'+lang+i,B[i],X.names[i],.9,{look:0},op)}
       {out(i)&&<g><line x1={XS[i]-90} y1={1130} x2={XS[i]+90} y2={1420} stroke={R} strokeWidth={14} strokeLinecap="round"/><line x1={XS[i]+90} y1={1130} x2={XS[i]-90} y2={1420} stroke={R} strokeWidth={14} strokeLinecap="round"/></g>}
       {hi&&<circle cx={XS[i]} cy={1290} r={200} fill="none" stroke={G} strokeWidth={12}/>}</g>;})}
    </g>
    {[0,1,2].map(i=>show(i)&&<g key={'n'+i}>{tag(XS[i],1600,X.names[i],(solved&&i===2)?G:(out(i)||(solved&&i!==2))?'#bbb':'#fff',N,40)}<text x={XS[i]} y={1668} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={X.roles[i].length>10?28:32} fill={N}>{X.roles[i]}</text></g>)}
    {q&&<g>{XS.map((x,i)=><g key={'q'+i}>{qb(t,x,1010,.9)}</g>)}</g>}
    {talk&&bubble(Math.min(Math.max(XS[(+talk[0]-6)/2],260),820),560,talk[1],PB(t,s(+talk[0])-.1,.3),54)}
    {vign}
    {cards(t,S,P.cards,part===1?[11,12]:[5])}
        {part===2&&stamp(t,s(0)+.1,1.6,X.sol)}
    {part===2&&stamp(t,e(5)+.2,2.6,X.done,880,90)}
    {part===2&&flash(t,s(5))}
   </svg>
  </AbsoluteFill>;
};
export const Schnee1DE:React.FC=()=><Schnee lang="de" part={1}/>;
export const Schnee1EN:React.FC=()=><Schnee lang="en" part={1}/>;
export const Schnee2DE:React.FC=()=><Schnee lang="de" part={2}/>;
export const Schnee2EN:React.FC=()=><Schnee lang="en" part={2}/>;
