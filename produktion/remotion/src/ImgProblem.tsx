import React from 'react';
import {useCurrentFrame, AbsoluteFill, Img, staticFile} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,flash} from './kit';
import WD from './w_pr_de.json'; import WE from './w_pr_en.json'; import WS from './w_pr_es.json'; import WP from './w_pr_pt.json'; import WF from './w_pr_fr.json';
// Bild-Version (3D-Stills aus Bildgenerator): p1 Totale · p2 Nah Gesicht/Hände/Schlange · p3 Froschperspektive Krokodile · p4 Lösung · p5 Thermometer · p6 Sockel
const L:any={
 de:{W:WD,dz:['SCHLANGE','LÖWE','KROKODILE'],ok:['AUS STEIN','−8 °C','IM EIS FEST','KÄLTESTARRE'],ans:'ER LÄSST LOS!',sol:'LÖSUNG',heart:'TIPPE DOPPELT!',
  cards:{0:['JEDES PROBLEM','HAT EINE LÖSUNG'],1:['WIE KOMMT ER','LEBEND RAUS?'],5:['SCHAU GENAU HIN!'],6:['DIE LÖSUNG','STECKT IM BILD'],7:['SCHREIB SIE IN','DIE KOMMENTARE!'],13:['DER LÖWE','IST AUS STEIN'],14:['EISKALT:','FLUSS ZUGEFROREN'],15:['KROKODILE','STECKEN IM EIS'],16:['SCHLANGE IN','KÄLTESTARRE'],17:['DAS PROBLEM WAR','KLEINER ALS GEDACHT'],18:["HATTEST DU'S?"]}},
 en:{W:WE,dz:['SNAKE','LION','CROCODILES'],ok:['STONE','−8 °C','STUCK IN ICE','TOO COLD'],ans:'HE LETS GO!',sol:'ANSWER',heart:'DOUBLE TAP!',
  cards:{0:['EVERY PROBLEM','HAS A SOLUTION'],1:['HOW DOES HE','GET OUT ALIVE?'],5:['LOOK CLOSELY!'],6:['THE ANSWER IS','IN THE PICTURE'],7:['COMMENT','YOUR ANSWER!'],13:['THE LION IS','MADE OF STONE'],14:['FREEZING:','RIVER IS FROZEN'],15:['CROCODILES','STUCK IN ICE'],16:['SNAKE TOO STIFF','TO MOVE'],17:['SMALLER PROBLEM','THAN IT LOOKED'],18:['DID YOU GET IT?']}},
 es:{W:WS,dz:['SERPIENTE','LEÓN','COCODRILOS'],ok:['PIEDRA','−8 °C','EN EL HIELO','ENTUMECIDA'],ans:'¡SE SUELTA!',sol:'SOLUCIÓN',heart:'¡TOCA DOS VECES!',
  cards:{0:['TODO PROBLEMA','TIENE SOLUCIÓN'],1:['¿CÓMO SALE','VIVO DE AQUÍ?'],5:['¡MIRA BIEN!'],6:['LA SOLUCIÓN ESTÁ','EN LA IMAGEN'],7:['¡ESCRÍBELA EN LOS','COMENTARIOS!'],13:['EL LEÓN','ES DE PIEDRA'],14:['FRÍO HELADOR:','RÍO CONGELADO'],15:['COCODRILOS','ATRAPADOS'],16:['SERPIENTE','ENTUMECIDA'],17:['EL PROBLEMA ERA','MÁS PEQUEÑO'],18:['¿LO ACERTASTE?']}},
 pt:{W:WP,dz:['COBRA','LEÃO','CROCODILOS'],ok:['PEDRA','−8 °C','NO GELO','ENTORPECIDA'],ans:'ELE LARGA!',sol:'SOLUÇÃO',heart:'TOCA DUAS VEZES!',
  cards:{0:['TODO O PROBLEMA','TEM SOLUÇÃO'],1:['COMO É QUE ELE','SAI DAQUI VIVO?'],5:['OLHA BEM!'],6:['A SOLUÇÃO ESTÁ','NA IMAGEM'],7:['ESCREVE-A NOS','COMENTÁRIOS!'],13:['O LEÃO','É DE PEDRA'],14:['FRIO DE RACHAR:','RIO CONGELADO'],15:['CROCODILOS','PRESOS NO GELO'],16:['COBRA','ENTORPECIDA'],17:['O PROBLEMA ERA','MAIS PEQUENO'],18:['ACERTASTE?']}},
 fr:{W:WF,dz:['SERPENT','LION','CROCODILES'],ok:['PIERRE','−8 °C','DANS LA GLACE','ENGOURDI'],ans:'IL LÂCHE !',sol:'SOLUTION',heart:'TAPE DEUX FOIS !',
  cards:{0:['CHAQUE PROBLÈME','A UNE SOLUTION'],1:["COMMENT S'EN",'SORT-IL VIVANT ?'],5:['REGARDE BIEN !'],6:['LA SOLUTION EST',"DANS L'IMAGE"],7:['ÉCRIS-LA','EN COMMENTAIRE !'],13:['LE LION','EST EN PIERRE'],14:['IL GÈLE :','RIVIÈRE GELÉE'],15:['CROCODILES','COINCÉS'],16:['SERPENT','ENGOURDI'],17:['LE PROBLÈME ÉTAIT','PLUS PETIT'],18:["TU L'AS EU ?"]}},
};
type Shot={img:string;k:number;z0:number;z1:number;ox:number;oy:number};
// Shot-Plan nach Satzindex
const PLAN:[number,Shot][]=[
 [0,{img:'p1',k:0,z0:1.0,z1:1.08,ox:.55,oy:.35}],
 [2,{img:'p2',k:1,z0:1.12,z1:1.02,ox:.7,oy:.2}],
 [3,{img:'p1',k:2,z0:1.25,z1:1.35,ox:.25,oy:.5}],
 [4,{img:'p3',k:3,z0:1.0,z1:1.1,ox:.4,oy:.8}],
 [5,{img:'p1',k:4,z0:1.05,z1:1.18,ox:.5,oy:.5}],
 [11,{img:'p4',k:5,z0:1.1,z1:1.0,ox:.5,oy:.5}],
 [13,{img:'p6',k:6,z0:1.0,z1:1.1,ox:.5,oy:.6}],
 [14,{img:'p5',k:7,z0:1.0,z1:1.12,ox:.5,oy:.5}],
 [15,{img:'p3',k:8,z0:1.08,z1:1.0,ox:.4,oy:.8}],
 [16,{img:'p2',k:9,z0:1.0,z1:1.1,ox:.75,oy:.2}],
 [17,{img:'p4',k:10,z0:1.0,z1:1.08,ox:.5,oy:.5}],
];
const ImgProblem:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;const dur=(X.W as any).duration;
  const starts=PLAN.map(([k])=>k===0?0:s(k)-.15);
  const idx=Math.max(0,starts.filter(a=>t>=a).length-1);
  const FADE=.45;
  const layer=(i:number,op:number)=>{const sh=PLAN[i][1];const a=starts[i],b=i+1<starts.length?starts[i+1]+FADE:dur+1;const u=eio((t-a)/(b-a));const z=sh.z0+(sh.z1-sh.z0)*u;
    return <div key={'L'+i} style={{position:'absolute',inset:0,opacity:op,transform:`scale(${z})`,transformOrigin:`${sh.ox*100}% ${sh.oy*100}%`}}><Img src={staticFile(`problem/${sh.img}.jpg`)} style={{width:'100%',height:'100%',objectFit:'cover'}}/></div>;};
  const cur=idx,prev=idx-1;const fu=cl((t-starts[cur])/FADE);
  const fa=s(12);
  return <AbsoluteFill style={{background:'#000'}}>
   {prev>=0&&fu<1&&layer(prev,1)}
   {layer(cur,prev>=0?fu:1)}
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs><radialGradient id="ivig" cx=".5" cy=".5" r=".75"><stop offset=".6" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".45"/></radialGradient>
     <linearGradient id="itop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity=".45"/><stop offset="1" stopColor="#000" stopOpacity="0"/></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#ivig)"/>
    <rect width={1080} height={560} fill="url(#itop)"/>
    {/* Gefahr-Marker (rot) während 2–4 */}
    {[2,3,4].map((k,i)=>t>=s(k)&&t<(k<4?s(k+1)-.1:s(5))&&<g key={'dz'+k} transform={`translate(540 1560) scale(${PB(t,s(k),.3)})`}>{tag(0,0,'⚠ '+X.dz[i],R,'#fff',64)}</g>)}
    {t<s(8)-.05&&cards(t,S,X.cards,[1,5])}
    {t>=s(13)&&cards(t,S,X.cards,[])}
    {countdown(t,S,[8,9,10])}
    {stamp(t,s(11),Math.max(.9,s(12)-s(11)),X.sol)}
    {t>=s(12)&&t<s(13)&&(()=>{const p=PB(t,s(12),.35);const w=X.ans.length*100*.6+120;return <g transform={`translate(540 300) rotate(-5) scale(${p})`}><rect x={-w/2} y={-100} width={w} height={200} rx={28} fill="#2f9e44" stroke={N} strokeWidth={12}/><text y={38} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={100} fill="#fff">{X.ans}</text></g>;})()}
    {/* grüne Beweis-Haken 13–16 */}
    {[13,14,15,16].map((k,i)=>t>=s(k)&&t<(k<16?s(k+1)-.1:s(17))&&<g key={'ok'+k} transform={`translate(540 1560) scale(${PB(t,s(k)+.1,.3)})`}>{tag(0,0,'✓ '+X.ok[i],'#2f9e44','#fff',64)}</g>)}
    {flash(t,fa)}
    {t>=s(19)&&(()=>{const p=PB(t,s(19),.35);return <g transform={`translate(540 1500) scale(${p})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/>{tag(0,150,X.heart,C,N,56)}</g>;})()}
   </svg>
  </AbsoluteFill>;
};
export const IP:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=><ImgProblem lang={lang}/>;
