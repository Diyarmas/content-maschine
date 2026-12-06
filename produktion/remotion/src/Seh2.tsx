import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,sents,countdown,stamp,fig,flash,vign} from './kit';
import WD from './w_seh2_de.json'; import WE from './w_seh2_en.json'; import WS from './w_seh2_es.json'; import WP from './w_seh2_pt.json'; import WF from './w_seh2_fr.json';
// „5 neue Seh-Tests“ (Stroop, dominantes Auge, Stern-Doppeltipp, Necker-Würfel, schwarzes Finale). 36-Satz-Gerüst.
// P1 Schatten der Tasse (3) · P2 fehlender Buchstabe Wochentage · P3 Bildschirm gedrückt halten · P4 Genie oder Kartoffel (Kommentar) · P5 Ebbinghaus-Kreise (gleich groß)
const BR={n:'',c:'#b08d57',hair:'short',hc:'#4a3728',skin:'#f1c7a3',h:520};
const L:any={
 de:{shr:"📤 SCHICK'S JEMANDEM MIT SCHLECHTEN AUGEN",W:WD,lbl:'TEST',last:'LETZTER TEST',q:['SAG DIE FARBE – NICHT DAS WORT!','HÄNDE-DREIECK · PUNKT ANSCHAUEN · LINKES AUGE ZU','BIST DU SCHNELL?','WÜRFEL VON OBEN ODER VON UNTEN?','WELCHES TIER VERSTECKT SICH HIER?'],
  nr:'GESCHAFFT? ✓',exp:'DIE MEISTEN LESEN DAS WORT',found:'RECHTS = STARKES AUGE ✓',tap:'2× TIPPEN BEIM STERN',pass:'JETZT ✓',fin:'NUR SCHWARZ 😂',b1:'OBEN',b2:'UNTEN',cw:['ROT','BLAU','GRÜN','GELB'],
  end:['WIE VIELE','HAST DU GESCHAFFT?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SPEICHERN',name:'KOMMISSAR BRANDT',intro:'NUR 5 % SCHAFFEN ALLE'},
 en:{shr:'📤 SEND THIS TO SOMEONE WITH BAD EYES',W:WE,lbl:'TEST',last:'FINAL TEST',q:['SAY THE COLOR – NOT THE WORD!','HAND TRIANGLE · LOOK AT THE DOT · CLOSE LEFT EYE','ARE YOU FAST?','CUBE FROM ABOVE OR BELOW?','WHICH ANIMAL IS HIDING HERE?'],
  nr:'DONE? ✓',exp:'MOST PEOPLE READ THE WORD',found:'RIGHT = DOMINANT EYE ✓',tap:'DOUBLE TAP ON THE STAR',pass:'NOW ✓',fin:'JUST BLACK 😂',b1:'ABOVE',b2:'BELOW',cw:['RED','BLUE','GREEN','YELLOW'],
  end:['HOW MANY','DID YOU PASS?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SAVE',name:'INSPECTOR BRADLEY',intro:'ONLY 5% PASS THEM ALL'},
 es:{shr:'📤 MÁNDALO A ALGUIEN CON MALA VISTA',W:WS,lbl:'PRUEBA',last:'ÚLTIMA PRUEBA',q:['¡DI EL COLOR, NO LA PALABRA!','TRIÁNGULO CON LAS MANOS · MIRA EL PUNTO · CIERRA EL OJO IZQUIERDO','¿ERES RÁPIDO?','¿CUBO DESDE ARRIBA O DESDE ABAJO?','¿QUÉ ANIMAL SE ESCONDE AQUÍ?'],
  nr:'¿LO LOGRASTE? ✓',exp:'CASI TODOS LEEN LA PALABRA',found:'DERECHO = DOMINANTE ✓',tap:'TOCA 2 VECES EN LA ESTRELLA',pass:'¡AHORA! ✓',fin:'¡SOLO NEGRO! 😂',b1:'ARRIBA',b2:'ABAJO',cw:['ROJO','AZUL','VERDE','AMARILLO'],
  end:['¿CUÁNTAS','SUPERASTE?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'GUARDAR',name:'INSPECTOR BERMÚDEZ',intro:'SOLO EL 5 % LAS SUPERA'},
 pt:{shr:'📤 MANDA PRA ALGUÉM COM VISTA RUIM',W:WP,lbl:'TESTE',last:'ÚLTIMO TESTE',q:['FALA A COR – NÃO A PALAVRA!','TRIÂNGULO COM AS MÃOS · OLHE O PONTO · FECHE O OLHO ESQUERDO','VOCÊ É RÁPIDO?','CUBO DE CIMA OU DE BAIXO?','QUE ANIMAL ESTÁ ESCONDIDO AQUI?'],
  nr:'CONSEGUIU? ✓',exp:'QUASE TODO MUNDO LÊ A PALAVRA',found:'DIREITO = DOMINANTE ✓',tap:'TOQUE 2 VEZES NA ESTRELA',pass:'AGORA ✓',fin:'SÓ PRETO 😂',b1:'CIMA',b2:'BAIXO',cw:['VERMELHO','AZUL','VERDE','AMARELO'],
  end:['QUANTOS','VOCÊ PASSOU?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SALVAR',name:'DELEGADO BARBOSA',intro:'SÓ 5 % PASSAM EM TODOS'},
 fr:{shr:"📤 ENVOIE ÇA À QUELQU'UN QUI VOIT MAL",W:WF,lbl:'TEST',last:'DERNIER TEST',q:['DIS LA COULEUR – PAS LE MOT !','TRIANGLE AVEC LES MAINS · REGARDE LE POINT · FERME L\'ŒIL GAUCHE','TU ES RAPIDE ?',"CUBE D'EN HAUT OU D'EN BAS ?",'QUEL ANIMAL SE CACHE ICI ?'],
  nr:'RÉUSSI ? ✓',exp:'LA PLUPART LISENT LE MOT',found:'DROIT = ŒIL DOMINANT ✓',tap:"TAPE 2 FOIS À L'ÉTOILE",pass:'MAINTENANT ✓',fin:'JUSTE DU NOIR 😂',b1:'HAUT',b2:'BAS',cw:['ROUGE','BLEU','VERT','JAUNE'],
  end:['COMBIEN','AS-TU RÉUSSI ?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'ENREGISTRER',name:'COMMISSAIRE BERNARD',intro:'SEULS 5 % RÉUSSISSENT TOUT'},
};
// Phasen: Start-Satz je Prüfung, Countdown-Sätze, Antwort-Satz
const PH=[{s:0,cd:[4,5,6],a:7,end:9},{s:9,cd:[11,12,13],a:14,end:15},{s:15,cd:[18,19,20],a:21,end:22},{s:22,cd:[],a:25,end:26},{s:26,cd:[28,29,30],a:31,end:32}];
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
// ---------- Bühnen ----------
const panel=(ch:any,op=1)=><g opacity={op}><rect x={84} y={486} width={912} height={700} rx={40} fill="#000" opacity={.3} transform="translate(10 16)"/><rect x={84} y={486} width={912} height={700} rx={40} fill="url(#pan)" stroke={N} strokeWidth={10}/>{ch}</g>;
const numc=(x:number,y:number,n:number,hi=false)=><g transform={`translate(${x} ${y})`}><circle r={40} fill={hi?G:N} stroke="#fff" strokeWidth={5}/><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff">{n}</text></g>;

// P1 Stroop: Wort und Farbe passen nie
const SCOL=['#e63946','#2f7de1','#2ecc71','#ffc93c'];
const SW=[[0,1],[2,3],[1,0],[3,2],[0,2],[2,1],[3,0],[1,3],[2,0]];// [wort, farbe]
const P1=(t:number,ans:number,X:any)=>panel(<g>{SW.map(([w,c],k)=>{const x=250+(k%3)*290,y=640+Math.floor(k/3)*190;const len=X.cw[w].length;
 return <g key={k}><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={len>7?50:len>6?58:84} fill={SCOL[c]} stroke="#0b1530" strokeWidth={3} paintOrder="stroke">{X.cw[w]}</text>
  {t>=ans&&<circle cx={x} cy={y+42} r={18} fill={SCOL[c]} stroke="#fff" strokeWidth={4} opacity={cl((t-ans)/.4)}/>}</g>;})}</g>);
// P2 Dominantes Auge: Hände-Dreieck + Punkt
const P2=(t:number,ans:number,X:any)=>panel(<g transform="translate(540 836)"><circle r={26} fill={Y} stroke={N} strokeWidth={6}/>
 <path d="M-230 170 L0 -190 L230 170Z" fill="none" stroke="#f1c7a3" strokeWidth={46} strokeLinejoin="round"/><path d="M-230 170 L0 -190 L230 170Z" fill="none" stroke={N} strokeWidth={4} strokeLinejoin="round" opacity={.5}/>
 {t>=ans&&<circle r={60+40*cl((t-ans)/.5)} fill="none" stroke={Y} strokeWidth={6} opacity={1-cl((t-ans)/.5)}/>}</g>);
// P3 Stern erscheint bei ok
const star=(r:number)=>{let d='';for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5;const rr=k%2?r*.45:r;d+=(k?'L':'M')+(Math.cos(a)*rr).toFixed(1)+' '+(Math.sin(a)*rr).toFixed(1)+' ';}return d+'Z';};
const P3=(t:number,a:number,ok:number)=>{const on=t>=ok;const p=on?PB(t,ok,.3):0;return panel(<g transform="translate(540 836)"><rect x={-430} y={-330} width={860} height={660} rx={30} fill="#0b1124"/>
 {!on&&[0,1,2].map(k=><circle key={k} cx={(k-1)*60} cy={0} r={12} fill="#fff" opacity={.3+.5*Math.abs(Math.sin(t*4+k))}/>)}
 {on&&<g transform={`scale(${p})`}><path d={star(190)} fill={Y} stroke="#fff" strokeWidth={8}/>{[...Array(12)].map((_,k)=>{const u=cl((t-ok)/.7);const a=k/12*Math.PI*2;return <line key={k} x1={Math.cos(a)*(210+u*60)} y1={Math.sin(a)*(210+u*60)} x2={Math.cos(a)*(240+u*120)} y2={Math.sin(a)*(240+u*120)} stroke={Y} strokeWidth={8} opacity={1-u}/>;})}</g>}</g>);};
// P4 Necker-Würfel
const P4=(t:number,a:number,X:any)=>{const p=PB(t,a,.4);const q=[[-150,-90],[110,-90],[110,170],[-150,170]];const o=[70,-90];
 return panel(<g transform={`translate(520 820) scale(${p})`}>{q.map(([x,y],k)=>{const [x2,y2]=q[(k+1)%4];return <g key={k}><line x1={x} y1={y} x2={x2} y2={y2} stroke="#fff" strokeWidth={9} strokeLinecap="round"/><line x1={x+o[0]} y1={y+o[1]} x2={x2+o[0]} y2={y2+o[1]} stroke="#fff" strokeWidth={9} strokeLinecap="round"/><line x1={x} y1={y} x2={x+o[0]} y2={y+o[1]} stroke="#fff" strokeWidth={9} strokeLinecap="round"/></g>;})}
  <g transform="translate(-200 290)"><rect x={-110} y={-40} width={220} height={70} rx={18} fill={C} stroke={N} strokeWidth={6}/><text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={38} fill={N}>{X.b1}</text></g>
  <g transform="translate(240 290)"><rect x={-110} y={-40} width={220} height={70} rx={18} fill={C} stroke={N} strokeWidth={6}/><text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={38} fill={N}>{X.b2}</text></g></g>);};
// P5 schwarzes Bild (ehrliche Auflösung: da ist nichts)
const P5=(t:number,ans:number)=>panel(<g><rect x={84} y={486} width={912} height={700} rx={40} fill="#000"/>{t>=ans&&<text x={540} y={860} textAnchor="middle" fontSize={180} opacity={cl((t-ans-.3)/.4)}>😂</text>}</g>);
// Untertitel (Test): aktueller Satz, Wort für Wort, aktuelles Wort gelb
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;const seg=w.slice(a,Math.min(w.length,a+4));
 return <div style={{position:'absolute',left:60,right:60,top:1300,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:60,lineHeight:1.1,whiteSpace:'nowrap',color:'#fff',WebkitTextStroke:`12px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .2em',color:a+k===i?Y:'#fff',transform:a+k===i?'scale(1.08)':'none'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const Seh2:React.FC<{lang:string;cap?:boolean}>=({lang,cap})=>{
 const X=L[lang];const t=useCurrentFrame()/30;const S=sents(X.W);const s=(k:number)=>S[k].a;const D=X.W.duration;
 let cur=PH.findIndex((p,i)=>t>=s(p.s)-(i===0?9:.15)&&t<s(p.end)-.15);const outro=t>=s(32)-.15;if(outro)cur=-1;
 const done=(i:number)=>t>=s(PH[i].a);const ph=cur>=0?PH[cur]:null;const ansT=ph?s(ph.a)-.05:99;
 const cdOn=ph&&ph.cd.length&&t>=s(ph.cd[0])-.05&&t<s(ph.a)-.05;
 const qOn=ph&&!cdOn&&!(t>=ansT&&t<ansT+1.5&&cur!==3);
 const loop=t>D-.5;
 let stage:any=null;
 if(cur===0||loop)stage=P1(t,loop?99:ansT,X);if(cur===1)stage=P2(t,ansT,X);if(cur===2)stage=P3(t,s(17),ansT);if(cur===3)stage=P4(t,s(22)+.15,X);if(cur===4)stage=P5(t,ansT);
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
   {fig(200,1870,'seh2_'+lang,BR,X.name,.85,{hat:'black',look:8,arm:(t>=ansT&&t<ansT+2.5)||outro?'up':'down'})}
   {vign}
   <rect width={1080} height={1920} filter="url(#grain)"/>
   {cdOn&&countdown(t,S,ph!.cd)}
   {ph&&cur<3&&(()=>{const tx=[X.nr,X.found,X.pass][cur];const big=tx.length>16;return stamp(t,ansT,1.4,tx,Math.min(980,Math.max(520,tx.length*(big?40:52)+110)),big?60:80);})()}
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
export const Seh2DE:React.FC=()=><Seh2 lang="de"/>; export const Seh2EN:React.FC=()=><Seh2 lang="en"/>;
export const Seh2ES:React.FC=()=><Seh2 lang="es"/>; export const Seh2PT:React.FC=()=><Seh2 lang="pt"/>;
export const Seh2FR:React.FC=()=><Seh2 lang="fr"/>;
