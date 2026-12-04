import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,sents,countdown,stamp,fig,flash,vign} from './kit';
import WD from './w_seh_de.json'; import WE from './w_seh_en.json'; import WS from './w_seh_es.json'; import WP from './w_seh_pt.json'; import WF from './w_seh_fr.json';
// „5 Seh-Tests“ (Farbfeld, Blinder Fleck, Ampel-Doppeltipp, Rubin-Vase, Rotierende-Schlangen-Täuschung). 36-Satz-Gerüst.
// P1 Schatten der Tasse (3) · P2 fehlender Buchstabe Wochentage · P3 Bildschirm gedrückt halten · P4 Genie oder Kartoffel (Kommentar) · P5 Ebbinghaus-Kreise (gleich groß)
const BR={n:'',c:'#b08d57',hair:'short',hc:'#4a3728',skin:'#f1c7a3',h:520};
const L:any={
 de:{shr:"📤 SCHICK'S JEMANDEM MIT SCHLECHTEN AUGEN",W:WD,lbl:'TEST',last:'LETZTER TEST',q:['WELCHES FELD HAT EINE ANDERE FARBE?','LINKES AUGE ZU · SCHAU AUFS KREUZ · HANDY NÄHER','BIST DU SCHNELL?','VASE ODER ZWEI GESICHTER?','BEWEGEN SICH DIE KREISE?'],
  nr:'GEFUNDEN ✓',exp:'DER KLEINE UNTERSCHIED',found:'PUNKT WEG ✓',tap:'2× TIPPEN BEI GRÜN',pass:'GRÜN ✓',fin:'STANDBILD ✓',b1:'VASE',b2:'GESICHTER',
  end:['WIE VIELE','HAST DU GESCHAFFT?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SPEICHERN',name:'KOMMISSAR BRANDT',intro:'NUR 5 % SCHAFFEN ALLE'},
 en:{shr:'📤 SEND THIS TO SOMEONE WITH BAD EYES',W:WE,lbl:'TEST',last:'FINAL TEST',q:['WHICH SQUARE IS A DIFFERENT COLOR?','LEFT EYE CLOSED · LOOK AT THE CROSS · PHONE CLOSER','ARE YOU FAST?','VASE OR TWO FACES?','ARE THE CIRCLES MOVING?'],
  nr:'FOUND IT ✓',exp:'THE TINY DIFFERENCE',found:'DOT GONE ✓',tap:'DOUBLE TAP ON GREEN',pass:'GREEN ✓',fin:'STILL IMAGE ✓',b1:'VASE',b2:'FACES',
  end:['HOW MANY','DID YOU PASS?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SAVE',name:'INSPECTOR BRADLEY',intro:'ONLY 5% PASS THEM ALL'},
 es:{shr:'📤 MÁNDALO A ALGUIEN CON MALA VISTA',W:WS,lbl:'PRUEBA',last:'ÚLTIMA PRUEBA',q:['¿QUÉ CUADRO TIENE OTRO COLOR?','OJO IZQUIERDO CERRADO · MIRA LA CRUZ · ACERCA EL MÓVIL','¿ERES RÁPIDO?','¿JARRÓN O DOS CARAS?','¿SE MUEVEN LOS CÍRCULOS?'],
  nr:'¡ESTE! ✓',exp:'LA PEQUEÑA DIFERENCIA',found:'¡DESAPARECE! ✓',tap:'TOCA 2 VECES EN VERDE',pass:'¡VERDE! ✓',fin:'¡IMAGEN QUIETA! ✓',b1:'JARRÓN',b2:'CARAS',
  end:['¿CUÁNTAS','SUPERASTE?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'GUARDAR',name:'INSPECTOR BERMÚDEZ',intro:'SOLO EL 5 % LAS SUPERA'},
 pt:{shr:'📤 MANDA PRA ALGUÉM COM VISTA RUIM',W:WP,lbl:'TESTE',last:'ÚLTIMO TESTE',q:['QUAL QUADRADO TEM OUTRA COR?','OLHO ESQUERDO FECHADO · OLHE A CRUZ · CELULAR MAIS PERTO','VOCÊ É RÁPIDO?','VASO OU DOIS ROSTOS?','OS CÍRCULOS ESTÃO SE MEXENDO?'],
  nr:'ESSE! ✓',exp:'A PEQUENA DIFERENÇA',found:'SUMIU ✓',tap:'TOQUE 2 VEZES NO VERDE',pass:'VERDE ✓',fin:'IMAGEM PARADA ✓',b1:'VASO',b2:'ROSTOS',
  end:['QUANTOS','VOCÊ PASSOU?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SALVAR',name:'DELEGADO BARBOSA',intro:'SÓ 5 % PASSAM EM TODOS'},
 fr:{shr:'📤 ENVOIE ÇA À QUELQU\'UN QUI VOIT MAL',W:WF,lbl:'TEST',last:'DERNIER TEST',q:['QUELLE CASE A UNE AUTRE COULEUR ?',"ŒIL GAUCHE FERMÉ · REGARDE LA CROIX · TÉLÉPHONE PLUS PRÈS",'TU ES RAPIDE ?','UN VASE OU DEUX VISAGES ?','LES CERCLES BOUGENT-ILS ?'],
  nr:'TROUVÉ ✓',exp:'LA PETITE DIFFÉRENCE',found:'DISPARU ✓',tap:'TAPE 2 FOIS AU VERT',pass:'VERT ✓',fin:'IMAGE FIXE ✓',b1:'VASE',b2:'VISAGES',
  end:['COMBIEN','AS-TU RÉUSSI ?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'ENREGISTRER',name:'COMMISSAIRE BERNARD',intro:'SEULS 5 % RÉUSSISSENT TOUT'},
};
// Phasen: Start-Satz je Prüfung, Countdown-Sätze, Antwort-Satz
const PH=[{s:0,cd:[4,5,6],a:7,end:9},{s:9,cd:[11,12,13],a:14,end:15},{s:15,cd:[18,19,20],a:21,end:22},{s:22,cd:[],a:25,end:26},{s:26,cd:[28,29,30],a:31,end:32}];
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
// ---------- Bühnen ----------
const panel=(ch:any,op=1)=><g opacity={op}><rect x={84} y={486} width={912} height={700} rx={40} fill="#000" opacity={.3} transform="translate(10 16)"/><rect x={84} y={486} width={912} height={700} rx={40} fill="url(#pan)" stroke={N} strokeWidth={10}/>{ch}</g>;
const numc=(x:number,y:number,n:number,hi=false)=><g transform={`translate(${x} ${y})`}><circle r={40} fill={hi?G:N} stroke="#fff" strokeWidth={5}/><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff">{n}</text></g>;

// P1 Farbfeld 6x6, Feld (r3,c4) heller
const P1=(t:number,ans:number)=>panel(<g>{[...Array(6)].map((_,r)=>[...Array(6)].map((_,c)=>{const odd=r===3&&c===4;return <rect key={r+'_'+c} x={168+c*124} y={500+r*112} width={108} height={98} rx={16} fill={odd?'#e9653f':'#e4572e'} stroke={odd&&t>=ans?'#fff':'none'} strokeWidth={10}/>;}))}
 {t>=ans&&<circle cx={168+4*124+54} cy={500+3*112+49} r={95} fill="none" stroke="#fff" strokeWidth={8} opacity={.9} strokeDasharray={`${600*cl((t-ans)/.4)} 700`}/>}</g>);
// P2 Blinder Fleck: Kreuz links, Punkt rechts
const P2=(t:number,ans:number,X:any)=>{const fade=t>=ans?1-cl((t-ans)/.6):1;return panel(<g><rect x={110} y={640} width={860} height={400} rx={30} fill="#fff" stroke={N} strokeWidth={8}/>
 <path d="M200 840 h70 M235 805 v70" stroke={N} strokeWidth={16} strokeLinecap="round"/><circle cx={850} cy={840} r={48} fill={N} opacity={fade}/>
 <g transform="translate(540 580)" opacity={.95}><ellipse rx={70} ry={38} fill="#fff" stroke={N} strokeWidth={6}/><circle r={22} fill={N}/><path d="M-90 -10 L90 10" stroke={R} strokeWidth={10} strokeLinecap="round" transform="translate(-0 0)" opacity={0}/></g></g>);};
// P3 Ampel
const P3=(t:number,a:number,ok:number)=>{const g=t>=ok;const yel=!g&&t>=ok-1.2;return panel(<g transform="translate(540 836)"><rect x={-110} y={-300} width={220} height={600} rx={50} fill="#222c3a" stroke={N} strokeWidth={10}/>
 {[['#e63946',-190,!g&&!yel],['#ffc93c',0,yel],['#2ecc71',190,g]].map(([c,y,on]:any,k)=><circle key={k} cx={0} cy={y} r={75} fill={c} opacity={on?1:.18} stroke={N} strokeWidth={6}/>)}
 {g&&<circle cx={0} cy={190} r={75+60*cl((t-ok)/.5)} fill="none" stroke="#2ecc71" strokeWidth={10} opacity={1-cl((t-ok)/.5)}/>}</g>);};
// P4 Rubin-Vase
const P4=(t:number,a:number,X:any)=>{const p=PB(t,a,.4);const half="M0 0 L125 0 Q120 50 108 85 Q100 110 62 140 Q60 152 88 160 Q76 172 72 182 Q86 190 86 196 Q74 204 76 214 Q92 228 90 250 Q86 268 115 300 Q140 340 150 410 L0 410Z";
 return panel(<g transform={`translate(540 560) scale(${p})`}><rect x={-330} y={-40} width={660} height={500} rx={30} fill={N}/><path d={half} fill="#fff"/><path d={half} fill="#fff" transform="scale(-1 1)"/>
  <g transform="translate(-230 530)"><rect x={-110} y={-40} width={220} height={70} rx={18} fill={C} stroke={N} strokeWidth={6}/><text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={38} fill={N}>{X.b1}</text></g>
  <g transform="translate(230 530)"><rect x={-130} y={-40} width={260} height={70} rx={18} fill={C} stroke={N} strokeWidth={6}/><text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={38} fill={N}>{X.b2}</text></g></g>);};
// P5 Rotierende Schlangen (statisch!)
const SC=['#111','#1f4bd1','#fff','#f2c40f'];
const snake=(cx:number,cy:number,R0:number)=>{const out:any[]=[];[1,.75,.5,.25].forEach((f,ri)=>{const r=R0*f,n=24;for(let k=0;k<n;k++){const a0=k/n*Math.PI*2,a1=(k+1)/n*Math.PI*2;const r2=R0*(f-.25);const col=SC[(ri%2?3-k%4:k%4)];
  out.push(<path key={ri+'_'+k} d={`M${cx+Math.cos(a0)*r2} ${cy+Math.sin(a0)*r2} L${cx+Math.cos(a0)*r} ${cy+Math.sin(a0)*r} A${r} ${r} 0 0 1 ${cx+Math.cos(a1)*r} ${cy+Math.sin(a1)*r} L${cx+Math.cos(a1)*r2} ${cy+Math.sin(a1)*r2}Z`} fill={col}/>);}});return out;};
const P5=(t:number,ans:number)=>panel(<g><rect x={84} y={486} width={912} height={700} rx={40} fill="#2d7a3e"/>{snake(320,680,150)}{snake(760,680,150)}{snake(320,1000,150)}{snake(760,1000,150)}</g>);
// Untertitel (Test): aktueller Satz, Wort für Wort, aktuelles Wort gelb
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;const seg=w.slice(a,Math.min(w.length,a+4));
 return <div style={{position:'absolute',left:60,right:60,top:1300,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:60,lineHeight:1.1,whiteSpace:'nowrap',color:'#fff',WebkitTextStroke:`12px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .2em',color:a+k===i?Y:'#fff',transform:a+k===i?'scale(1.08)':'none'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const Seh:React.FC<{lang:string;cap?:boolean}>=({lang,cap})=>{
 const X=L[lang];const t=useCurrentFrame()/30;const S=sents(X.W);const s=(k:number)=>S[k].a;const D=X.W.duration;
 let cur=PH.findIndex((p,i)=>t>=s(p.s)-(i===0?9:.15)&&t<s(p.end)-.15);const outro=t>=s(32)-.15;if(outro)cur=-1;
 const done=(i:number)=>t>=s(PH[i].a);const ph=cur>=0?PH[cur]:null;const ansT=ph?s(ph.a)-.05:99;
 const cdOn=ph&&ph.cd.length&&t>=s(ph.cd[0])-.05&&t<s(ph.a)-.05;
 const qOn=ph&&!cdOn&&!(t>=ansT&&t<ansT+1.5&&cur!==3);
 const loop=t>D-.5;
 let stage:any=null;
 if(cur===0||loop)stage=P1(t,loop?99:ansT);if(cur===1)stage=P2(t,ansT,X);if(cur===2)stage=P3(t,s(17),ansT);if(cur===3)stage=P4(t,s(22)+.15,X);if(cur===4)stage=P5(t,ansT);
 const pop=ph?PB(t,s(ph.s)-.2,.35):0;
 return <AbsoluteFill style={{background:'#16294a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <radialGradient id="bgp" cx=".5" cy=".3" r=".9"><stop offset="0" stopColor="#2c4f86"/><stop offset=".6" stopColor="#1a3260"/><stop offset="1" stopColor="#0c1934"/></radialGradient>
    <linearGradient id="pan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#36537f"/><stop offset="1" stopColor="#223a62"/></linearGradient>
    <linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd0f5" stopOpacity=".85"/><stop offset="1" stopColor="#2f86c9" stopOpacity=".9"/></linearGradient>
    <filter id="bk"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves={2} seed={Math.floor(t*12)}/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .05 0"/></filter>
   </defs>
   <rect width={1080} height={1920} fill="url(#bgp)"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(rnd(i)*1080+t*8*(i%3-1))%1080} cy={rnd(i+40)*1900} r={40+rnd(i+9)*90} fill="#9cc3ff" opacity={.06+.04*Math.sin(t+i)} filter="url(#bk)"/>)}
   {stage&&<g transform={`translate(540 836) scale(${cur===0&&!loop?1:.96+.04*pop}) translate(-540 -836)`}>{stage}</g>}
   {/* Fortschritt */}
   {[0,1,2,3,4].map(i=>{const ok=done(i);const act=cur===i;return <g key={i} transform={`translate(${430+i*120} 1560)`}><circle r={46} fill={ok?G:act?Y:'#2e4a78'} stroke={N} strokeWidth={7}/><text y={19} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={ok?'#fff':N}>{ok?'✓':i+1}</text></g>;})}
   <ellipse cx={200} cy={1870} rx={150} ry={26} fill="#000" opacity={.4}/>
   {fig(200,1870,'seh_'+lang,BR,X.name,.85,{hat:'black',look:8,arm:(t>=ansT&&t<ansT+2.5)||outro?'up':'down'})}
   {vign}
   <rect width={1080} height={1920} filter="url(#grain)"/>
   {cdOn&&countdown(t,S,ph!.cd)}
   {ph&&cur<3&&stamp(t,ansT,1.4,[X.nr,X.found,X.pass][cur],Math.max(520,[X.nr,X.found,X.pass][cur].length*52+120),80)}
   {cur===4&&stamp(t,ansT,1.6,X.fin,Math.max(480,X.fin.length*56+120),86)}
   {flash(t,ph?s(ph.a):-9)}
  </svg>
  {ph&&<div style={{position:'absolute',left:0,right:0,top:96,textAlign:'center',transform:`scale(${pop})`}}>
   <span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:44,padding:'8px 28px',borderRadius:18,border:`6px solid ${N}`}}>{cur===4?X.last:`${X.lbl} ${cur+1}/5`}</span></div>}
  {qOn&&<div style={{position:'absolute',left:90,right:90,top:200,textAlign:'center',transform:`scale(${pop})`}}>
   <span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:X.q[cur].length>26?54:62,lineHeight:1.12,padding:'20px 34px',borderRadius:28,border:`7px solid ${N}`,boxShadow:'0 10px 0 #0b1d33'}}>{X.q[cur]}</span></div>}
  {cur===0&&t<s(2)&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:R,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:48,padding:'10px 30px',borderRadius:20,border:`6px solid ${N}`,transform:`rotate(-3deg) scale(${PB(t,.1,.35)})`}}>{X.intro}</span></div>}
  {cur===0&&t>=s(8)-.1&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(8)-.1,.3)})`}}>{X.exp}</span></div>}
  {cur===2&&t>=s(17)-.1&&t<ansT&&<div style={{position:'absolute',left:0,right:0,top:1214,textAlign:'center'}}><span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:52,padding:'8px 30px',borderRadius:18,border:`6px solid ${N}`}}>{X.tap}</span></div>}
  {outro&&!loop&&<div style={{position:'absolute',left:90,right:90,top:300,textAlign:'center'}}>
   <div style={{transform:`scale(${PB(t,s(32)-.15,.4)})`}}><div style={{fontFamily:FONT,fontWeight:700,fontSize:96,color:Y,lineHeight:1.05,textShadow:'0 8px 0 #0b1d33'}}>{X.end[0]}<br/>{X.end[1]}</div>
    <div style={{marginTop:36,display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:62,padding:'12px 34px',borderRadius:26,border:`8px solid ${N}`}}>{X.endS}</div></div>
   {t>=s(34)-.1&&<div style={{marginTop:70,transform:`scale(${PB(t,s(34)-.1,.35)})`}}><svg width={120} height={152} viewBox="-75 -95 150 190"><path d="M-60 -85 h120 v170 l-60 -45 l-60 45Z" fill={Y} stroke={N} strokeWidth={9} strokeLinejoin="round"/></svg>
    <div style={{display:'inline-block',marginTop:10,background:'#fff',color:N,fontFamily:FONT,fontWeight:700,fontSize:56,padding:'8px 30px',borderRadius:18,border:`6px solid ${N}`}}>{X.save}</div></div>}
   
  </div>}
  {outro&&!loop&&t>=s(33)-.1&&<div style={{position:'absolute',left:0,right:0,top:1130,textAlign:'center'}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(33)-.1,.35)})`}}>{X.shr}</span></div>}
    {cap&&<Caps W={X.W} t={t}/>}
 </AbsoluteFill>;
};
export const SehDE:React.FC=()=><Seh lang="de"/>; export const SehEN:React.FC=()=><Seh lang="en"/>;
export const SehES:React.FC=()=><Seh lang="es"/>; export const SehPT:React.FC=()=><Seh lang="pt"/>;
export const SehFR:React.FC=()=><Seh lang="fr"/>;
