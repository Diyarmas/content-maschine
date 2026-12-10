import React from 'react';
import {useCurrentFrame, AbsoluteFill, Img, staticFile} from 'remotion';
import {N,Y,R,cl,eio,PB,FONT,sents,flash} from './kit';
import WD from './w_ab_de.json'; import WE from './w_ab_en.json'; import WS from './w_ab_es.json'; import WP from './w_ab_pt.json'; import WF from './w_ab_fr.json';
// Diyar-Idee 10.12. (Vorlage englishwithrhys „Which picture am I describing?“) als Rätsel: zwei fast gleiche Fotos, nur der Becher wechselt.
// 18 Sätze: 0 Frage · 1 eine Person · 2 Haltestelle · 3 Bank · 4 Jacke+Rucksack · 5 Kaffeebecher · 6 A oder B · 7 Emoji · 8-10 Countdown · 11 Lösung: · 12 Bild A
// 13 fast gleich · 14 nur A Mann mit Becher · 15 B Frau · 16 Hattest du · 17 doppelt tippen
const L:any={
 de:{W:WD,ans:'BILD A!',clue:'HINWEIS',sol:'LÖSUNG'},
 en:{W:WE,ans:'PICTURE A!',clue:'CLUE',sol:'ANSWER'},
 es:{W:WS,ans:'¡IMAGEN A!',clue:'PISTA',sol:'SOLUCIÓN'},
 pt:{W:WP,ans:'IMAGEM A!',clue:'PISTA',sol:'SOLUÇÃO'},
 fr:{W:WF,ans:'IMAGE A !',clue:'INDICE',sol:'SOLUTION'},
};
const EMO:any={de:'GEDRÜCKT HALTEN → EMOJI',en:'PRESS & HOLD → EMOJI',es:'MANTÉN PULSADO → EMOJI',pt:'SEGURA → EMOJI',fr:'RESTE APPUYÉ → EMOJI'};
const AV=[430,960],TB={x:110,y:720,w:660,h:175};
const CUP_A=[760,340],CUP_B=[586,1270],POCKET_B=[790,1448];
const Owl=({talk,blink}:{talk:number;blink:boolean})=><g>
  <ellipse cx={0} cy={18} rx={52} ry={50} fill="#8d6e63" stroke={N} strokeWidth={5}/>
  <path d="M-46 -20 L-38 -58 L-18 -34Z M46 -20 L38 -58 L18 -34Z" fill="#8d6e63" stroke={N} strokeWidth={5} strokeLinejoin="round"/>
  <ellipse cx={0} cy={30} rx={32} ry={30} fill="#efe0c9"/>
  {[-20,20].map(x=><g key={x}><circle cx={x} cy={-8} r={18} fill="#fff" stroke={N} strokeWidth={4}/>{blink?<line x1={x-10} y1={-8} x2={x+10} y2={-8} stroke={N} strokeWidth={4}/>:<circle cx={x+3} cy={-6} r={8} fill={N}/>}</g>)}
  <path d={`M-9 10 L9 10 L0 ${22+10*talk}Z`} fill={Y} stroke={N} strokeWidth={3} strokeLinejoin="round"/>
  <path d="M-26 -36 Q0 -62 26 -36 L22 -30 Q0 -48 -22 -30Z" fill="#2a9d8f" stroke={N} strokeWidth={3}/>
 </g>;
const ABBild:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=>{
  const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;
  const W=(X.W as any).words as {w:string;s:number;e:number}[];
  const speaking=W.some(w=>t>=w.s&&t<w.e);const talk=speaking?(.5+.5*Math.sin(t*26)):0;const blink=(t%3.7)<.12;
  // aktueller Satz für die Textbox
  let si=-1;for(let k=0;k<S.length;k++){if(t>=S[k].a-.1)si=k;}
  const cd=si>=8&&si<=10;const showBox=si>=0&&!cd&&si!==12&&t<e(17)+.4;
  const txt=si>=0?W.filter(w=>w.s>=S[si].a-.01&&w.e<=S[si].b+.01).map(w=>w.w).join(' '):'';
  const clueN=si>=2&&si<=5?si-1:0;
  const zoom=1+.03*cl(t/((X.W as any).duration||40));
  const solA=t>=s(12),dimB=t>=s(12)&&t<s(15);
  const ring=(c:number[],col:string,a:number,r=62)=>{const p=PB(t,a,.35);return <g transform={`translate(${c[0]} ${c[1]}) scale(${p})`}><circle r={r} fill="none" stroke={N} strokeWidth={16}/><circle r={r} fill="none" stroke={col} strokeWidth={9}/></g>;};
  const label=(x:number,y:number,ch:string,on:boolean)=><g transform={`translate(${x} ${y})`}><rect x={-56} y={-56} width={112} height={112} rx={24} fill={on?'#2f9e44':Y} stroke={N} strokeWidth={7}/><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={76} fill={on?'#fff':N}>{ch}</text></g>;
  return <AbsoluteFill style={{background:'#111'}}>
   <div style={{position:'absolute',left:0,top:0,width:1080,height:960,overflow:'hidden'}}><Img src={staticFile('ab/A.jpg')} style={{width:1080,height:960,transform:`scale(${zoom})`,transformOrigin:'50% 40%'}}/></div>
   <div style={{position:'absolute',left:0,top:960,width:1080,height:960,overflow:'hidden'}}><Img src={staticFile('ab/B.jpg')} style={{width:1080,height:960,transform:`scale(${zoom})`,transformOrigin:'50% 40%',filter:dimB?'brightness(.55)':'none'}}/></div>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <rect x={0} y={954} width={1080} height={12} fill={N}/>
    {solA&&<rect x={8} y={8} width={1064} height={942} fill="none" stroke="#2f9e44" strokeWidth={16} opacity={PB(t,s(12),.3)}/>}
    {label(170,300,'A',solA)}{label(170,1040,'B',false)}
    {t>=s(14)&&ring(CUP_A,'#2f9e44',s(14)+.3)}
    {t>=s(15)&&ring(CUP_B,'#ff9f1c',s(15)+.2)}
    {t>=s(15)&&ring(POCKET_B,'#ff9f1c',s(15)+.6,58)}
    {/* Textbox */}
    {showBox&&<g opacity={cl((t-S[si].a+.1)/.2)}>
     <rect x={TB.x+6} y={TB.y+8} width={TB.w} height={TB.h} rx={26} fill="#000" opacity={.35}/>
     <rect x={TB.x} y={TB.y} width={TB.w} height={TB.h} rx={26} fill="#fffdf5" stroke={N} strokeWidth={6}/>
     {clueN>0&&<g transform={`translate(${TB.x+24} ${TB.y-22})`}><rect x={0} y={-26} width={210} height={50} rx={25} fill={Y} stroke={N} strokeWidth={5}/><text x={105} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={N}>{`${X.clue} ${clueN}/4`}</text></g>}
     <foreignObject x={TB.x+18} y={TB.y+8} width={TB.w-36} height={TB.h-16}>
      <div style={{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:txt.length>62?36:txt.length>56?40:txt.length>40?45:txt.length>26?50:56,lineHeight:1.12,color:N}}>{txt}</div>
     </foreignObject></g>}
    {/* Avatar auf der Naht */}
    <g transform={`translate(${AV[0]} ${AV[1]})`}>
     <circle r={92} fill="#000" opacity={.3} cx={5} cy={6}/>
     <circle r={88} fill={cd?R:'#cfe8ff'} stroke={N} strokeWidth={8}/>
     {!cd&&<g transform="scale(1.15)"><Owl talk={talk} blink={blink}/></g>}
     {cd&&(()=>{const k=si===8?'3':si===9?'2':'1';const p=PB(t,S[si].a-.05,.3);return <text y={40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={120*p} fill="#fff" stroke={N} strokeWidth={8} paintOrder="stroke">{k}</text>;})()}
    </g>
    {/* Lösung-Stempel + Antwort in der Textbox-Zone */}
    {t>=s(11)&&t<s(12)&&<g transform={`translate(${TB.x+TB.w/2} ${TB.y+TB.h/2}) rotate(-6) scale(${PB(t,s(11),.3)})`}><rect x={-230} y={-62} width={460} height={124} rx={20} fill={R} stroke={N} strokeWidth={8}/><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={72} fill="#fff">{X.sol}</text></g>}
    {t>=s(12)&&t<s(13)&&<g transform={`translate(${TB.x+TB.w/2} ${TB.y+TB.h/2}) rotate(-4) scale(${PB(t,s(12),.35)})`}><rect x={-300} y={-80} width={600} height={160} rx={26} fill="#2f9e44" stroke={N} strokeWidth={10}/><text y={32} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={Math.min(96,540/(X.ans.length*.6))} fill="#fff">{X.ans}</text></g>}
    {flash(t,s(12))}
   </svg>
   {((t>=s(7)-.1&&t<s(8))||t>=s(16)-.1)&&<div style={{position:'absolute',left:0,width:860,top:630,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:40,padding:'12px 26px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,t>=s(16)-.1?s(16)-.1:s(7)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {EMO[lang]} 🅰️ / 🅱️</span></div>}
  </AbsoluteFill>;
};
export const AB:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr'}>=({lang})=><ABBild lang={lang}/>;
