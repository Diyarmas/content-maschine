import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,cl,eio,PB,FONT,sents,cards,countdown,vign} from './kit';
import {Hiker} from './BrueckeArt';
import WD from './w_sw_de.json'; import WE from './w_sw_en.json'; import WS from './w_sw_es.json'; import WP from './w_sw_pt.json'; import WF from './w_sw_fr.json';
// Kurzrätsel „3 Schalter, 1 Glühbirne auf dem Dachboden, nur einmal hochgehen“. Lösung über die Wärme der Birne.
// 18 Sätze: 0 Frage · 1 drei Schalter · 2 nur einer · 3 nicht sichtbar · 4 nur einmal · 5 wie? · 6 Kommentare · 7-9 Countdown
// 10 Schalter 1 an, 5 Min · 11 1 aus, 2 an · 12 hochgehen: · 13 an=2 · 14 aus+warm=1 · 15 aus+kalt=3 · 16 Trick · 17 tippe doppelt
const L:any={
 de:{W:WD,emo:'GEDRÜCKT HALTEN → EMOJI',cards:{0:['3 SCHALTER, 1 LAMPE –','NUR 1× NACHSEHEN?'],1:['3 SCHALTER','IM FLUR'],2:['NUR EINER','SCHALTET DIE LAMPE'],3:['VON UNTEN','NICHT ZU SEHEN'],4:['NUR EINMAL','HOCHGEHEN!'],5:['WELCHER','SCHALTER?'],6:['SCHREIB ES IN','DIE KOMMENTARE!'],10:['SCHALTER 1 AN –','5 MINUTEN WARTEN'],11:['1 AUS,','2 AN'],12:['JETZT','HOCHGEHEN!'],13:['LAMPE AN','= SCHALTER 2'],14:['AUS + WARM','= SCHALTER 1'],15:['AUS + KALT','= SCHALTER 3'],16:['DER TRICK MIT','DER WÄRME!']}},
 en:{W:WE,emo:'PRESS & HOLD → EMOJI',cards:{0:['3 SWITCHES, 1 LAMP –','CHECK ONLY ONCE?'],1:['3 SWITCHES','DOWNSTAIRS'],2:['ONLY ONE','TURNS ON THE LAMP'],3:["CAN'T SEE IT",'FROM DOWNSTAIRS'],4:['GO UP','ONLY ONCE!'],5:['WHICH','SWITCH?'],6:['COMMENT YOUR','ANSWER!'],10:['SWITCH 1 ON –','WAIT 5 MINUTES'],11:['1 OFF,','2 ON'],12:['NOW','GO UP!'],13:['LAMP ON','= SWITCH 2'],14:['OFF + WARM','= SWITCH 1'],15:['OFF + COLD','= SWITCH 3'],16:['THE HEAT','TRICK!']}},
 es:{W:WS,emo:'MANTÉN PULSADO → EMOJI',cards:{0:['3 INTERRUPTORES,','¿MIRAR SOLO 1 VEZ?'],1:['3 INTERRUPTORES','EN EL PASILLO'],2:['SOLO UNO','ENCIENDE LA BOMBILLA'],3:['DESDE ABAJO','NO SE VE'],4:['¡SUBIR SOLO','UNA VEZ!'],5:['¿CUÁL','ES?'],6:['¡ESCRÍBELO EN LOS','COMENTARIOS!'],10:['EL 1 ENCENDIDO –','ESPERA 5 MINUTOS'],11:['1 APAGADO,','2 ENCENDIDO'],12:['¡AHORA','SUBE!'],13:['ENCENDIDA','= EL 2'],14:['APAGADA + CALIENTE','= EL 1'],15:['APAGADA + FRÍA','= EL 3'],16:['¡EL TRUCO','DEL CALOR!']}},
 pt:{W:WP,emo:'SEGURA → EMOJI',cards:{0:['3 INTERRUPTORES,','SÓ VER 1 VEZ?'],1:['3 INTERRUPTORES','NO CORREDOR'],2:['SÓ UM','ACENDE A LÂMPADA'],3:['LÁ DE BAIXO','NÃO SE VÊ'],4:['SÓ PODES SUBIR','UMA VEZ!'],5:['QUAL','É?'],6:['ESCREVE NOS','COMENTÁRIOS!'],10:['O 1 LIGADO –','ESPERA 5 MINUTOS'],11:['1 DESLIGADO,','2 LIGADO'],12:['AGORA','SOBE!'],13:['ACESA','= O 2'],14:['APAGADA + QUENTE','= O 1'],15:['APAGADA + FRIA','= O 3'],16:['O TRUQUE','DO CALOR!']}},
 fr:{W:WF,emo:'RESTE APPUYÉ → EMOJI',cards:{0:['3 INTERRUPTEURS,','UNE SEULE VÉRIF ?'],1:['3 INTERRUPTEURS','EN BAS'],2:['UN SEUL',"ALLUME L'AMPOULE"],3:["D'EN BAS,",'ON NE VOIT RIEN'],4:['MONTER','UNE SEULE FOIS !'],5:['LEQUEL','EST-CE ?'],6:['ÉCRIS-LE EN','COMMENTAIRE !'],10:['LE 1 ALLUMÉ –','ATTENDS 5 MINUTES'],11:['1 ÉTEINT,','2 ALLUMÉ'],12:['MAINTENANT,','MONTE !'],13:['ALLUMÉE','= LE 2'],14:['ÉTEINTE + CHAUDE','= LE 1'],15:['ÉTEINTE + FROIDE','= LE 3'],16:['LE TRUC','DE LA CHALEUR !']}},
};
const GIRL={jacket:'#2a9d8f',jacketD:'#1f7a6f',girl:true,hair:'#6b3f1f',skin:'#e9b88f'};
const FY=920,GY=1460,BX=540,BY=730;
const Bulb:React.FC<{x:number;y:number;on:number;warm:number;cold:number;s?:number;t:number}>=({x,y,on,warm,cold,s=1,t})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 {on>0&&<circle r={150} fill={Y} opacity={.35*on}/>}{on>0&&<circle r={95} fill={Y} opacity={.35*on}/>}
 <path d="M-46 -10 Q-56 -70 0 -82 Q56 -70 46 -10 Q30 14 26 36 L-26 36 Q-30 14 -46 -10Z" fill={on>.5?'#fff3b0':cold>.5?'#dff3ff':'#f4f1e8'} stroke={N} strokeWidth={6}/>
 <path d="M-14 10 Q-8 -30 0 -10 Q8 -30 14 10" stroke={on>.5?'#ff9f1c':'#8a8a8a'} strokeWidth={5} fill="none"/>
 <rect x={-28} y={36} width={56} height={34} rx={6} fill="#9aa7b8" stroke={N} strokeWidth={5}/><path d="M-28 48 L28 48 M-28 60 L28 60" stroke={N} strokeWidth={3}/>
 {warm>0&&[0,1,2].map(i=><path key={i} d={`M${-36+i*36} ${-96-((t*40+i*14)%30)} q-12 -16 0 -32 q12 -16 0 -32`} stroke="#ff6b35" strokeWidth={7} fill="none" strokeLinecap="round" opacity={warm*(.9-((t*40+i*14)%30)/40)}/>)}
 {cold>0&&[[-62,-40],[60,-50],[0,-112]].map(([cx,cy],i)=><g key={i} transform={`translate(${cx} ${cy}) scale(${cold})`}><path d="M-14 0 L14 0 M0 -14 L0 14 M-10 -10 L10 10 M10 -10 L-10 10" stroke="#4cc9f0" strokeWidth={5} strokeLinecap="round"/></g>)}
</g>;
const Switch:React.FC<{x:number;y:number;n:number;on:boolean;hi?:boolean}>=({x,y,n,on,hi})=><g transform={`translate(${x} ${y})`}>
 <rect x={-48} y={-74} width={96} height={148} rx={16} fill="#fafafa" stroke={hi?Y:N} strokeWidth={hi?10:6}/>
 <rect x={-22} y={-44} width={44} height={88} rx={10} fill="#d8dde6" stroke={N} strokeWidth={4}/>
 <rect x={-18} y={on?-40:2} width={36} height={38} rx={8} fill={on?'#2f9e44':'#adb5bd'} stroke={N} strokeWidth={4}/>
 <text y={118} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill={N}>{n}</text>
</g>;
const Schalter2:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;
 const sw1=t>=s(10)&&t<s(11)+.3,sw2=t>=s(11)+.3;
 const hidden=t>=s(3)&&t<s(12)+.4;const dark=hidden?cl((t-s(3))/.4)*(1-cl((t-s(12))/.6)):0;
 const climb=t>=s(12)?eio((t-s(12))/1.2):0;
 const px=760-90*climb,py=GY-(GY-FY)*climb;
 const clk=t>=s(10)&&t<s(11)+.4;
 const res=(k:number)=>t>=s(k);
 return <AbsoluteFill style={{background:'#1b2a4a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <rect width={1080} height={1920} fill="#1d2b53"/>
   {[...Array(18)].map((_,i)=><circle key={'st'+i} cx={(i*197)%1080} cy={60+((i*131)%380)} r={i%3?3:5} fill="#fff" opacity={.5+.4*Math.sin(t*1.3+i)}/>)}
   {/* Haus-Querschnitt */}
   <path d={`M60 ${FY} L540 470 L1020 ${FY} Z`} fill="#c9a77c" stroke={N} strokeWidth={8} strokeLinejoin="round"/>
   <path d={`M60 ${FY} L540 470 L1020 ${FY}`} stroke="#7a2e1e" strokeWidth={26} fill="none" strokeLinejoin="round"/>
   {[...Array(6)].map((_,i)=><line key={'bm'+i} x1={240+i*120} y1={FY-10} x2={240+i*120} y2={FY-60-((i<3?i:5-i)*80)} stroke="#a07d55" strokeWidth={10}/>)}
   <line x1={BX} y1={560} x2={BX} y2={BY-70} stroke={N} strokeWidth={5}/>
   <Bulb x={BX} y={BY} t={t} on={t>=s(13)-.05&&t<s(14)?1:(t<s(3)&&t>=s(2)+.3?.6:0)} warm={res(14)&&t<s(15)?1:0} cold={res(15)&&t<s(16)?1:0}/>
   <rect x={60} y={FY} width={960} height={26} fill="#7a4a26" stroke={N} strokeWidth={6}/>
   <rect x={60} y={FY+26} width={960} height={GY-FY-26} fill="#f1e3c8" stroke={N} strokeWidth={8}/>
   <rect x={60} y={GY-40} width={960} height={40} fill="#c49a6c" stroke={N} strokeWidth={6}/>
   {/* Treppe rechts */}
   {[...Array(7)].map((_,i)=><rect key={'tr'+i} x={760+i*34} y={GY-40-(i+1)*70} width={260-i*34} height={70} fill="#b07d4f" stroke={N} strokeWidth={5}/>)}
   {/* Schalter */}
   {[1,2,3].map((n,i)=><Switch key={n} x={230+i*130} y={1130} n={n} on={(n===1&&sw1)||(n===2&&sw2)} hi={t>=s(1)&&t<s(2)}/>)}
   {/* Fragezeichen-Leitungen (Setup) */}
   {t>=s(2)&&t<s(5)&&[0,1,2].map(i=><path key={'wl'+i} d={`M${230+i*130} 1050 Q${230+i*130} 960 ${BX} 830`} stroke={Y} strokeWidth={6} strokeDasharray="14 12" fill="none" opacity={PB(t,s(2)+i*.15,.3)*.9}/>)}
   {/* Dachboden verdeckt */}
   {dark>0&&<g opacity={dark}><path d={`M60 ${FY} L540 470 L1020 ${FY} Z`} fill="#0d1325"/><text x={BX} y={800} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={200} fill="#fff" opacity={.9}>?</text></g>}
   {/* Nur einmal */}
   {t>=s(4)&&t<s(5)+.2&&<g transform={`translate(890 1060) scale(${PB(t,s(4),.35)})`}><circle r={70} fill={R} stroke={N} strokeWidth={7}/><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={72} fill="#fff">1×</text></g>}
   {/* Uhr 5 Minuten */}
   {clk&&<g transform={`translate(600 1110) scale(${PB(t,s(10)+.3,.35)})`}><circle r={70} fill="#fff" stroke={N} strokeWidth={8}/><line x1={0} y1={0} x2={50*Math.sin((t-s(10))*4)} y2={-50*Math.cos((t-s(10))*4)} stroke={R} strokeWidth={8} strokeLinecap="round"/><circle r={8} fill={N}/><text y={120} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill="#fff" stroke={N} strokeWidth={8} paintOrder="stroke">5 MIN</text></g>}
   {/* Person */}
   <g transform={`translate(${px} ${py}) scale(1) translate(${-px} ${-py})`}><Hiker x={px} y={py} {...GIRL} step={climb>0&&climb<1?Math.floor(t*8)%2:0} face={climb>0?6:-6}/></g>
   {/* Ergebnis-Karten */}
   {[13,14,15].map((k,i)=>res(k)?<g key={'rs'+k} transform={`translate(${200+i*340} 1690) scale(${PB(t,s(k),.35)})`}><rect x={-150} y={-150} width={300} height={300} rx={28} fill="#fff" stroke={k===14&&t>=s(16)?Y:N} strokeWidth={k===14&&t>=s(16)?12:7}/>
     <Bulb x={0} y={-10} t={t} s={.9} on={k===13?1:0} warm={k===14?1:0} cold={k===15?1:0}/>
     <rect x={-60} y={92} width={120} height={70} rx={35} fill={N}/><text y={144} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill={Y}>{[2,1,3][i]}</text></g>:null)}
   {vign}
   {t<s(7)-.05&&cards(t,S,X.cards,[5])}
   {t>=s(10)&&cards(t,S,X.cards,[14,16])}
   {t<s(10)-.05&&countdown(t,S,[7,8,9])}
  </svg>
  {cap&&<Caps W={X.W} t={t}/>}
  {t>=s(16)-.1&&<div style={{position:'absolute',left:0,right:0,top:1520,textAlign:'center'}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'14px 30px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(16)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {X.emo} 💡 / 🔥</span></div>}
 </AbsoluteFill>;
};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:400,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const SW:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Schalter2 lang={lang} cap={cap}/>;
