import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,sents,countdown,stamp,fig,flash,vign} from './kit';
import WD from './w_papier_de.json'; import WE from './w_papier_en.json'; import WS from './w_papier_es.json'; import WP from './w_papier_pt.json'; import WF from './w_papier_fr.json';
// Paradox „Papier bis zum Mond“ (42 Faltungen). 17 Sätze: 0 Frage · 1-2 Optionen · 3-5 CD · 6 Antwort · 7-12 Erklärung (10/20/30/42) · 13 in echt ~7 · 14-16 Outro
const BR={n:'',c:'#b08d57',hair:'short',hc:'#4a3728',skin:'#f1c7a3',h:520};
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const L:any={
 de:{W:WD,q:'WIE OFT FALTEN, BIS DAS PAPIER ZUM MOND REICHT?',a:'1.000.000×',b:'42×',fold:'FALTUNGEN',th:'DICKE',mk:['1 BLATT','10 CM','100 M','100 KM','MOND'],real:'IN ECHT: NUR ~7×',end:["HÄTTEST DU'S",'GEWUSST?'],endS:'JA / NEIN 👇',shr:"📤 SCHICK'S DEM, DER ES NICHT GLAUBT",dec:',',name:'KOMMISSAR BRANDT'},
 en:{W:WE,q:'HOW MANY FOLDS TO REACH THE MOON?',a:'1,000,000×',b:'42×',fold:'FOLDS',th:'THICKNESS',mk:['1 SHEET','10 CM','100 M','100 KM','MOON'],real:'IN REAL LIFE: ~7×',end:['DID YOU','KNOW?'],endS:'YES / NO 👇',shr:"📤 SEND THIS TO SOMEONE WHO WON'T BELIEVE IT",dec:'.',name:'INSPECTOR BRADLEY'},
 es:{W:WS,q:'¿CUÁNTOS DOBLECES PARA LLEGAR A LA LUNA?',a:'1.000.000×',b:'42×',fold:'DOBLECES',th:'GROSOR',mk:['1 HOJA','10 CM','100 M','100 KM','LUNA'],real:'EN LA VIDA REAL: ~7×',end:['¿LO','SABÍAS?'],endS:'SÍ / NO 👇',shr:'📤 MÁNDASELO A QUIEN NO SE LO CREA',dec:',',name:'INSPECTOR BERMÚDEZ'},
 pt:{W:WP,q:'QUANTAS DOBRAS ATÉ A LUA?',a:'1.000.000×',b:'42×',fold:'DOBRAS',th:'ESPESSURA',mk:['1 FOLHA','10 CM','100 M','100 KM','LUA'],real:'NA VIDA REAL: ~7×',end:['VOCÊ','SABIA?'],endS:'SIM / NÃO 👇',shr:'📤 MANDA PRA QUEM NÃO VAI ACREDITAR',dec:',',name:'DELEGADO BARBOSA'},
 fr:{W:WF,q:'COMBIEN DE PLIAGES POUR ATTEINDRE LA LUNE ?',a:'1 000 000×',b:'42×',fold:'PLIAGES',th:'ÉPAISSEUR',mk:['1 FEUILLE','10 CM','100 M','100 KM','LUNE'],real:'EN VRAI : ~7×',end:['TU LE','SAVAIS ?'],endS:'OUI / NON 👇',shr:"📤 ENVOIE ÇA À QUELQU'UN QUI NE LE CROIRA PAS",dec:'fr',name:'COMMISSAIRE BERNARD'},
};
const fmt=(mm:number,dec:string)=>{let v:number,u:string;if(mm<10){v=mm;u='mm'}else if(mm<1000){v=mm/10;u='cm'}else if(mm<1e6){v=mm/1000;u='m'}else{v=mm/1e6;u='km'};const s=v<10?(dec==='.'?v.toFixed(1):v.toFixed(1).replace('.',',')):Math.round(v).toLocaleString(dec==='fr'?'fr-FR':dec===','?'de-DE':'en-US');return s+' '+u;};
export const Papier:React.FC<{lang:string}>=({lang})=>{
 const X=L[lang];const t=useCurrentFrame()/30;const S=sents(X.W);const s=(k:number)=>S[k].a;const D=X.W.duration;
 const ans=s(6)-.05;const cdOn=t>=s(3)-.05&&t<ans;const expl=t>=s(7)-.1&&t<s(14)-.15;const outro=t>=s(14)-.15&&t<D-.5;const loop=t>=D-.5;
 const seg=(a:number,b:number,n0:number,n1:number)=>n0+(n1-n0)*cl((t-a)/(b-a));
 let n=0;if(t>=s(8))n=seg(s(8),s(9),0,10);if(t>=s(9))n=seg(s(9),s(10),10,20);if(t>=s(10))n=seg(s(10),s(11),20,30);if(t>=s(11))n=seg(s(11),s(12)+1.5,30,42);
 const nn=Math.floor(n);const mm=0.1*Math.pow(2,nn);const Yn=(k:number)=>1430-k/42*930;
 const quiz=!expl&&!outro;
 return <AbsoluteFill style={{background:'#0e1a3a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs><radialGradient id="bgs" cx=".5" cy=".2" r="1"><stop offset="0" stopColor="#24307a"/><stop offset=".6" stopColor="#131c4a"/><stop offset="1" stopColor="#070b22"/></radialGradient></defs>
   <rect width={1080} height={1920} fill="url(#bgs)"/>
   {[...Array(70)].map((_,i)=><circle key={i} cx={rnd(i)*1080} cy={rnd(i+50)*1900} r={1+rnd(i+9)*2.5} fill="#fff" opacity={.3+.4*Math.abs(Math.sin(t*1.5+i))}/>)}
   {quiz&&<g transform={`translate(540 ${880+Math.sin(t*2)*8}) rotate(-6)`}><rect x={-170} y={-120} width={340} height={240} fill="#fff" stroke={N} strokeWidth={6}/>{[...Array(6)].map((_,k)=><line key={k} x1={-140} y1={-80+k*34} x2={140} y2={-80+k*34} stroke="#9cb6e0" strokeWidth={4}/>)}<path d="M110 -120 L170 -60 L110 -60Z" fill="#dfe6f2" stroke={N} strokeWidth={5}/></g>}
   {quiz&&<g transform="translate(860 500)"><circle r={70} fill="#f2efe2" stroke={N} strokeWidth={5}/><circle cx={-20} cy={-15} r={14} fill="#d9d3bd"/><circle cx={25} cy={20} r={10} fill="#d9d3bd"/></g>}
   {expl&&<g>
     <line x1={760} y1={Yn(0)} x2={760} y2={Yn(42)-40} stroke="#4a5aa8" strokeWidth={6} strokeDasharray="10 10"/>
     <rect x={735} y={Yn(n)} width={50} height={Yn(0)-Yn(n)} fill="#fff" stroke={N} strokeWidth={4}/>
     {[...Array(Math.min(40,Math.floor((Yn(0)-Yn(n))/14)))].map((_,k)=><line key={k} x1={737} y1={Yn(0)-k*14} x2={783} y2={Yn(0)-k*14} stroke="#9cb6e0" strokeWidth={2}/>)}
     {[0,10,20,30,42].map((k,i)=>{const on=n>=k-.01;return <g key={k} opacity={on?1:.35}><line x1={790} y1={Yn(k)} x2={840} y2={Yn(k)} stroke={on?Y:'#8b95c9'} strokeWidth={5}/>
       {k===42&&<circle cx={930} cy={Yn(k)-10} r={50} fill="#f2efe2" stroke={N} strokeWidth={5}/>}
       <text x={k===42?930:850} y={Yn(k)+(k===42?80:14)} textAnchor={k===42?'middle':'start'} fontFamily={FONT} fontWeight={700} fontSize={38} fill={on?'#fff':'#8b95c9'}>{X.mk[i]}</text></g>;})}
   </g>}
   <ellipse cx={200} cy={1870} rx={150} ry={26} fill="#000" opacity={.4}/>
   {fig(200,1870,'pap_'+lang,BR,X.name,.85,{hat:'black',look:8,arm:(t>=ans&&t<ans+2.5)||outro?'up':'down',grin:t>=ans})}
   {vign}
   {cdOn&&countdown(t,S,[3,4,5])}
   {stamp(t,ans,1.5,'42× ✓',420,110)}
   {flash(t,s(6))}
   {t>=s(12)&&t<s(12)+.6&&<rect width={1080} height={1920} fill="#fff" opacity={.4*(1-(t-s(12))/.6)}/>}
  </svg>
  {(quiz||loop)&&!cdOn&&!(t>=ans&&t<ans+1.5)&&<div style={{position:'absolute',left:70,right:70,top:150,textAlign:'center',transform:`scale(${PB(t,0,.35)})`}}><span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:68,lineHeight:1.1,padding:'26px 34px',borderRadius:30,border:`8px solid ${N}`,boxShadow:'0 10px 0 #050a1c'}}>{X.q}</span></div>}
  {(quiz||loop)&&<div style={{position:'absolute',left:90,right:90,top:1120,display:'flex',gap:40,justifyContent:'center'}}>
    {[[X.a,s(1)],[X.b,s(2)]].map(([txt,a]:any,k)=>{const win=k===1&&t>=ans&&!loop;const lose=k===0&&t>=ans&&!loop;return <div key={k} style={{flex:1,textAlign:'center',transform:`scale(${loop?1:PB(t,a-.1,.35)})`,opacity:lose?.35:1}}><div style={{background:win?G:'#fff',color:win?'#fff':N,border:`8px solid ${N}`,borderRadius:28,padding:'22px 10px',fontFamily:FONT,fontWeight:700,fontSize:56,whiteSpace:'nowrap'}}><span style={{color:win?'#fff':R}}>{k?'B':'A'}</span> {txt}</div></div>;})}</div>}
  {expl&&<div style={{position:'absolute',left:60,top:520,width:620}}>
    <div style={{fontFamily:FONT,fontWeight:700,fontSize:46,color:'#aab6ff'}}>{X.fold}</div>
    <div style={{fontFamily:FONT,fontWeight:700,fontSize:170,color:Y,lineHeight:1,textShadow:'0 8px 0 #050a1c'}}>{nn}</div>
    <div style={{marginTop:30,fontFamily:FONT,fontWeight:700,fontSize:46,color:'#aab6ff'}}>{X.th}</div>
    <div style={{fontFamily:FONT,fontWeight:700,fontSize:nn>=40?84:96,color:'#fff',lineHeight:1.05}}>{fmt(mm,X.dec)}</div>
    {t>=s(13)-.1&&<div style={{marginTop:50,display:'inline-block',background:R,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:50,padding:'10px 28px',borderRadius:20,border:`6px solid ${N}`,transform:`rotate(-3deg) scale(${PB(t,s(13)-.1,.35)})`}}>{X.real}</div>}
  </div>}
  {outro&&<div style={{position:'absolute',left:90,right:90,top:480,textAlign:'center'}}><div style={{transform:`scale(${PB(t,s(14)-.15,.4)})`}}>
    <div style={{fontFamily:FONT,fontWeight:700,fontSize:110,color:Y,lineHeight:1.05,textShadow:'0 8px 0 #050a1c'}}>{X.end[0]}<br/>{X.end[1]}</div>
    <div style={{marginTop:40,display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:72,padding:'12px 40px',borderRadius:26,border:`8px solid ${N}`}}>{X.endS}</div></div>
    {t>=s(16)-.1&&<div style={{marginTop:70}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:42,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(16)-.1,.35)})`}}>{X.shr}</span></div>}</div>}
 </AbsoluteFill>;
};
export const PapierDE:React.FC=()=><Papier lang="de"/>; export const PapierEN:React.FC=()=><Papier lang="en"/>; export const PapierES:React.FC=()=><Papier lang="es"/>; export const PapierPT:React.FC=()=><Papier lang="pt"/>;
export const PapierFR:React.FC=()=><Papier lang="fr"/>;
