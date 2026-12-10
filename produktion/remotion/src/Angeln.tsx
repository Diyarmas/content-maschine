import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,cl,eio,PB,FONT,sents,cards,countdown,vign} from './kit';
import {Hiker} from './BrueckeArt';
import WD from './w_an_de.json'; import WE from './w_an_en.json'; import WS from './w_an_es.json'; import WP from './w_an_pt.json'; import WF from './w_an_fr.json';
// NEUAUFLAGE „Angeln“ (2 Väter + 2 Söhne, 3 Fische) als Kurzrätsel mit Opa (Lichterkette/Fluss-Reihe).
// 16 Sätze: 0 Frage · 1 2 Väter+2 Söhne · 2 drei Fische · 3 keiner geteilt · 4 wie? · 5 Kommentare · 6-8 Countdown
// 9 nur drei Leute: · 10 Opa/Sohn/Enkel · 11 Opa Vater + Sohn Vater · 12 Sohn+Enkel Söhne · 13 2/2/3 · 14 hattest du · 15 tippe doppelt
const L:any={
 de:{W:WD,F:'VATER',S:'SOHN',n:['OPA','SOHN','ENKEL'],emo:'GEDRÜCKT HALTEN → EMOJI',
  cards:{0:['3 FISCHE – JEDER','EINEN GANZEN?'],1:['2 VÄTER','+ 2 SÖHNE'],2:['GENAU','3 FISCHE'],3:['KEINER GETEILT!'],4:['WIE GEHT','DAS?'],5:['SCHREIB ES IN','DIE KOMMENTARE!'],9:['NUR DREI','LEUTE!'],11:['OPA = VATER','SOHN = VATER'],12:['SOHN + ENKEL','= 2 SÖHNE'],13:['2 VÄTER · 2 SÖHNE','· 3 FISCHE!'],14:['HATTEST','DU ES?']}},
 en:{W:WE,F:'FATHER',S:'SON',n:['GRANDPA','SON','GRANDSON'],emo:'PRESS & HOLD → EMOJI',
  cards:{0:['3 FISH – A WHOLE','ONE FOR EVERYONE?'],1:['2 FATHERS','+ 2 SONS'],2:['EXACTLY','3 FISH'],3:['NONE CUT IN HALF!'],4:['HOW IS THAT','POSSIBLE?'],5:['COMMENT YOUR','ANSWER!'],9:['ONLY THREE','PEOPLE!'],11:['GRANDPA = FATHER','SON = FATHER'],12:['SON + GRANDSON','= 2 SONS'],13:['2 FATHERS · 2 SONS','· 3 FISH!'],14:['DID YOU','GET IT?']}},
 es:{W:WS,F:'PADRE',S:'HIJO',n:['ABUELO','HIJO','NIETO'],emo:'MANTÉN PULSADO → EMOJI',
  cards:{0:['3 PECES: ¿UNO ENTERO','PARA CADA UNO?'],1:['2 PADRES','+ 2 HIJOS'],2:['EXACTAMENTE','3 PECES'],3:['¡NINGUNO PARTIDO!'],4:['¿CÓMO ES','POSIBLE?'],5:['¡ESCRÍBELO EN LOS','COMENTARIOS!'],9:['¡SOLO TRES','PERSONAS!'],11:['ABUELO = PADRE','HIJO = PADRE'],12:['HIJO + NIETO','= 2 HIJOS'],13:['2 PADRES · 2 HIJOS','· ¡3 PECES!'],14:['¿LO','SABÍAS?']}},
 pt:{W:WP,F:'PAI',S:'FILHO',n:['AVÔ','FILHO','NETO'],emo:'SEGURA → EMOJI',
  cards:{0:['3 PEIXES: UM INTEIRO','PARA CADA UM?'],1:['2 PAIS','+ 2 FILHOS'],2:['EXATAMENTE','3 PEIXES'],3:['NENHUM CORTADO!'],4:['COMO É','POSSÍVEL?'],5:['ESCREVE NOS','COMENTÁRIOS!'],9:['SÓ TRÊS','PESSOAS!'],11:['AVÔ = PAI','FILHO = PAI'],12:['FILHO + NETO','= 2 FILHOS'],13:['2 PAIS · 2 FILHOS','· 3 PEIXES!'],14:['ACERTASTE?']}},
 fr:{W:WF,F:'PÈRE',S:'FILS',n:['PAPI','FILS','PETIT-FILS'],emo:'RESTE APPUYÉ → EMOJI',
  cards:{0:['3 POISSONS : UN ENTIER','POUR CHACUN ?'],1:['2 PÈRES','+ 2 FILS'],2:['EXACTEMENT','3 POISSONS'],3:['AUCUN COUPÉ !'],4:['COMMENT','EST-CE POSSIBLE ?'],5:['ÉCRIS-LE EN','COMMENTAIRE !'],9:['ILS NE SONT','QUE TROIS !'],11:['PAPI = PÈRE','FILS = PÈRE'],12:['FILS + PETIT-FILS','= 2 FILS'],13:['2 PÈRES · 2 FILS','· 3 POISSONS !'],14:['TU AVAIS','TROUVÉ ?']}},
};
const OPA={jacket:'#c0392b',jacketD:'#8e2a20',hat:'beanie' as const,hatC:'#2f7d4f',hair:'#d8d8d8',glasses:true,skin:'#f1c29c'};
const DAD={jacket:'#2a6f97',jacketD:'#1d4f6e',hat:'cap' as const,hatC:'#e9c46a',hair:'#6b3f1f',skin:'#e9b88f'};
const KID={jacket:'#f4a261',jacketD:'#c8783c',hat:'beanie' as const,hatC:'#e63946',hair:'#8a5a36',skin:'#f6c9a0'};
const JY=1440,PX=[250,540,820],PS=[1.1,1.15,.85];
const Fish:React.FC<{x:number;y:number;s?:number;r?:number;c?:string}>=({x,y,s=1,r=0,c='#4cc9f0'})=><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
 <path d="M-60 0 Q-20 -36 30 -18 L62 -36 L54 0 L62 36 L30 18 Q-20 36 -60 0Z" fill={c} stroke={N} strokeWidth={6} strokeLinejoin="round"/>
 <circle cx={-34} cy={-6} r={7} fill="#fff" stroke={N} strokeWidth={3}/><circle cx={-34} cy={-6} r={3} fill={N}/><path d="M-6 -20 Q4 0 -6 20" stroke={N} strokeWidth={4} fill="none" opacity={.5}/>
</g>;
const pill=(x:number,y:number,txt:string,bg:string,sc=1)=>{const w=txt.length*26+60;return <g transform={`translate(${x} ${y}) scale(${sc})`}><rect x={-w/2} y={-38} width={w} height={76} rx={38} fill={bg} stroke={N} strokeWidth={6}/><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={42} fill="#fff">{txt}</text></g>;};
const Angeln:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;
 const sol=t>=s(9);
 const wave=(y:number,k:number,amp:number)=>{let d='';for(let x=-40;x<=1120;x+=20){const yy=y+amp*Math.sin(x/70+t*2+k);d+=(x===-40?'M':'L')+x+' '+yy.toFixed(1)+' ';}return <path key={'w'+k} d={d} stroke="#d6f0ff" strokeWidth={6} fill="none" opacity={.5} strokeLinecap="round"/>;};
 // Rollen-Tags: Start in einer Reihe (Setup), in der Lösung fliegen sie über die Köpfe
 const tags=[{l:X.F,c:'#2f9e44',home:[195,960],dst:[PX[0],975],k:11,d:0},{l:X.F,c:'#2f9e44',home:[415,960],dst:[PX[1],960],k:11,d:.5},{l:X.S,c:'#3a86ff',home:[655,960],dst:[PX[1],880],k:12,d:0},{l:X.S,c:'#3a86ff',home:[885,960],dst:[PX[2],1055],k:12,d:.5}];
 const fishC=['#4cc9f0','#ffb703','#ff6b6b'];
 const people=t>=s(9)+.2;
 return <AbsoluteFill style={{background:'#1b2a4a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <linearGradient id="asky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6b17a"/><stop offset=".55" stopColor="#f9d8a8"/><stop offset="1" stopColor="#dfe8f5"/></linearGradient>
    <linearGradient id="alake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a86c8"/><stop offset="1" stopColor="#1f5f94"/></linearGradient>
   </defs>
   <rect width={1080} height={1920} fill="url(#asky)"/>
   <circle cx={780} cy={600} r={110} fill="#fff4d6" opacity={.9}/>
   <path d="M-20 700 Q180 560 380 660 Q560 740 760 620 Q920 540 1100 640 L1100 760 L-20 760Z" fill="#eef3fb" stroke={N} strokeWidth={6}/>
   {[[90,700,.7],[260,690,.55],[900,690,.75],[1010,700,.5]].map(([x,y,sc],i)=><g key={'tr'+i} transform={`translate(${x} ${y}) scale(${sc})`}><rect x={-18} y={-50} width={36} height={50} fill="#6b4226" stroke={N} strokeWidth={7}/>{[[0,-300,90],[0,-220,115],[0,-140,140]].map(([cx,cy,w],j)=><path key={j} d={`M${-w} ${cy+100} L0 ${cy-10} L${w} ${cy+100}Z`} fill={['#2f7d4f','#2a6f45','#245f3c'][j]} stroke={N} strokeWidth={9} strokeLinejoin="round"/>)}<path d="M-60 -200 L0 -310 L60 -200Z" fill="#fff" opacity={.7}/></g>)}
   <rect x={-20} y={740} width={1120} height={560} fill="url(#alake)" stroke={N} strokeWidth={6}/>
   {[0,1,2,3,4,5].map(k=>wave(800+k*85,k*1.3,8))}
   {/* Steg */}
   <rect x={-20} y={JY-130} width={1120} height={150} fill="#a0693d" stroke={N} strokeWidth={7}/>
   {[...Array(12)].map((_,i)=><line key={'pl'+i} x1={i*95} y1={JY-130} x2={i*95} y2={JY+20} stroke="#7a4a26" strokeWidth={6}/>)}
   {[80,540,1000].map((x,i)=><rect key={'po'+i} x={x-22} y={JY+20} width={44} height={200} fill="#7a4a26" stroke={N} strokeWidth={6}/>)}
   <rect x={-20} y={JY+180} width={1120} height={600} fill="#eef3fb" stroke={N} strokeWidth={6}/>
   {/* Personen (erst in der Lösung) */}
   {people&&PX.map((x,i)=>{const p=PB(t,s(9)+.2+i*.15,.4);const st=[OPA,DAD,KID][i];return <g key={'p'+i} opacity={cl(p*1.5)} transform={`translate(${x} ${JY-40}) scale(${PS[i]*p}) translate(${-x} ${-(JY-40)})`}>
     <path d={`M${x+40} ${JY-150} L${x+190} ${JY-330}`} stroke="#5a3a20" strokeWidth={8} strokeLinecap="round"/><path d={`M${x+190} ${JY-330} Q${x+215} ${JY-200} ${x+205} ${JY-120}`} stroke="#fff" strokeWidth={3} fill="none"/>
     <Hiker x={x} y={JY-40} {...st} step={0} face={4}/></g>;})}
   {people&&t>=s(10)-.1&&PX.map((x,i)=><g key={'n'+i}>{pill(x,JY+80,X.n[i],'#264653',PB(t,s(10)+i*.25,.35))}</g>)}
   {/* Fische */}
   {[0,1,2].map(i=>{const a=.3+i*.2;if(t<a)return null;
     const up=sol?eio((t-s(9))/.6):0;const home=[340+i*200,1060-190*up+12*Math.sin(t*3+i)];
     const fly=t>=s(13)?eio((t-s(13)-i*.2)/.6):0;const dst=[PX[i]+55,JY-140*PS[i]];
     const x=home[0]+(dst[0]-home[0])*fly,y=home[1]+(dst[1]-home[1])*fly-Math.sin(fly*Math.PI)*160;
     return <Fish key={'f'+i} x={x} y={y} s={PB(t,a,.3)*(1-.25*fly)} r={-10+20*Math.sin(t*4+i)*(1-fly)} c={fishC[i]}/>;})}
   {t>=s(3)&&t<s(4)+.2&&<g opacity={1-cl((t-s(4))/.2)}>{[0,1,2].map(i=><g key={'x'+i} transform={`translate(${340+i*200} 1060) scale(${PB(t,s(3)+.3+i*.1,.3)})`}><path d="M-10 -56 L10 56" stroke={R} strokeWidth={0}/><circle r={46} fill="none" stroke="#2f9e44" strokeWidth={7}/><path d="M-18 0 L-4 14 L20 -14" stroke="#2f9e44" strokeWidth={9} fill="none" strokeLinecap="round"/></g>)}</g>}
   {/* Rollen-Tags */}
   {t>=s(1)&&tags.map((g,i)=>{const a=s(1)+i*.18;const go=sol?eio((t-s(g.k)-g.d)/.6):0;const x=g.home[0]+(g.dst[0]-g.home[0])*go,y=g.home[1]+(g.dst[1]-g.home[1])*go;
     const op=sol&&t<s(g.k)?.35:1;return <g key={'tg'+i} opacity={op}>{pill(x,y,g.l,g.c,PB(t,a,.35)*(go>0?.9:1))}</g>;})}
   {t>=s(13)&&[...Array(18)].map((_,i)=>{const a=t-s(13);const x=(i*61)%1080,y=650+((a*420+i*53)%600);return <rect key={'cf'+i} x={x} y={y} width={16} height={26} rx={4} fill={[R,Y,'#4cc9f0','#2f9e44'][i%4]} transform={`rotate(${(i*37+a*200)%360} ${x+8} ${y+13})`} opacity={1-cl((a-3)/1)}/>;})}
   {vign}
   {t<s(6)-.05&&cards(t,S,X.cards,[4])}
   {t>=s(9)&&cards(t,S,X.cards,[13])}
   {t<s(9)-.05&&countdown(t,S,[6,7,8])}
  </svg>
  {cap&&<Caps W={X.W} t={t}/>}
  {t>=s(14)-.1&&<div style={{position:'absolute',left:0,right:0,top:1560,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'14px 30px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(14)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {X.emo} 🐟 / 🎣</span></div>}
 </AbsoluteFill>;
};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:470,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const AN:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Angeln lang={lang} cap={cap}/>;
