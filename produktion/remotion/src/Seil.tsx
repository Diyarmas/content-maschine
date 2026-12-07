import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,sents,countdown,stamp,fig,flash,vign} from './kit';
import WD from './w_seil_de.json'; import WE from './w_seil_en.json'; import WS from './w_seil_es.json'; import WP from './w_seil_pt.json'; import WF from './w_seil_fr.json';
// Paradox „Seil um die Erde“ (+1 m → +16 cm). 17 Sätze wie Papier: 0 Frage · 1-2 Optionen · 3-5 CD · 6 Antwort · 7-12 Erklärung · 13 Fast alle falsch · 14-16 Outro
const BR={n:'',c:'#b08d57',hair:'short',hc:'#4a3728',skin:'#f1c7a3',h:520};
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const L:any={
 de:{W:WD,q:'SEIL UM DIE ERDE + 1 METER: PASST EINE KATZE DRUNTER?',a:'NEIN',b:'JA',l1:'+1 M SEIL',l3:'≈ 16 CM HÖHER',tb:'TENNISBALL: AUCH 16 CM',eq:'GRÖSSE EGAL!',real:'FAST ALLE TIPPEN FALSCH',end:["HÄTTEST DU'S",'GEWUSST?'],endS:'JA / NEIN 👇',shr:"📤 SCHICK'S DEM, DER ES NICHT GLAUBT",dec:',',name:'KOMMISSAR BRANDT',ok:'KATZE PASST ✓'},
 en:{W:WE,q:'ROPE AROUND EARTH + 1 METER: CAN A CAT FIT UNDER?',a:'NO',b:'YES',l1:'+1 M ROPE',l3:'≈ 16 CM HIGHER',tb:'TENNIS BALL: ALSO 16 CM',eq:'SIZE DOES NOT MATTER!',real:'ALMOST EVERYONE GUESSES WRONG',end:['DID YOU','KNOW?'],endS:'YES / NO 👇',shr:"📤 SEND THIS TO SOMEONE WHO WON'T BELIEVE IT",dec:'.',name:'INSPECTOR BRADLEY',ok:'CAT FITS ✓'},
 es:{W:WS,q:'CUERDA A LA TIERRA + 1 METRO: ¿CABE UN GATO DEBAJO?',a:'NO',b:'SÍ',l1:'+1 M DE CUERDA',l3:'≈ 16 CM MÁS ALTA',tb:'PELOTA DE TENIS: 16 CM',eq:'¡DA IGUAL EL TAMAÑO!',real:'CASI TODOS FALLAN',end:['¿LO','SABÍAS?'],endS:'SÍ / NO 👇',shr:'📤 MÁNDASELO A QUIEN NO SE LO CREA',dec:',',name:'INSPECTOR BERMÚDEZ',ok:'¡EL GATO PASA! ✓'},
 pt:{W:WP,q:'CORDA NA TERRA + 1 METRO: PASSA UM GATO POR BAIXO?',a:'NÃO',b:'SIM',l1:'+1 M DE CORDA',l3:'≈ 16 CM MAIS ALTA',tb:'BOLA DE TÊNIS: 16 CM',eq:'O TAMANHO NÃO IMPORTA!',real:'QUASE TODO MUNDO ERRA',end:['VOCÊ','SABIA?'],endS:'SIM / NÃO 👇',shr:'📤 MANDA PRA QUEM NÃO VAI ACREDITAR',dec:',',name:'DELEGADO BARBOSA',ok:'O GATO PASSA ✓'},
 fr:{W:WF,q:'CORDE AUTOUR DE LA TERRE + 1 MÈTRE : UN CHAT PEUT-IL PASSER ?',a:'NON',b:'OUI',l1:'+1 M DE CORDE',l3:'≈ 16 CM PLUS HAUT',tb:'BALLE DE TENNIS : 16 CM AUSSI',eq:'LA TAILLE NE COMPTE PAS !',real:'PRESQUE TOUT LE MONDE SE TROMPE',end:['TU LE','SAVAIS ?'],endS:'OUI / NON 👇',shr:"📤 ENVOIE ÇA À QUELQU'UN QUI NE LE CROIRA PAS",dec:',',name:'COMMISSAIRE BERNARD',ok:'LE CHAT PASSE ✓'},
};
const fmt=(mm:number,dec:string)=>{let v:number,u:string;if(mm<10){v=mm;u='mm'}else if(mm<1000){v=mm/10;u='cm'}else if(mm<1e6){v=mm/1000;u='m'}else{v=mm/1e6;u='km'};const s=v<10?(dec===','?v.toFixed(1).replace('.',','):v.toFixed(1)):Math.round(v).toLocaleString(dec===','?'de-DE':'en-US');return s+' '+u;};
export const Seil:React.FC<{lang:string}>=({lang})=>{
 const X=L[lang];const t=useCurrentFrame()/30;const S=sents(X.W);const s=(k:number)=>S[k].a;const D=X.W.duration;
 const ans=s(6)-.05;const e7=Math.max(s(7)-.1,ans+1.6);const cdOn=t>=s(3)-.05&&t<ans;const expl=t>=e7&&t<s(14)-.15;const outro=t>=s(14)-.15&&t<D-.5;const loop=t>=D-.5;
 const seg=(a:number,b:number,n0:number,n1:number)=>n0+(n1-n0)*cl((t-a)/(b-a));
 let n=0;if(t>=s(8))n=seg(s(8),s(9),0,10);if(t>=s(9))n=seg(s(9),s(10),10,20);if(t>=s(10))n=seg(s(10),s(11),20,30);if(t>=s(11))n=seg(s(11),s(12)+1.5,30,42);
 const nn=Math.floor(n);const mm=0.1*Math.pow(2,nn);const Yn=(k:number)=>1430-k/42*930;
 const quiz=!expl&&!outro;
 return <AbsoluteFill style={{background:'#0e1a3a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs><radialGradient id="bgs" cx=".5" cy=".2" r="1"><stop offset="0" stopColor="#24307a"/><stop offset=".6" stopColor="#131c4a"/><stop offset="1" stopColor="#070b22"/></radialGradient></defs>
   <rect width={1080} height={1920} fill="url(#bgs)"/>
   {[...Array(70)].map((_,i)=><circle key={i} cx={rnd(i)*1080} cy={rnd(i+50)*1900} r={1+rnd(i+9)*2.5} fill="#fff" opacity={.3+.4*Math.abs(Math.sin(t*1.5+i))}/>)}
   {(quiz||expl)&&(()=>{const ex=expl?1:0;const cx=ex?720:540,cy=ex?1230:860,r=ex?190:250;const lift=t>=ans?Math.min(1,(t-ans)/.6)*(ex?26:30):0;return <g>
     <circle cx={cx} cy={cy} r={r} fill="#2f7de1" stroke="#0b1530" strokeWidth={6}/><path d={`M${cx-r*.6} ${cy-r*.3} q${r*.3} -${r*.4} ${r*.7} -${r*.1} q${r*.2} ${r*.3} -${r*.1} ${r*.5} q-${r*.4} ${r*.1} -${r*.6} -${r*.4}Z`} fill="#3fb26a"/><path d={`M${cx+r*.2} ${cy+r*.2} q${r*.3} -${r*.2} ${r*.5} ${r*.1} q-${r*.1} ${r*.4} -${r*.4} ${r*.4}Z`} fill="#3fb26a"/>
     <circle cx={cx} cy={cy} r={r+6+lift} fill="none" stroke={Y} strokeWidth={10}/>
     <text x={cx} y={cy+r+6+lift+(t>=ans?-2:60)} textAnchor="middle" fontSize={t>=ans?50:56} opacity={t>=ans?1:.9}>🐱</text>
     {t>=ans&&<g><line x1={cx+r*.72} y1={cy+r*.72} x2={cx+(r+lift)*.72} y2={cy+(r+lift)*.72} stroke="#fff" strokeWidth={4}/><text x={cx+(r+lift)*.72+14} y={cy+(r+lift)*.72+40} fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff">16 cm</text></g>}</g>;})()}
   <ellipse cx={200} cy={1870} rx={150} ry={26} fill="#000" opacity={.4}/>
   {fig(200,1870,'seil_'+lang,BR,X.name,.85,{hat:'black',look:8,arm:(t>=ans&&t<ans+2.5)||outro?'up':'down',grin:t>=ans})}
   {vign}
   {cdOn&&countdown(t,S,[3,4,5])}
   {stamp(t,ans,1.5,X.ok,Math.max(460,X.ok.length*50+120),84)}
   {flash(t,s(6))}
   {t>=s(12)&&t<s(12)+.6&&<rect width={1080} height={1920} fill="#fff" opacity={.4*(1-(t-s(12))/.6)}/>}
  </svg>
  {(quiz||loop)&&!cdOn&&!(t>=ans&&t<e7)&&<div style={{position:'absolute',left:70,right:70,top:150,textAlign:'center',transform:`scale(${PB(t,0,.35)})`}}><span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:68,lineHeight:1.1,padding:'26px 34px',borderRadius:30,border:`8px solid ${N}`,boxShadow:'0 10px 0 #050a1c'}}>{X.q}</span></div>}
  {(quiz||loop)&&<div style={{position:'absolute',left:90,right:90,top:1120,display:'flex',gap:40,justifyContent:'center'}}>
    {[[X.a,s(1)],[X.b,s(2)]].map(([txt,a]:any,k)=>{const win=k===1&&t>=ans&&!loop;const lose=k===0&&t>=ans&&!loop;return <div key={k} style={{flex:1,textAlign:'center',transform:`scale(${loop?1:PB(t,a-.1,.35)})`,opacity:lose?.35:1}}><div style={{background:win?G:'#fff',color:win?'#fff':N,border:`8px solid ${N}`,borderRadius:28,padding:'22px 10px',fontFamily:FONT,fontWeight:700,fontSize:56,whiteSpace:'nowrap'}}><span style={{color:win?'#fff':R}}>{k?'B':'A'}</span> {txt}</div></div>;})}</div>}
  {expl&&<div style={{position:'absolute',left:60,top:330,width:960}}>
    {[[X.l1,e7,Y,96],['1 m ÷ 2π ≈ '+(X.dec===','?'0,16':'0.16')+' m',s(8)-.1,'#fff',70],[X.l3,s(9)-.1,'#7ee0a0',80]].map(([txt,a,c,fs]:any,k)=>t>=a&&<div key={k} style={{fontFamily:FONT,fontWeight:700,fontSize:fs,color:c,lineHeight:1.15,transform:`scale(${PB(t,a,.35)})`,transformOrigin:'0% 50%',textShadow:'0 6px 0 #050a1c'}}>{txt}</div>)}
    {t>=s(10)-.1&&<div style={{marginTop:24,display:'inline-block',background:R,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:52,padding:'8px 26px',borderRadius:20,border:`6px solid ${N}`,transform:`rotate(-3deg) scale(${PB(t,s(10)-.1,.35)})`}}>{X.eq}</div>}
    {t>=s(11)-.1&&<div style={{marginTop:30,fontFamily:FONT,fontWeight:700,fontSize:56,color:'#fff',transform:`scale(${PB(t,s(11)-.1,.35)})`,transformOrigin:'0% 50%'}}>🎾 {X.tb}</div>}
    {t>=s(13)-.1&&<div style={{marginTop:30,display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:48,padding:'8px 26px',borderRadius:20,border:`6px solid ${N}`,transform:`scale(${PB(t,s(13)-.1,.35)})`}}>{X.real}</div>}
  </div>}
  {outro&&<div style={{position:'absolute',left:90,right:90,top:480,textAlign:'center'}}><div style={{transform:`scale(${PB(t,s(14)-.15,.4)})`}}>
    <div style={{fontFamily:FONT,fontWeight:700,fontSize:110,color:Y,lineHeight:1.05,textShadow:'0 8px 0 #050a1c'}}>{X.end[0]}<br/>{X.end[1]}</div>
    <div style={{marginTop:40,display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:72,padding:'12px 40px',borderRadius:26,border:`8px solid ${N}`}}>{X.endS}</div></div>
    {t>=s(16)-.1&&<div style={{marginTop:70}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:42,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(16)-.1,.35)})`}}>{X.shr}</span></div>}</div>}
 </AbsoluteFill>;
};
export const SeilDE:React.FC=()=><Seil lang="de"/>; export const SeilEN:React.FC=()=><Seil lang="en"/>; export const SeilES:React.FC=()=><Seil lang="es"/>; export const SeilPT:React.FC=()=><Seil lang="pt"/>;
export const SeilFR:React.FC=()=><Seil lang="fr"/>;
