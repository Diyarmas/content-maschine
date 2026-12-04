import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,sents,countdown,stamp,fig,flash,vign} from './kit';
import WP from './w_charadas1_pt.json'; import WD from './w_charadas1_de.json'; import WE from './w_charadas1_en.json'; import WS from './w_charadas1_es.json'; import WF from './w_charadas1_fr.json';
// „5 charadas – quantas você acerta?“ (BR-Wortwitz-Scherzfragen). Kommentar-Mechanik: „Eu: …“-Antworten.
const BR={n:'',c:'#b08d57',hair:'short',hc:'#4a3728',skin:'#f1c7a3',h:520};
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const L:any={
 de:{W:WD,lbl:'SCHERZFRAGE',last:'LETZTE FRAGE',intro:'WIE VIELE SCHAFFST DU?',first:'SCHREIB DEINE ANTWORT ZUERST! 👇',
  Q:[{s:2,q:[3],cd:[4,5,6],a:7,txt:'Was ist grün und klopft an die Tür?',ans:'EIN KLOPFSALAT!',em:'🥬🚪'},
     {s:8,q:[9],cd:[10,11,12],a:13,txt:'Welcher Bus fährt über den Ozean?',ans:'KOLUMBUS!',em:'🚌🌊'},
     {s:14,q:[15],cd:[16,17,18],a:19,txt:'Was ist orange und läuft durch den Wald?',ans:'EINE WANDERINE!',em:'🍊🥾'},
     {s:20,q:[21],cd:[22,23,24],a:25,txt:'Was sitzt im Dschungel und schummelt?',ans:'MOGLI!',em:'🌴🤫'},
     {s:26,q:[27],cd:[28,29,30],a:31,txt:'Was ist braun, klebrig und läuft durch die Wüste?',ans:'EIN KARAMEL!',em:'🐪🍬'}],
  o:32,end:['WIE VIELE','HATTEST DU?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SPEICHERN',shr:"📤 SCHICK'S DEM, DER KEINE SCHAFFT",name:'KOMMISSAR BRANDT',ok:'HAHA ✓'},
 en:{W:WE,lbl:'QUESTION',last:'FINAL QUESTION',intro:'HOW MANY CAN YOU GET?',first:'COMMENT YOUR ANSWER FIRST! 👇',
  Q:[{s:2,q:[3],cd:[4,5,6],a:7,txt:"Why can't a bicycle stand on its own?",ans:"IT'S TWO-TIRED!",em:'🚲😴'},
     {s:8,q:[9],cd:[10,11,12],a:13,txt:'What do you call a fake noodle?',ans:'AN IMPASTA!',em:'🍝🥸'},
     {s:14,q:[15],cd:[16,17,18],a:19,txt:'What do you call a bear with no teeth?',ans:'A GUMMY BEAR!',em:'🐻🍬'},
     {s:20,q:[21],cd:[22,23,24],a:25,txt:'Why did the scarecrow win an award?',ans:'OUTSTANDING IN HIS FIELD!',em:'🌾🏆'},
     {s:26,q:[27],cd:[28,29,30],a:31,txt:'What has to be broken before you can use it?',ans:'AN EGG!',em:'🥚'}],
  o:32,end:['HOW MANY','DID YOU GET?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SAVE',shr:'📤 SEND THIS TO SOMEONE WHO GETS ZERO',name:'INSPECTOR BRADLEY',ok:'HAHA ✓'},
 es:{W:WS,lbl:'PREGUNTA',last:'ÚLTIMA PREGUNTA',intro:'¿CUÁNTAS ACIERTAS?',first:'¡ESCRIBE TU RESPUESTA ANTES! 👇',
  Q:[{s:2,q:[3],cd:[4,5,6],a:7,txt:'¿Qué le dice un pez a otro?',ans:'¡NADA!',em:'🐟🏊'},
     {s:8,q:[9],cd:[10,11,12],a:13,txt:'¿Qué hace una abeja en el gimnasio?',ans:'¡ZUM-BA!',em:'🐝💪'},
     {s:14,q:[15],cd:[16,17,18],a:19,txt:'¿Qué le dijo una uva verde a una morada?',ans:'¡RESPIRA, RESPIRA!',em:'🍇😮\u200d💨'},
     {s:20,q:[21],cd:[22,23,24],a:25,txt:'¿Cómo se dice pañuelo en japonés?',ans:'¡SAKA-MOKO!',em:'🤧🇯🇵'},
     {s:26,q:[27],cd:[28,29,30],a:31,txt:'¿Cuál es el colmo de un electricista?',ans:'¡SU MUJER LUZ Y SUS HIJOS LE SIGUEN LA CORRIENTE!',em:'💡⚡'}],
  o:32,end:['¿CUÁNTAS','ACERTASTE?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'GUARDAR',shr:'📤 MÁNDALO A QUIEN NO ACIERTA NINGUNA',name:'INSPECTOR BERMÚDEZ',ok:'JAJAJA ✓'},
 pt:{W:WP,lbl:'CHARADA',last:'ÚLTIMA CHARADA',intro:'QUANTAS VOCÊ ACERTA?',first:'ESCREVE SUA RESPOSTA ANTES! 👇',
  Q:[{s:2,q:[3,4],cd:[5,6,7],a:8,txt:'O que é, o que é: cai em pé e corre deitado?',ans:'A CHUVA!',em:'🌧️'},
     {s:9,q:[10],cd:[11,12,13],a:14,txt:'Qual é o rei dos queijos?',ans:'O REQUEIJÃO!',em:'👑🧀'},
     {s:15,q:[16],cd:[17,18,19],a:20,txt:'O que o tomate foi fazer no banco?',ans:'TIRAR EXTRATO!',em:'🍅🏦'},
     {s:21,q:[22],cd:[23,24,25],a:26,txt:'Qual é o doce preferido do átomo?',ans:'PÉ DE MOLÉCULA!',em:'⚛️🍬'},
     {s:27,q:[28,29],cd:[30,31,32],a:33,txt:'O que é, o que é: quanto mais se tira, maior fica?',ans:'O BURACO!',em:'🕳️'}],
  o:34,end:['QUANTAS VOCÊ','ACERTOU?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'SALVAR',shr:'📤 MANDA PRA QUEM NÃO ACERTA NENHUMA',name:'DELEGADO BARBOSA',ok:'KKKKK ✓'},
 fr:{W:WF,lbl:'DEVINETTE',last:'DERNIÈRE QUESTION',intro:'COMBIEN TU EN TROUVES ?',first:'ÉCRIS TA RÉPONSE AVANT ! 👇',
  Q:[{s:2,q:[3],cd:[4,5,6],a:7,txt:"Qu'est-ce qui est jaune et qui attend ?",ans:"JONATHAN !",em:"\ud83d\udfe1\u23f3"},
     {s:8,q:[9],cd:[10,11,12],a:13,txt:"Que fait un crocodile quand il rencontre une superbe femelle ?",ans:"IL LACOSTE !",em:"\ud83d\udc0a\ud83d\udc98"},
     {s:14,q:[15],cd:[16,17,18],a:19,txt:"Pourquoi les plongeurs plongent-ils toujours en arri\u00e8re ?",ans:"SINON ILS TOMBENT DANS LE BATEAU !",em:"\ud83e\udd3f\ud83d\udea4"},
     {s:20,q:[21],cd:[22,23,24],a:25,txt:"Qu'est-ce qui a des dents mais ne mord jamais ?",ans:"UN PEIGNE !",em:"\ud83e\udeae"},
     {s:26,q:[27],cd:[28,29,30],a:31,txt:"Qu'est-ce qui monte et descend sans jamais bouger ?",ans:"UN ESCALIER !",em:"\ud83e\ude9c"}],
  o:32,end:['COMBIEN','TU EN AS ?'],endS:'0 · 1 · 2 · 3 · 4 · 5 👇',save:'ENREGISTRER',shr:"📤 ENVOIE ÇA À QUELQU'UN QUI N'EN TROUVE AUCUNE",name:'COMMISSAIRE BERNARD',ok:'MDR ✓'},
};
export const Charadas:React.FC<{lang:string}>=({lang})=>{
 const X=L[lang];const t=useCurrentFrame()/30;const S=sents(X.W);const s=(k:number)=>S[k].a;const D=X.W.duration;
 const outro=t>=s(X.o)-.15;let cur=outro?-1:X.Q.findIndex((q:any,i:number)=>t>=(i===0?-9:s(q.s)-.15)&&t<(i<4?s(X.Q[i+1].s)-.15:s(X.o)-.15));
 const q=cur>=0?X.Q[cur]:null;const ansT=q?s(q.a)-.05:99;const cdOn=q&&t>=s(q.cd[0])-.05&&t<ansT;const open=q&&t>=ansT;
 const pop=q?PB(t,(cur===0?0:s(q.s))-.2,.35):0;const done=(i:number)=>t>=s(X.Q[i].a);
 return <AbsoluteFill style={{background:'#16294a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs><radialGradient id="bgc" cx=".5" cy=".3" r=".9"><stop offset="0" stopColor="#3a2c7a"/><stop offset=".6" stopColor="#22195a"/><stop offset="1" stopColor="#0f0b30"/></radialGradient><filter id="bk"><feGaussianBlur stdDeviation="18"/></filter></defs>
   <rect width={1080} height={1920} fill="url(#bgc)"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(rnd(i)*1080+t*8*(i%3-1))%1080} cy={rnd(i+40)*1900} r={40+rnd(i+9)*90} fill="#c9b6ff" opacity={.06+.04*Math.sin(t+i)} filter="url(#bk)"/>)}
   {open&&[...Array(24)].map((_,i)=>{const u=cl((t-ansT)/1.6);return <rect key={'cf'+i} x={(rnd(i)*1080)} y={300+u*900+rnd(i+3)*300} width={14} height={24} rx={3} fill={['#ffd166','#ef476f','#06d6a0','#118ab2','#fff'][i%5]} opacity={1-u} transform={`rotate(${i*37+t*200} ${rnd(i)*1080} ${300+u*900})`}/>;})}
   {[0,1,2,3,4].map(i=>{const ok=done(i);const act=cur===i;return <g key={i} transform={`translate(${430+i*120} 1560)`}><circle r={46} fill={ok?G:act?Y:'#3b3275'} stroke={N} strokeWidth={7}/><text y={19} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={ok?'#fff':N}>{ok?'✓':i+1}</text></g>;})}
   <ellipse cx={200} cy={1870} rx={150} ry={26} fill="#000" opacity={.4}/>
   {fig(200,1870,'ch_'+lang,BR,X.name,.85,{hat:'black',look:8,arm:(open&&t<ansT+2.5)||outro?'up':'down',grin:open})}
   {vign}
   {cdOn&&countdown(t,S,q!.cd)}
   {open&&stamp(t,ansT,1.2,X.ok,460,90)}
   {flash(t,q?s(q.a):-9)}
  </svg>
  {q&&<div style={{position:'absolute',left:0,right:0,top:96,textAlign:'center',transform:`scale(${pop})`}}><span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:44,padding:'8px 28px',borderRadius:18,border:`6px solid ${N}`}}>{cur===4?X.last:`${X.lbl} ${cur+1}/5`}</span></div>}
  {q&&<div style={{position:'absolute',left:80,right:80,top:470,textAlign:'center',transform:`scale(${pop})`}}>
   <div style={{background:C,border:`9px solid ${N}`,borderRadius:40,padding:'46px 40px',fontFamily:FONT,fontWeight:700,fontSize:q.txt.length>40?70:78,lineHeight:1.15,color:N,boxShadow:'0 14px 0 #0b0b2a'}}>{q.txt}</div>
   {!open&&<div style={{marginTop:60,fontFamily:FONT,fontWeight:700,fontSize:220,color:'#fff',opacity:.9,transform:`rotate(${Math.sin(t*3)*6}deg)`}}>?</div>}
   {open&&<div style={{marginTop:40,transform:`scale(${PB(t,ansT,.35)})`}}><div style={{fontSize:170,lineHeight:1.1}}>{q.em}</div>
    <div style={{display:'inline-block',marginTop:16,background:G,color:'#fff',border:`8px solid ${N}`,borderRadius:30,padding:'18px 40px',fontFamily:FONT,fontWeight:700,fontSize:q.ans.length>18?54:80}}>{q.ans}</div></div>}
  </div>}
  {cur===0&&t<s(2)&&<div style={{position:'absolute',left:0,right:0,top:300,textAlign:'center'}}><span style={{display:'inline-block',background:R,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:54,padding:'10px 30px',borderRadius:20,border:`6px solid ${N}`,transform:`rotate(-3deg) scale(${PB(t,.1,.35)})`}}>{X.intro}</span></div>}
  {cur===0&&t>=s(q.q[q.q.length-1])&&t<ansT&&<div style={{position:'absolute',left:0,right:0,top:1250,textAlign:'center'}}><span style={{display:'inline-block',background:'#fff',color:N,fontFamily:FONT,fontWeight:700,fontSize:44,padding:'8px 26px',borderRadius:18,border:`6px solid ${N}`}}>{X.first}</span></div>}
  {outro&&<div style={{position:'absolute',left:90,right:90,top:360,textAlign:'center'}}>
   <div style={{transform:`scale(${PB(t,s(X.o)-.15,.4)})`}}><div style={{fontFamily:FONT,fontWeight:700,fontSize:96,color:Y,lineHeight:1.05,textShadow:'0 8px 0 #0b0b2a'}}>{X.end[0]}<br/>{X.end[1]}</div>
    <div style={{marginTop:36,display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:62,padding:'12px 34px',borderRadius:26,border:`8px solid ${N}`}}>{X.endS}</div></div>
   {t>=s(X.o+2)-.1&&<div style={{marginTop:60,transform:`scale(${PB(t,s(X.o+2)-.1,.35)})`}}><svg width={120} height={152} viewBox="-75 -95 150 190"><path d="M-60 -85 h120 v170 l-60 -45 l-60 45Z" fill={Y} stroke={N} strokeWidth={9} strokeLinejoin="round"/></svg>
    <div style={{display:'inline-block',marginTop:10,background:'#fff',color:N,fontFamily:FONT,fontWeight:700,fontSize:56,padding:'8px 30px',borderRadius:18,border:`6px solid ${N}`}}>{X.save}</div></div>}
   {t>=s(X.o+1)-.1&&<div style={{marginTop:50}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`}}>{X.shr}</span></div>}
  </div>}
 </AbsoluteFill>;
};
export const CharadasPT:React.FC=()=><Charadas lang="pt"/>; export const CharadasDE:React.FC=()=><Charadas lang="de"/>; export const CharadasEN:React.FC=()=><Charadas lang="en"/>; export const CharadasES:React.FC=()=><Charadas lang="es"/>;
export const CharadasFR:React.FC=()=><Charadas lang="fr"/>;
