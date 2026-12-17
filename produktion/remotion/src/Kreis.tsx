import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot} from 'remotion';
import {Y,R,C,cl,eio,PB,FONT} from './kit';
// Nachbau Viral-Liste #1 „Kreis ins Puzzle“ (UNIVEA 255 Mio.) – eigene Variante: 4 L-Teile drehen, ohne Stimme (17.12.)
const INK='#1d2540', D=16.5, U=170, OX=540-2*U, OY=560;
const TX:any={
 de:{pill:'🧩 LOGIK-TEST',hook:'PASST DER KREIS NOCH REIN?',s1:'Kein Teil darf raus – nur verschieben oder drehen',q:'JA ODER NEIN?',ab:'Schreib deine Antwort VOR der Lösung 👇',sol:'JA – ER PASST! ✅',trick:'Der Trick: nur 3 Teile drehen!',c1:'TIPPE DOPPELT, WENN DU ES GEWUSST HÄTTEST 🔥',c2:'Speichern & Freunde testen 😏'},
 en:{pill:'🧩 LOGIC TEST',hook:'DOES THE CIRCLE STILL FIT?',s1:'No piece may leave – only move or rotate',q:'YES OR NO?',ab:'Comment your answer BEFORE the solution 👇',sol:'YES – IT FITS! ✅',trick:'The trick: just rotate 3 pieces!',c1:'DOUBLE TAP IF YOU KNEW IT 🔥',c2:'Save it & test your friends 😏'},
 es:{pill:'🧩 TEST DE LÓGICA',hook:'¿CABE TODAVÍA EL CÍRCULO?',s1:'Ninguna pieza sale – solo mover o girar',q:'¿SÍ O NO?',ab:'Escribe tu respuesta ANTES de la solución 👇',sol:'¡SÍ – CABE! ✅',trick:'El truco: ¡solo gira 3 piezas!',c1:'TOCA DOS VECES SI LO SABÍAS 🔥',c2:'Guárdalo y pon a prueba a tus amigos 😏'},
 pt:{pill:'🧩 TESTE DE LÓGICA',hook:'O CÍRCULO AINDA CABE?',s1:'Nenhuma peça sai – só mover ou rodar',q:'SIM OU NÃO?',ab:'Escreve a tua resposta ANTES da solução 👇',sol:'SIM – CABE! ✅',trick:'O truque: basta rodar 3 peças!',c1:'TOCA DUAS VEZES SE SABIAS 🔥',c2:'Guarda e testa os teus amigos 😏'},
 fr:{pill:'🧩 TEST DE LOGIQUE',hook:'LE CERCLE RENTRE-T-IL ENCORE ?',s1:'Aucune pièce ne sort – seulement bouger ou tourner',q:'OUI OU NON ?',ab:'Écris ta réponse AVANT la solution 👇',sol:'OUI – IL RENTRE ! ✅',trick:'L’astuce : tourner seulement 3 pièces !',c1:'TAPE DEUX FOIS SI TU SAVAIS 🔥',c2:'Enregistre et teste tes amis 😏'}};
// L-Teil in 2x2-Box (fehlende Ecke unten rechts bei r=0), Drehung um Boxmitte
const LP=[[0,0],[2,0],[2,1],[1,1],[1,2],[0,2]].map(([x,y])=>[(x-1)*U,(y-1)*U]);
const PIECES=[{bx:0,by:0,r0:90,r1:0,col:'#e76f51',a:7.9},{bx:2,by:0,r0:0,r1:90,col:'#2a9d8f',a:8.6},{bx:0,by:2,r0:270,r1:270,col:'#8e7dbe',a:99},{bx:2,by:2,r0:90,r1:180,col:Y,a:9.3}];
const SH={"de": [2.8, 1.73], "en": [2.32, 1.89], "es": [1.6, 0.45], "pt": [1.76, 1.17], "fr": [2.4, 1.33]};
const T0={cd:2.6,go:7.9,circ:10.1,sol:11.0,cta:13.6};
const txt=(x:number,y:number,s:string,size:number,fill:string,op=1,stroke=14)=><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} stroke={INK} strokeWidth={stroke} paintOrder="stroke" opacity={op}>{s}</text>;
const fit=(s:string,max:number,w=1000)=>Math.min(max,w/(s.length*.58));
const KR:React.FC<{lang?:string}>=({lang='de'})=>{const L=TX[lang];const t=useCurrentFrame()/30;const [A,B]=(SH as any)[lang];const T:any={};for(const k in T0)T[k]=(T0 as any)[k]+(k==='dt'?0:A)+(k==='cta'?B:0);
 const cdN=t>=T.cd&&t<T.go?5-Math.floor(t-T.cd):0;
 const cu=eio((t-T.circ)/.8);const cx=540,cy=1500+(OY+2*U-1500)*cu;const cs=t<T.circ?1+.03*Math.sin(t*5):1+.12*Math.sin(Math.PI*cl((t-T.circ)/.8));
 const d='M'+LP.map(p=>p.join(' ')).join(' L')+'Z';
 return <AbsoluteFill style={{background:'#f3ead8'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <rect width={1080} height={1920} fill="#f3ead8"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(i*197)%1080} cy={120+((i*331)%1700)} r={60+(i%3)*30} fill={Y} opacity={.08}/>)}
   <g transform={`translate(540 ${OY+2*U}) scale(${PB(t,.05,.4)}) translate(-540 ${-(OY+2*U)})`}>
    <rect x={OX-34} y={OY-34} width={4*U+68} height={4*U+68} rx={26} fill="#8b5a2b" stroke={INK} strokeWidth={8}/>
    <rect x={OX} y={OY} width={4*U} height={4*U} fill="#d9b27c" stroke={INK} strokeWidth={5}/>
    {[1,2,3].map(i=><g key={i}><line x1={OX+i*U} y1={OY} x2={OX+i*U} y2={OY+4*U} stroke="#b88a55" strokeWidth={3}/><line x1={OX} y1={OY+i*U} x2={OX+4*U} y2={OY+i*U} stroke="#b88a55" strokeWidth={3}/></g>)}
    {PIECES.map((P,i)=>{const u=eio((t-P.a-A)/.6);const ang=P.r0+(P.r1-P.r0)*u;const lift=1+.07*Math.sin(Math.PI*cl((t-P.a-A)/.6));
      const glow=t>=P.a+A&&t<P.a+A+.8;
      return <g key={i} transform={`translate(${OX+(P.bx+1)*U} ${OY+(P.by+1)*U}) rotate(${ang}) scale(${lift*.97})`}><path d={d} fill="#00000025" transform="translate(6 8)"/><path d={d} fill={P.col} stroke={glow?R:INK} strokeWidth={glow?12:8} strokeLinejoin="round"/></g>;})}
   </g>
   {/* Kreis */}
   <g transform={`translate(${cx} ${cy}) scale(${PB(t,.4,.4)*cs})`}><circle r={U*.97} fill="#00000025" cx={6} cy={8}/><circle r={U*.97} fill={R} stroke={INK} strokeWidth={8}/><circle r={U*.55} fill="none" stroke="#ffffff55" strokeWidth={10}/></g>
   <g transform={`translate(540 120) scale(${PB(t,0,.35)})`}><rect x={-200} y={-40} width={400} height={72} rx={36} fill={R} stroke={INK} strokeWidth={6}/>{txt(0,12,L.pill,fit(L.pill,38,360),'#fff',1,0)}</g>
   {t<T.cd&&<g transform={`translate(540 255) scale(${PB(t,0,.35)})`}>{txt(0,0,L.hook,fit(L.hook,90),Y)}{txt(0,85,L.s1,fit(L.s1,50,1000),'#fff',1,11)}</g>}
   {t>=T.cd&&t<T.sol&&<g transform={`translate(540 255) scale(${PB(t,T.cd,.35)})`}>{txt(0,0,L.q,fit(L.q,96),Y)}{txt(0,80,L.ab,fit(L.ab,46,1000),'#fff',1,10)}</g>}
   {cdN>0&&<g transform={`translate(880 1500) scale(${PB(t,T.cd+(5-cdN),.25)})`}><circle r={84} fill={C} stroke={INK} strokeWidth={8}/>{txt(0,38,String(cdN),110,cdN<=2?R:INK,1,0)}</g>}
   {t>=T.sol&&<g transform={`translate(540 330) rotate(-4) scale(${PB(t,T.sol,.3)})`}><rect x={-360} y={-70} width={720} height={130} rx={30} fill="#2a9d8f" stroke={INK} strokeWidth={8}/>{txt(0,28,L.sol,fit(L.sol,76,680),'#fff',1,10)}</g>}
   {t>=T.sol+.5&&t<T.cta&&txt(540,1500,L.trick,fit(L.trick,54,1020),'#fff',cl((t-T.sol-.5)/.3),11)}
   {t>=T.cta&&<g transform={`translate(540 1560) scale(${PB(t,T.cta,.35)*(.97+.03*Math.sin(t*6))})`}><rect x={-490} y={-62} width={980} height={124} rx={62} fill={Y} stroke={INK} strokeWidth={8}/>{txt(0,18,L.c1,fit(L.c1,50,920),INK,1,0)}</g>}
   {t>=T.cta+.4&&txt(540,1720,L.c2,fit(L.c2,44,980),INK,cl((t-T.cta-.4)/.3),0)}
   {t>=T.sol&&t<T.sol+1.5&&[...Array(30)].map((_,i)=>{const u=(t-T.sol)/1.5;const a=i*12*Math.PI/180;const x=540+Math.cos(a)*u*520,y=OY+2*U+Math.sin(a)*u*520+u*u*300;return <rect key={'c'+i} x={x} y={y} width={18} height={10} fill={[R,Y,'#2a9d8f','#8e7dbe'][i%4]} opacity={1-u} transform={`rotate(${i*40+u*400} ${x} ${y})`}/>;})}
  </svg>
 </AbsoluteFill>;
};
const Root:React.FC=()=><>{['de','en','es','pt','fr'].map(l=><Composition key={l} id={'KR'+l.toUpperCase()} component={KR} durationInFrames={Math.round((D+SH[l][0]+SH[l][1])*30)} fps={30} width={1080} height={1920} defaultProps={{lang:l}}/>)}</>;
registerRoot(Root);
