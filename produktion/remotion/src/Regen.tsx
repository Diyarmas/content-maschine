import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,CAST,sents,cards,stamp,qb,tag,fig,cam,flash,vign,bubble} from './kit';
import W1D from './w_regen1_de.json'; import W1E from './w_regen1_en.json'; import W1S from './w_regen1_es.json'; import W1P from './w_regen1_pt.json';
import W2D from './w_regen2_de.json'; import W2E from './w_regen2_en.json'; import W2S from './w_regen2_es.json'; import W2P from './w_regen2_pt.json';
// Kommissar Brandt – Fall #2 „Der nasse Abend“ (Zweiteiler): Regen bis 21 Uhr, Tat 22 Uhr, Kemal behauptet strömenden Regen um 22 Uhr -> lügt.
const L:any={
 de:{names:['LARS','GRETA','KEMAL'],roles:['VERKÄUFER','NACHBARIN','LIEFERANT'],sol:'AUFLÖSUNG',done:'KEMAL LÜGT!',shop:'UHREN',
  p1:{W:W1D,say:{6:['AB 8 IM KINO,','DANN NACH HAUSE'],8:['DEN GANZEN ABEND','GESTRICKT'],10:['UM 10 IM STRÖMEN-','DEN REGEN VORBEI']},
   cards:{0:['KOMMISSAR BRANDT','FALL #2'],1:['REGEN BIS 21 UHR,','DANN STERNKLAR'],2:['22 UHR:','TASCHENUHR WEG!'],3:['BRANDT','BEFRAGT'],4:['DREI','VERDÄCHTIGE'],11:['WER','LÜGT?'],12:['AUFLÖSUNG','MORGEN!']}},
  p2:{W:W2D,cards:{0:['FALL #2:','DIE AUFLÖSUNG'],1:['REGEN HÖRTE UM','21 UHR AUF'],2:['22 UHR:','STERNKLAR'],3:['KEMAL: „STRÖMEN-','DER REGEN“?'],4:['DAS STIMMT','NICHT!'],5:['LIEFERANT','KEMAL!']}}},
 en:{names:['JAMES','ROSE','SAM'],roles:['SHOP ASSISTANT','NEIGHBOUR','DELIVERY MAN'],sol:'ANSWER',done:'SAM IS LYING!',shop:'WATCHES',
  p1:{W:W1E,say:{6:['AT THE CINEMA,','THEN HOME'],8:['KNITTING','ALL EVENING'],10:['WALKED PAST AT 10','IN POURING RAIN']},
   cards:{0:['INSPECTOR BRADLEY','CASE #2'],1:['RAIN UNTIL 9 P.M.,','THEN CLEAR SKIES'],2:['10 P.M.:','POCKET WATCH GONE!'],3:['BRANDT','ASKS AROUND'],4:['THREE','SUSPECTS'],11:['WHO IS','LYING?'],12:['ANSWER','TOMORROW!']}},
  p2:{W:W2E,cards:{0:['CASE #2:','THE ANSWER'],1:['RAIN STOPPED','AT 9 P.M.'],2:['10 P.M.:','CLEAR SKIES'],3:['SAM: "POURING','RAIN"?'],4:['THAT CAN\'T','BE TRUE!'],5:['SAM, THE','DELIVERY MAN!']}}},
 es:{names:['LUIS','CARMEN','JAVIER'],roles:['DEPENDIENTE','VECINA','REPARTIDOR'],sol:'SOLUCIÓN',done:'¡JAVIER MIENTE!',shop:'RELOJES',
  p1:{W:W1S,say:{6:['EN EL CINE,','LUEGO A CASA'],8:['TEJIENDO TODA','LA NOCHE'],10:['A LAS 10 BAJO','UNA LLUVIA FUERTE']},
   cards:{0:['INSPECTOR BERMÚDEZ','CASO #2'],1:['LLUVIA HASTA LAS 21,','LUEGO DESPEJADO'],2:['22 H:','¡RELOJ ROBADO!'],3:['BRANDT','PREGUNTA'],4:['TRES','SOSPECHOSOS'],11:['¿QUIÉN','MIENTE?'],12:['¡SOLUCIÓN','MAÑANA!']}},
  p2:{W:W2S,cards:{0:['CASO #2:','LA SOLUCIÓN'],1:['LA LLUVIA PARÓ','A LAS 21'],2:['22 H:','CIELO DESPEJADO'],3:['JAVIER: ¿«LLUVIA','FUERTE»?'],4:['¡ESO NO','ES VERDAD!'],5:['¡EL REPARTIDOR','JAVIER!']}}},
 pt:{names:['LUCAS','LÚCIA','MARCOS'],roles:['VENDEDOR','VIZINHA','ENTREGADOR'],sol:'SOLUÇÃO',done:'MARCOS MENTE!',shop:'RELÓGIOS',
  p1:{W:W1P,say:{6:['NO CINEMA,','DEPOIS PRA CASA'],8:['FAZENDO TRICÔ','A NOITE TODA'],10:['ÀS 10, DEBAIXO','DE MUITA CHUVA']},
   cards:{0:['DELEGADO BARBOSA','CASO #2'],1:['CHUVA ATÉ AS 21H,','DEPOIS CÉU LIMPO'],2:['22H:','RELÓGIO SUMIU!'],3:['BRANDT','PERGUNTA'],4:['TRÊS','SUSPEITOS'],11:['QUEM ESTÁ','MENTINDO?'],12:['SOLUÇÃO','AMANHÃ!']}},
  p2:{W:W2P,cards:{0:['CASO #2:','A SOLUÇÃO'],1:['A CHUVA PAROU','ÀS 21H'],2:['22H:','CÉU LIMPO'],3:['MARCOS: „MUITA','CHUVA“?'],4:['ISSO NÃO','É VERDADE!'],5:['O ENTREGADOR','MARCOS!']}}},
};
const B=[{...CAST.lars},{...CAST.greta},{...CAST.kemal}];
const XS=[270,540,810];
const Regen:React.FC<{lang:'de'|'en'|'es'|'pt';part:1|2}>=({lang,part})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],P=part===1?X.p1:X.p2,S=sents(P.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(P.W as any).duration;
  const solved=part===2&&t>=s(5);
  const raining=part===1&&t<s(1)+1.2;
  const stars=part===2||t>=s(1)+1.2;
  const talk=part===1?Object.entries(P.say).find(([k])=>t>=s(+k)-.1&&t<e(+k)+.4):undefined;
  const show=(i:number)=>part===2||t>=s(5+i*2)-.1;
  const q=part===1&&t>=s(11);
  const clock=part===1&&t<s(2)?21:22;
  return <AbsoluteFill style={{background:'#0f1a2e'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <g transform={cam(t,dur,part===2?s(5):dur+9,540,1000)}>
    <rect width={1080} height={1920} fill={raining?'#1c2433':'#14213d'}/>
    {stars&&[...Array(34)].map((_,i)=><circle key={i} cx={(i*131)%1080} cy={40+(i*67)%420} r={i%3?3:5} fill="#fff" opacity={part===1?cl((t-s(1)-1.2)/.8)*.8:.8}/>)}
    {stars&&<circle cx={880} cy={230} r={60} fill="#f4f1de" opacity={part===1?cl((t-s(1)-1.2)/.8):1}/>}
    {/* Häuserzeile */}
    <rect x={0} y={420} width={1080} height={540} fill="#3d405b"/>
    {[...Array(4)].map((_,i)=><rect key={i} x={40+i*270} y={470} width={70} height={90} fill={i%2?'#f6c90e':'#2b2d42'} stroke={N} strokeWidth={5}/>)}
    {/* Uhrengeschäft */}
    <g transform="translate(330 960)"><rect x={-190} y={-360} width={380} height={360} fill="#8d5524" stroke={N} strokeWidth={8}/>
     <rect x={-190} y={-430} width={380} height={80} fill="#2a9d8f" stroke={N} strokeWidth={8}/><text y={-372} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill="#fff">{X.shop}</text>
     <rect x={-160} y={-320} width={200} height={190} fill="#bfe3ff" stroke={N} strokeWidth={7}/>{[0,1].map(k=><g key={k}><circle cx={-110+k*100} cy={-230} r={34} fill="#e9c46a" stroke={N} strokeWidth={5}/><line x1={-110+k*100} y1={-230} x2={-110+k*100} y2={-252} stroke={N} strokeWidth={5}/></g>)}
     {t>=s(2)||part===2?<text x={-10} y={-160} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={60} fill={R}>?</text>:<circle cx={-10} cy={-180} r={30} fill="#e9c46a" stroke={N} strokeWidth={5}/>}
     <rect x={70} y={-220} width={90} height={220} fill="#5b3a29" stroke={N} strokeWidth={7}/></g>
    {/* Straßenuhr */}
    <g transform="translate(790 600)"><rect x={-12} y={0} width={24} height={360} fill="#2b2d42" stroke={N} strokeWidth={5}/><circle r={90} fill="#fff" stroke={N} strokeWidth={9}/>
     <line x1={0} y1={0} x2={0} y2={-62} stroke={N} strokeWidth={9} strokeLinecap="round"/><line x1={0} y1={0} x2={clock===22?-48:-56} y2={clock===22?-28:0} stroke={N} strokeWidth={11} strokeLinecap="round"/>
     <text y={140} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill="#fff">{clock}:00</text></g>
    {/* Straße + Pfützen */}
    <rect y={960} width={1080} height={960} fill="#4a4e69" stroke={N} strokeWidth={6}/>
    {[[200,1050,110],[640,1090,150],[900,1040,90]].map(([x,y,w],i)=><ellipse key={i} cx={x} cy={y} rx={w} ry={20} fill="#6c8ebf" opacity={.7}/>)}
    {raining&&[...Array(70)].map((_,i)=>{const x=(i*61+t*90)%1080,y=((i*97)+t*900)%1000;return <line key={'r'+i} x1={x} y1={y} x2={x-8} y2={y+34} stroke="#9ab" strokeWidth={4} opacity={.7}/>;})}
    {[0,1,2].map(i=>{const hi=solved&&i===2,op=solved&&i!==2?.35:1;const bob=talk&&+talk[0]===6+i*2?Math.sin(t*10)*5:0;
      return <g key={i}>{fig(XS[i],1530+bob,'rg_'+lang+i,B[i],X.names[i],.9,{look:0},op)}{hi&&<circle cx={XS[i]} cy={1290} r={200} fill="none" stroke={G} strokeWidth={12}/>}</g>;})}
    </g>
    {[0,1,2].map(i=>show(i)&&<g key={'n'+i}>{tag(XS[i],1600,X.names[i],(solved&&i===2)?G:(solved&&i!==2)?'#bbb':'#fff',N,40)}<text x={XS[i]} y={1668} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={X.roles[i].length>10?26:32} fill="#fff">{X.roles[i]}</text></g>)}
    {q&&<g>{XS.map((x,i)=><g key={'q'+i}>{qb(t,x,1010,.9)}</g>)}</g>}
    {talk&&bubble(540,985,talk[1],PB(t,s(+talk[0])-.1,.3),lang==='de'?50:46)}
    {vign}
    {cards(t,S,P.cards,part===1?[11,12]:[5])}
    {part===2&&stamp(t,s(0)+.1,1.6,X.sol)}
    {part===2&&stamp(t,e(5)+.2,2.6,X.done,820,90)}
    {part===2&&flash(t,s(5))}
   </svg>
  </AbsoluteFill>;
};
export const Regen1DE:React.FC=()=><Regen lang="de" part={1}/>;
export const Regen1EN:React.FC=()=><Regen lang="en" part={1}/>;
export const Regen1ES:React.FC=()=><Regen lang="es" part={1}/>;
export const Regen1PT:React.FC=()=><Regen lang="pt" part={1}/>;
export const Regen2DE:React.FC=()=><Regen lang="de" part={2}/>;
export const Regen2EN:React.FC=()=><Regen lang="en" part={2}/>;
export const Regen2ES:React.FC=()=><Regen lang="es" part={2}/>;
export const Regen2PT:React.FC=()=><Regen lang="pt" part={2}/>;
