import React from 'react';
import {useCurrentFrame, AbsoluteFill, Img, staticFile, registerRoot, Composition} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,flash} from './kit';
import W from './w_kt_de.json';
// TESTVIDEO Grafik-Upgrade: Zauberhahn/Keksdose mit Instinct-Frames (k1 Szene, k2 Verdächtige nah, k3 Hahn unter Glocke = nur als „Opas Behauptung“)
// 22 Sätze: 0 Hook · 1 Keksdose leer · 2 Schüssel · 3 Zauberhahn · 4 Ruß · 5 allein · 6 kräht nie · 7 schwarze Hände · 8 saubere Hände · 9 Frage · 10 CTA · 11-13 CD · 14 Lösung: · 15 Lars · 16 nie Hahn · 17 Unschuldige Ruß · 18 Dieb Angst · 19 sauber · 20-21 Outro
const CARDS:Record<number,string[]>={0:['EIN HAHN','ÜBERFÜHRT DEN DIEB'],1:['KEKSDOSE','LEER!'],2:['SCHÜSSEL','UMGEDREHT'],3:['„DARUNTER SITZT','MEIN ZAUBERHAHN!“'],4:['HEIMLICH:','RUSS'],5:['JEDER ALLEIN:','HAND DRAUF!'],6:['KEIN','KIKERIKI'],9:['WER WAR','ES?'],10:['SCHREIB DEN NAMEN','IN DIE KOMMENTARE!'],16:['NIE EIN','HAHN!'],17:['UNSCHULDIGE','FASSEN AN'],18:['DER DIEB','HATTE ANGST'],19:['NUR ER HAT','NICHT ANGEFASST'],20:["HATTEST DU'S?"]};
type Shot={img:string;z0:number;z1:number;ox:number;oy:number;sepia?:boolean};
const PLAN:[number,Shot][]=[
 [0,{img:'k1',z0:1.0,z1:1.06,ox:.5,oy:.6}],
 [1,{img:'k1',z0:1.25,z1:1.6,ox:.12,oy:.3}],
 [2,{img:'k1',z0:1.1,z1:1.2,ox:.5,oy:.8}],
 [3,{img:'k3',z0:1.25,z1:1.4,ox:.55,oy:.6,sepia:true}],
 [4,{img:'k1',z0:1.3,z1:1.55,ox:.88,oy:.55}],
 [5,{img:'k1',z0:1.05,z1:1.15,ox:.5,oy:.78}],
 [6,{img:'k2',z0:1.0,z1:1.06,ox:.5,oy:.45}],
 [7,{img:'k2',z0:1.04,z1:1.08,ox:.5,oy:.45}],
 [8,{img:'k2',z0:1.05,z1:1.12,ox:.75,oy:.45}],
 [9,{img:'k2',z0:1.06,z1:1.0,ox:.5,oy:.4}],
 [10,{img:'k1',z0:1.0,z1:1.08,ox:.5,oy:.7}],
 [14,{img:'k2',z0:1.05,z1:1.12,ox:.75,oy:.45}],
 [16,{img:'k1',z0:1.1,z1:1.0,ox:.5,oy:.6}],
 [17,{img:'k2',z0:1.0,z1:1.06,ox:.5,oy:.45}],
 [18,{img:'k2',z0:1.05,z1:1.12,ox:.75,oy:.45}],
 [20,{img:'k1',z0:1.0,z1:1.06,ox:.5,oy:.7}],
];
const KeksTest:React.FC=()=>{
  const f=useCurrentFrame(),t=f/30,S=sents(W),s=(k:number)=>S[k].a;const dur=(W as any).duration;
  const starts=PLAN.map(([k])=>k===0?0:s(k)-.12);
  const idx=Math.max(0,starts.filter(a=>t>=a).length-1);const FADE=.4;
  const layer=(i:number,op:number)=>{const sh=PLAN[i][1];const a=starts[i],b=i+1<starts.length?starts[i+1]+FADE:dur+1;const u=eio((t-a)/(b-a));const z=sh.z0+(sh.z1-sh.z0)*u;
    return <div key={'L'+i} style={{position:'absolute',inset:0,opacity:op,transform:`scale(${z})`,transformOrigin:`${sh.ox*100}% ${sh.oy*100}%`,filter:sh.sepia?'sepia(.75) saturate(.8) brightness(1.05)':undefined}}><Img src={staticFile(`keks/${sh.img}.jpg`)} style={{width:'100%',height:'100%',objectFit:'cover'}}/></div>;};
  const fu=cl((t-starts[idx])/FADE);
  const inS=(a:number,b:number)=>t>=s(a)&&t<(b<S.length?s(b)-.08:dur+1);
  const shot=PLAN[idx][1];
  return <AbsoluteFill style={{background:'#000'}}>
   {idx>0&&fu<1&&layer(idx-1,1)}
   {layer(idx,idx>0?fu:1)}
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs><radialGradient id="kvig" cx=".5" cy=".5" r=".75"><stop offset=".62" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".4"/></radialGradient>
     <linearGradient id="ktop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity=".35"/><stop offset="1" stopColor="#000" stopOpacity="0"/></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#kvig)"/><rect width={1080} height={520} fill="url(#ktop)"/>
    {/* Opas Behauptung: Traum-Rahmen */}
    {shot.sepia&&<g><rect x={30} y={30} width={1020} height={1860} rx={60} fill="none" stroke="#fff" strokeWidth={14} strokeDasharray="40 22" opacity={.9}/>{tag(540,1700,'OPAS BEHAUPTUNG …',C,N,52)}</g>}
    {/* Ruß-Hinweis */}
    {inS(4,5)&&<g transform={`translate(540 1600) scale(${PB(t,s(4)+.2,.3)})`}>{tag(0,0,'RUSS AUS DEM KAMIN',N,'#fff',54)}</g>}
    {/* Hände */}
    {inS(7,8)&&<g>{[220,540].map((x,i)=><g key={'b'+i} transform={`translate(${x} 1700) scale(${PB(t,s(7)+.25+i*.25,.3)})`}>{tag(0,0,'✋ SCHWARZ',N,'#fff',40)}</g>)}</g>}
    {inS(8,9)&&<g transform={`translate(900 1700) scale(${PB(t,s(8)+.1,.3)})`}>{tag(0,0,'✋ SAUBER',C,N,44)}</g>}
    {inS(17,18)&&<g>{[220,540].map((x,i)=><g key={'b2'+i} transform={`translate(${x} 1700) scale(${PB(t,s(17)+.2+i*.2,.3)})`}>{tag(0,0,'✋ RUSS','#2f9e44','#fff',44)}</g>)}</g>}
    {t>=s(14)+.6&&t<s(16)-.08&&<g>
      <circle cx={915} cy={975} r={200} fill="none" stroke="#2f9e44" strokeWidth={16} strokeDasharray="34 16" opacity={PB(t,s(15),.3)}/>
      <g transform={`translate(540 1650) scale(${PB(t,s(15),.35)})`}><rect x={-260} y={-90} width={520} height={180} rx={28} fill="#2f9e44" stroke={N} strokeWidth={12}/><text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={96} fill="#fff">LARS!</text></g></g>}
    {inS(18,20)&&<g transform={`translate(540 1650) scale(${PB(t,s(18)+.2,.3)})`}>{tag(0,0,'✋ SAUBER = NICHT ANGEFASST','#2f9e44','#fff',44)}</g>}
    {t<s(11)-.05&&cards(t,S,CARDS,[0,9])}
    {t>=s(16)&&cards(t,S,CARDS,[])}
    {countdown(t,S,[11,12,13])}
    {stamp(t,s(14),Math.max(.9,s(15)-s(14)),'LÖSUNG')}
    {flash(t,s(15))}
    {t>=s(21)&&(()=>{const p=PB(t,s(21),.35);return <g transform={`translate(540 1560) scale(${p})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/>{tag(0,150,'TIPPE DOPPELT!',C,N,56)}</g>;})()}
   </svg>
  </AbsoluteFill>;
};
const Root:React.FC=()=><Composition id="KeksTest" component={KeksTest} durationInFrames={Math.ceil(((W as any).duration+1.0)*30)} fps={30} width={1080} height={1920}/>;
registerRoot(Root);
