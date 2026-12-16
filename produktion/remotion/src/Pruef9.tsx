import React from 'react';
import {useCurrentFrame, AbsoluteFill, Img, staticFile} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,sents,countdown,stamp,fig,flash,vign} from './kit';
import WS from './w_p9_es.json';
// „5 pruebas – Teil 7“ (ES, 16.12.): Aufbau wie T1/T6, neue Tests: Spiegelbild · 18 zwischen 81 · Emoji (👍 raus) · Teilen-Kontakt (plattformneutral) · Quadrate 14. Basis Teil 6 (Diyar 15.12.): exakt der Aufbau des ES/PT-Hits (Teil 1), nur neue Bild-Tests.
// Sätze (alle Sprachen gleich): 0 Hände-Frage · 1-3 CD · 4 „Nr. 3“ · 5 Erklärung · 6 Prüfung 2 · 7 Finde die 8 · 8-10 CD · 11 beide richtig? · 12 tippe doppelt
// 13 Prüfung 3 · 14 Emoji halten · 15-17 CD · 18 😂 raus · 19 folgen · 20 Prüfung 4 · 21 welche App · 22-24 CD · 25 Instagram raus · 26 speichern
// 27 letzte Prüfung · 28 nur 5 % · 29 wie viele Dreiecke · 30-32 CD · 33 dreizehn · 34 9/3/1 · 35 Kommentare · 36 folge
const BR={n:'',c:'#b08d57',hair:'short',hc:'#4a3728',skin:'#f1c7a3',h:520};
const L:any={
 es:{W:WS,lbl:'PRUEBA',last:'ÚLTIMA PRUEBA',q:['¿CUÁL ES EL REFLEJO CORRECTO?','ENCUENTRA EL 18','MANTÉN PULSADO 💬 → EMOJI','TOCA COMPARTIR: ¿QUIÉN SALE PRIMERO?','¿CUÁNTOS CUADRADOS VES?'],
  exp:'TODO AL REVÉS · TAMBIÉN LA FLECHA',tap:'TOCA 2 VECES',out:'¡FUERA!',fol:['SEGUIR','UN ACERTIJO NUEVO CADA DÍA'],save:'GUARDAR',five:'SOLO EL 5 % LO CONSIGUE',sm:'9 PEQUEÑOS · 4 MEDIANOS · 1 GRANDE',com:'¿CUÁNTOS VISTE TÚ? 👇',share:'COMPARTIR',send:'¡MÁNDASELO!',win:'MENOS PRUEBAS QUE TÚ = ¡GANAS!',mirror:'ESPEJO',name:'INSPECTOR BERMÚDEZ'},
};
const PH=[{s:0,q:0,cd:[1,2,3],a:4,end:6},{s:6,q:7,cd:[8,9,10],a:11,end:13},{s:13,q:14,cd:[15,16,17],a:18,end:20},{s:20,q:21,cd:[22,23,24],a:25,end:27},{s:27,q:29,cd:[30,31,32],a:33,end:99}];
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const PX=84,PY=486,PW=912,PH_=700;
const panel=(ch:any,fill='url(#pan)')=><g><rect x={PX} y={PY} width={PW} height={PH_} rx={40} fill="#000" opacity={.3} transform="translate(10 16)"/><rect x={PX} y={PY} width={PW} height={PH_} rx={40} fill={fill} stroke={N} strokeWidth={10}/>{ch}</g>;
const pill=(x:number,y:number,txt:string,bg:string,fg:string,fs:number,p:number,rot=0)=>{const w=txt.length*fs*.62+70;return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p})`}><rect x={-w/2} y={-fs*.95} width={w} height={fs*1.9} rx={fs*.6} fill={bg} stroke={N} strokeWidth={7}/><text y={fs*.36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={fs} fill={fg}>{txt}</text></g>;};
// T1 Spiegelbild: Motiv (Stern o.l., Dreieck o.r., Kreis u.r., Pfeil nach rechts). Optionen: 1 Positionen gespiegelt/Pfeil falsch · 2 korrekt · 3 Original · 4 kopfüber. Lösung 2
const motif=(cx:number,cy:number,sc:number,fx:number,fy:number,arrowR:boolean)=>{const P=(x:number,y:number)=>[cx+x*fx*sc,cy+y*fy*sc];
 const st=P(-62,-48),tr=P(64,-50),ci=P(60,48);const ad=arrowR?1:-1;
 const star=(x:number,y:number,r:number)=>{let d='';for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.45:r;d+=(k?'L':'M')+(x+rr*Math.cos(a)).toFixed(1)+' '+(y+rr*Math.sin(a)).toFixed(1);}return d+'Z';};
 return <g><rect x={cx-100*sc} y={cy-80*sc} width={200*sc} height={160*sc} rx={18*sc} fill="#fff" stroke={N} strokeWidth={5}/>
  <path d={star(st[0],st[1],24*sc)} fill={Y} stroke={N} strokeWidth={3}/>
  <path d={`M${tr[0]} ${tr[1]-22*sc*fy} L${tr[0]+20*sc} ${tr[1]+16*sc*fy} L${tr[0]-20*sc} ${tr[1]+16*sc*fy}Z`} fill={G} stroke={N} strokeWidth={3}/>
  <circle cx={ci[0]} cy={ci[1]} r={20*sc} fill={R} stroke={N} strokeWidth={3}/>
  <g transform={`translate(${cx} ${cy+2*sc*fy})`}><path d={`M${-50*sc*ad} 0 L${30*sc*ad} 0`} stroke="#1f4fbf" strokeWidth={12*sc} strokeLinecap="round"/><path d={`M${52*sc*ad} 0 L${22*sc*ad} ${-20*sc} L${22*sc*ad} ${20*sc}Z`} fill="#1f4fbf"/></g></g>;};
const OPT:[number,number,boolean][]=[[-1,1,true],[-1,1,false],[1,1,true],[1,-1,true]];
const OX=[189,403,617,831];
const T1=(t:number,ans:number,X:any)=>{const u=t>=ans?Math.min(1,Math.max(0,PB(t,ans,.4))):0;const sh=.5+.5*Math.sin(t*3);
 return panel(<g>
  {motif(370,650,1,1,1,true)}
  <rect x={520} y={540} width={14} height={220} rx={7} fill="#cfe3ff" stroke={N} strokeWidth={4}/>
  <rect x={560} y={570} width={200} height={160} rx={18} fill="#bfe0ff" stroke={N} strokeWidth={5} opacity={.9}/>
  <path d={`M${590+sh*40} 590 l40 0 l-60 120 l-40 0Z`} fill="#fff" opacity={.5}/>
  <text x={660} y={680} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={110} fill={N}>?</text>
  <text x={540} y={800} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#fff">🪞 {X.mirror}</text>
  {OPT.map((o,i)=>{const hi=u>0&&i===1;const dim=u>0&&i!==1;return <g key={i} opacity={dim?1-.6*u:1}><g transform={`translate(${OX[i]} 960) scale(${hi?1+.12*u:1}) translate(${-OX[i]} -960)`}>{motif(OX[i],960,.92,o[0],o[1],o[2])}</g>
   <g transform={`translate(${OX[i]} 1092)`}><circle r={36} fill={hi?G:N} stroke="#fff" strokeWidth={5}/><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill="#fff">{i+1}</text></g></g>;})}
  {u>0&&<rect x={OX[1]-104} y={880} width={208} height={160} rx={22} fill="none" stroke={G} strokeWidth={10} strokeDasharray={`${u*740} 800`}/>}
 </g>);};
// T2 Finde die 18 zwischen lauter 81, Ziel Zeile 4 Spalte 8
const T2=(t:number,ans:number)=>{const cols=10,rows=12,cw=84,ch=52,x0=540-cols*cw/2,y0=836-rows*ch/2;const hi=t>=ans;const TR=4,TC=8;
 return panel(<g><rect x={x0-24} y={y0-24} width={cols*cw+48} height={rows*ch+48} rx={26} fill={C} stroke={N} strokeWidth={8}/>
  {[...Array(rows*cols)].map((_,k)=>{const r=Math.floor(k/cols),c=k%cols;const isT=r===TR&&c===TC;return <text key={k} x={x0+c*cw+cw/2} y={y0+r*ch+ch/2+15} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={42} fill={hi&&isT?R:N}>{isT?'18':'81'}</text>;})}
  {hi&&<circle cx={x0+TC*cw+cw/2} cy={y0+TR*ch+ch/2} r={42+5*Math.sin(t*8)} fill="none" stroke={R} strokeWidth={9} strokeDasharray={`${cl((t-ans)/.4)*330} 400`}/>}</g>);};
// T3 Emoji: Kommentar-Button gedrückt halten -> Emoji-Leiste; Antwort: 😂 durchgestrichen
const T3=(t:number,ans:number)=>{const press=.5+.5*Math.sin(t*3.2);const k=Math.floor(t*2.2)%6;
 if(t>=ans){const p=PB(t,ans,.35);return panel(<g transform={`translate(540 836) scale(${p})`}><text y={80} textAnchor="middle" fontSize={260}>👍</text><path d="M-150 -150 L150 150 M150 -150 L-150 150" stroke={R} strokeWidth={34} strokeLinecap="round"/></g>);}
 return panel(<g>
 <g transform={`translate(540 940) scale(${1-.06*press})`}><circle r={150} fill="#fff" stroke={N} strokeWidth={10}/>
  <path d="M-80 -60 h160 a30 30 0 0 1 30 30 v70 a30 30 0 0 1 -30 30 h-90 l-50 40 v-40 h-20 a30 30 0 0 1 -30 -30 v-70 a30 30 0 0 1 30 -30Z" fill={N}/>
  {[-40,0,40].map(x=><circle key={x} cx={x} cy={5} r={11} fill="#fff"/>)}</g>
 <text x={655} y={1120-press*30} textAnchor="middle" fontSize={130} transform={`rotate(-20 655 ${1100-press*30})`}>👆</text>
 <g transform={`translate(540 650) scale(${.9+.1*press})`}><rect x={-360} y={-80} width={720} height={160} rx={80} fill="#1d2540" stroke="#fff" strokeWidth={6}/>
  {['😂','😍','😮','😢','😡','👍'].map((e,i)=><text key={i} x={-300+i*120} y={i===k?28:38} textAnchor="middle" fontSize={i===k?100:80}>{e}</text>)}</g></g>);};
const shareIc=(x:number,y:number,s:number)=><g transform={`translate(${x} ${y}) scale(${s})`}><circle r={70} fill="#fff" stroke={N} strokeWidth={8}/><path d="M-30 20 Q-30 -20 20 -20 L20 -42 L52 -8 L20 26 L20 4 Q-12 4 -30 20Z" fill={N}/></g>;
// T4 Teilen (plattformneutral): Teilen -> Kontakt ganz oben (?) ; Antwort: Papierflieger zum Kontakt + „Mándaselo“
const T4=(t:number,ans:number,X:any)=>{const u=t>=ans?PB(t,ans,.35):0;const bob=Math.sin(t*4)*8;const fly=t>=ans?cl((t-ans)/1.1):0;
 return panel(<g>
  <g transform="translate(540 800)"><rect x={-380} y={-150} width={760} height={300} rx={36} fill={C} stroke={N} strokeWidth={8}/>
   {shareIc(-230,-20+bob,1)}<text x={-230} y={110} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={N}>{X.share}</text>
   <path d="M-120 -20 L40 -20" stroke={N} strokeWidth={10} strokeLinecap="round" markerEnd="url(#arr)"/>
   <g transform={`translate(220 -20) rotate(${u>0?0:Math.sin(t*5)*6})`}><circle r={80} fill={u>0?'#ffd9b3':Y} stroke={N} strokeWidth={8}/>
    {u>0?<g><circle cy={-22} r={30} fill="#7a5a44"/><path d="M-50 52 Q0 -8 50 52Z" fill="#7a5a44"/></g>:<text y={36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={104} fill={N}>?</text>}</g>
   <text x={220} y={110} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={N}>#1</text>
   {fly>0&&fly<1&&<text x={-230+fly*400} y={-60-Math.sin(fly*Math.PI)*140} textAnchor="middle" fontSize={90} transform={`rotate(-10 ${-230+fly*400} ${-60-Math.sin(fly*Math.PI)*140})`}>✈️</text>}
  </g>
  {u>0&&<g transform={`translate(540 1060) scale(${u})`}>{pill(0,0,X.win,G,'#fff',36,1)}</g>}
 </g>);};
// T5 Quadrate 3x3: 9 kleine + 4 mittlere + 1 großes = 14
const G0=250,GS=580,GY=546,cs=GS/3;
const SQ:number[][]=(()=>{const o:number[][]=[];for(let k=1;k<=3;k++)for(let r=0;r+k<=3;r++)for(let c=0;c+k<=3;c++)o.push([G0+c*cs,GY+r*cs,k*cs]);return o;})();
const T5=(t:number,ans:number)=>{const step=.15;const n=t>=ans?Math.min(SQ.length,Math.floor((t-ans)/step)+1):0;const cur=n>0&&(t-ans)<SQ.length*step?n-1:-1;
 const lines:any[]=[];for(let k=1;k<3;k++){lines.push(<line key={'v'+k} x1={G0+k*cs} y1={GY} x2={G0+k*cs} y2={GY+GS} stroke={N} strokeWidth={10}/>);lines.push(<line key={'h'+k} x1={G0} y1={GY+k*cs} x2={G0+GS} y2={GY+k*cs} stroke={N} strokeWidth={10}/>);}
 return panel(<g>
  <rect x={G0} y={GY} width={GS} height={GS} fill="#fff4d6" stroke={N} strokeWidth={12}/>{lines}
  {cur>=0&&<rect x={SQ[cur][0]+6} y={SQ[cur][1]+6} width={SQ[cur][2]-12} height={SQ[cur][2]-12} fill={Y} fillOpacity={.5} stroke={R} strokeWidth={14}/>}
  {n>0&&<g transform="translate(900 560)"><circle r={74} fill={n>=14?G:R} stroke={N} strokeWidth={8}/><text y={30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={84} fill="#fff">{n}</text></g>}</g>);};
export const Pruef9:React.FC<{lang:string}>=({lang})=>{
 const X=L[lang];const t=useCurrentFrame()/30;const S=sents(X.W);const s=(k:number)=>S[k].a;const D=X.W.duration;
 const cur=PH.findIndex((p,i)=>t>=(i===0?-1:s(p.s)-.15)&&t<(p.end<99?s(p.end)-.15:99));
 const ph=PH[cur];const ansT=s(ph.a)-.05;const done=(i:number)=>t>=s(PH[i].a)-.05;
 const cdOn=t>=s(ph.cd[0])-.05&&t<ansT;
 const qOn=!cdOn&&t>=s(ph.q)-.25&&t<ansT;
 let stage:any=null;
 if(cur===0)stage=T1(t,ansT,X);if(cur===1)stage=T2(t,ansT);if(cur===2)stage=T3(t,ansT);if(cur===3)stage=T4(t,ansT,X);if(cur===4)stage=t>=s(27)-.15&&t<s(29)-.25?null:T5(t,ansT);
 const pop=PB(t,(cur===0?0:s(ph.s))-.2,.35);
 const at=(k:number)=>t>=s(k)-.1;
 return <AbsoluteFill style={{background:'#16294a'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <radialGradient id="bgp" cx=".5" cy=".3" r=".9"><stop offset="0" stopColor="#2c4f86"/><stop offset=".6" stopColor="#1a3260"/><stop offset="1" stopColor="#0c1934"/></radialGradient>
    <linearGradient id="pan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#36537f"/><stop offset="1" stopColor="#223a62"/></linearGradient>
    <marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill={N}/></marker>
    <filter id="bk"><feGaussianBlur stdDeviation="18"/></filter>
   </defs>
   <rect width={1080} height={1920} fill="url(#bgp)"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(rnd(i)*1080+t*8*(i%3-1)+1080)%1080} cy={rnd(i+40)*1900} r={40+rnd(i+9)*90} fill="#9cc3ff" opacity={.06+.04*Math.sin(t+i)} filter="url(#bk)"/>)}
   {stage&&<g transform={`translate(540 836) scale(${.96+.04*pop}) translate(-540 -836)`}>{stage}</g>}
   {/* Zwischen-Karten */}
   {cur===1&&at(12)&&(()=>{const p=PB(t,s(12)-.1,.35);const b=1+.12*Math.max(0,Math.sin(t*9));return <g transform={`translate(540 1300) scale(${p})`}><g transform={`scale(${b})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/></g>{pill(0,150,X.tap,Y,N,46,1)}</g>;})()}
   {cur===2&&at(19)&&(()=>{const p=PB(t,s(19)-.1,.35);return <g transform={`translate(540 1290) scale(${p*.78})`}><circle r={95} fill={R} stroke={N} strokeWidth={8}/><circle cy={-22} r={32} fill="#fff"/><path d="M-55 55 Q0 -5 55 55Z" fill="#fff"/><g transform="translate(70 -70)"><circle r={34} fill={G} stroke="#fff" strokeWidth={6}/><path d="M-14 0 L-3 12 L16 -12" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round"/></g>{pill(0,160,X.fol[0],R,'#fff',46,1)}{pill(0,250,X.fol[1],'#fff',N,34,1)}</g>;})()}
   {cur===3&&at(26)&&(()=>{const p=PB(t,s(26)-.1,.35);return <g transform={`translate(540 1300) scale(${p})`}><path d="M-60 -95 h120 v180 l-60 -48 l-60 48Z" fill={Y} stroke={N} strokeWidth={9} strokeLinejoin="round"/>{pill(0,150,X.save,'#fff',N,46,1)}</g>;})()}
   {cur===4&&t>=s(28)-.1&&t<s(29)-.25&&pill(540,836,X.five,R,'#fff',58,PB(t,s(28)-.1,.35),-3)}
   {/* Fortschritt */}
   {[0,1,2,3,4].map(i=>{const ok=done(i);const act=cur===i;return <g key={i} transform={`translate(${430+i*120} 1560)`}><circle r={46} fill={ok?G:act?Y:'#2e4a78'} stroke={N} strokeWidth={7}/><text y={19} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={ok?'#fff':N}>{ok?'✓':i+1}</text></g>;})}
   <ellipse cx={200} cy={1870} rx={150} ry={26} fill="#000" opacity={.4}/>
   {fig(200,1870,'pf9_'+lang,BR,X.name,.85,{hat:'black',look:8,arm:(t>=ansT&&t<ansT+2.5)?'up':'down'})}
   {vign}
   {cdOn&&countdown(t,S,ph.cd)}
   {cur===0&&stamp(t,ansT,1.6,'2 ✓',420,110)}
   {cur===1&&stamp(t,ansT,1.4,'18 ✓',440,110)}
   {cur===2&&t>=ansT&&t<ansT+1.8&&(()=>{const p=PB(t,ansT,.3);return <g transform={`translate(540 300) rotate(-6) scale(${p})`}><rect x={-230} y={-90} width={460} height={180} rx={26} fill={R} stroke={N} strokeWidth={10}/><text y={38} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={100} fill="#fff">{X.out}</text></g>;})()}
   {cur===3&&t>=ansT&&t<ansT+1.8&&(()=>{const p=PB(t,ansT,.3);return <g transform={`translate(540 300) rotate(-6) scale(${p})`}><rect x={-300} y={-90} width={600} height={180} rx={26} fill={G} stroke={N} strokeWidth={10}/><text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={84} fill="#fff">{X.send}</text></g>;})()}
   {cur===4&&stamp(t,ansT+2.2,1.8,'14 ✓',420,110)}
   {flash(t,s(ph.a))}
  </svg>
  <div style={{position:'absolute',left:0,right:0,top:96,textAlign:'center',transform:`scale(${pop})`}}>
   <span style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:44,padding:'8px 28px',borderRadius:18,border:`6px solid ${N}`}}>{cur===4?X.last:`${X.lbl} ${cur+1}/5`}</span></div>
  {qOn&&<div style={{position:'absolute',left:70,right:70,top:200,textAlign:'center',transform:`scale(${PB(t,s(ph.q)-.25,.35)})`}}>
   <span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:X.q[cur].length>26?54:62,lineHeight:1.12,padding:'20px 34px',borderRadius:28,border:`7px solid ${N}`,boxShadow:'0 10px 0 #0b1d33'}}>{X.q[cur]}</span></div>}
  {cur===0&&at(5)&&t<s(6)-.2&&<div style={{position:'absolute',left:0,right:0,top:1250,textAlign:'center'}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,s(5)-.1,.3)})`}}>{X.exp}</span></div>}
  {cur===4&&t>=ansT+2.2&&t<s(35)-.1&&<div style={{position:'absolute',left:0,right:0,top:1250,textAlign:'center'}}><span style={{display:'inline-block',background:G,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:40,padding:'10px 26px',borderRadius:18,border:`6px solid ${N}`,transform:`scale(${PB(t,ansT+2.2,.3)})`}}>{X.sm}</span></div>}
  {cur===4&&at(35)&&<div style={{position:'absolute',left:0,right:0,top:1250,textAlign:'center'}}><span style={{display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:48,padding:'12px 30px',borderRadius:22,border:`7px solid ${N}`,boxShadow:'0 8px 0 #0b1d33',transform:`scale(${PB(t,s(35)-.1,.35)*(1+.03*Math.sin(t*7))})`}}>{X.com}</span></div>}
 </AbsoluteFill>;
};
export const Pruef9ES:React.FC=()=><Pruef9 lang="es"/>;
