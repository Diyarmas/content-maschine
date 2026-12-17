import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot} from 'remotion';
import {Y,R,C,cl,PB,FONT} from './kit';
// Nachbau Viral #6 (IQ-Test) – eigene 3×3-Matrix. Regel: Reihe = Farbe, Spalte = Anzahl, Formen als lateinisches Quadrat. Antwort B.
const INK='#1d2540', D=17;
const SH:any={de:[0,0],en:[0,0],es:[0,0],pt:[0,0],fr:[0,0]};
const TX:any={
 de:{pill:'🧠 IQ-TEST',hook:'NUR 2 % SEHEN DAS MUSTER',s1:'Was gehört ins leere Feld?',q:'A, B, C ODER D?',ab:'Schreib deinen Buchstaben in die Kommentare 👇',sol:'B IST RICHTIG! ✅',r1:'Jede Reihe: alle 3 Formen',r2:'Spalte 3: immer 3 Stück',c1:'TIPPE DOPPELT, WENN DU B HATTEST 🔥',c2:'Speichern & Freunde testen 😏'},
 en:{pill:'🧠 IQ TEST',hook:'ONLY 2% SEE THE PATTERN',s1:'What goes in the empty box?',q:'A, B, C OR D?',ab:'Comment your letter 👇',sol:'B IS CORRECT! ✅',r1:'Every row: all 3 shapes',r2:'Column 3: always 3 pieces',c1:'DOUBLE TAP IF YOU GOT B 🔥',c2:'Save it & test your friends 😏'},
 es:{pill:'🧠 TEST DE IQ',hook:'SOLO EL 2 % VE EL PATRÓN',s1:'¿Qué va en la casilla vacía?',q:'¿A, B, C O D?',ab:'Escribe tu letra en los comentarios 👇',sol:'¡LA B ES CORRECTA! ✅',r1:'Cada fila: las 3 formas',r2:'Columna 3: siempre 3 piezas',c1:'TOCA DOS VECES SI TENÍAS LA B 🔥',c2:'Guárdalo y pon a prueba a tus amigos 😏'},
 pt:{pill:'🧠 TESTE DE QI',hook:'SÓ 2 % VEEM O PADRÃO',s1:'O que vai no quadrado vazio?',q:'A, B, C OU D?',ab:'Escreve a tua letra nos comentários 👇',sol:'A B ESTÁ CERTA! ✅',r1:'Cada linha: as 3 formas',r2:'Coluna 3: sempre 3 peças',c1:'TOCA DUAS VEZES SE TINHAS A B 🔥',c2:'Guarda e testa os teus amigos 😏'},
 fr:{pill:'🧠 TEST DE QI',hook:'SEULS 2 % VOIENT LE MOTIF',s1:'Que mettre dans la case vide ?',q:'A, B, C OU D ?',ab:'Écris ta lettre en commentaire 👇',sol:'LA B EST JUSTE ! ✅',r1:'Chaque ligne : les 3 formes',r2:'Colonne 3 : toujours 3 pièces',c1:'TAPE DEUX FOIS SI TU AVAIS LA B 🔥',c2:'Enregistre et teste tes amis 😏'}};
const T0={cd:2.6,go:7.9,sol:8.4,r1:9.2,r2:10.4,cta:13.6};
const COL=[R,'#2a9d8f',Y];
const SHP=[['c','s','t'],['s','t','c'],['t','c','s']];
const txt=(x:number,y:number,s:string,size:number,fill:string,op=1,stroke=14)=><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} stroke={INK} strokeWidth={stroke} paintOrder="stroke" opacity={op}>{s}</text>;
const fit=(s:string,max:number,w=1000)=>Math.min(max,w/(s.length*.58));
const shape=(k:string,x:number,y:number,r:number,c:string,key:any)=>k==='c'?<circle key={key} cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth={5}/>:k==='s'?<rect key={key} x={x-r*.9} y={y-r*.9} width={r*1.8} height={r*1.8} rx={6} fill={c} stroke={INK} strokeWidth={5}/>:<path key={key} d={`M${x} ${y-r} L${x+r} ${y+r*.8} L${x-r} ${y+r*.8}Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round"/>;
const cell=(k:string,n:number,c:string,cx:number,cy:number,s=1)=>{const r=26*s,xs=n===1?[0]:n===2?[-34,34]:[-56,0,56];return <g>{xs.map((dx,i)=>shape(k,cx+dx*s,cy,r,c,i))}</g>;};
const MX:React.FC<{lang?:string}>=({lang='de'})=>{const L=TX[lang];const t=useCurrentFrame()/30;const [A,B]=SH[lang];const T:any={};for(const k in T0)T[k]=(T0 as any)[k]+A+(k==='cta'?B:0);
 const cdN=t>=T.cd&&t<T.go?5-Math.floor(t-T.cd):0;
 const G=220,gx=540-1.5*G,gy=520;
 const OPT=[['t',3,2],['s',3,2],['s',2,2],['s',3,1]];
 const fly=cl((t-T.sol)/.6);
 return <AbsoluteFill style={{background:'#f3ead8'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <rect width={1080} height={1920} fill="#f3ead8"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(i*197)%1080} cy={120+((i*331)%1700)} r={60+(i%3)*30} fill={Y} opacity={.08}/>)}
   <g transform={`translate(540 ${gy+1.5*G}) scale(${PB(t,.05,.4)}) translate(-540 ${-(gy+1.5*G)})`}>
    <rect x={gx-16} y={gy-16} width={3*G+32} height={3*G+32} rx={28} fill="#fff" stroke={INK} strokeWidth={10}/>
    {[0,1,2].map(r=>[0,1,2].map(c=>{const x=gx+c*G,y=gy+r*G;const miss=r===2&&c===2;
      const hlR=t>=T.r1&&t<T.r2&&r===2,hlC=t>=T.r2&&t<T.cta&&c===2;
      return <g key={r+'-'+c}><rect x={x+8} y={y+8} width={G-16} height={G-16} rx={18} fill={miss?'#fff3cf':(hlR||hlC)?'#fff3cf':'#f7f1e4'} stroke={INK} strokeWidth={miss?6:3} strokeDasharray={miss?'14 10':undefined}/>
       {!miss&&cell(SHP[r][c],c+1,COL[r],x+G/2,y+G/2,.9)}
       {miss&&t<T.sol+.3&&txt(x+G/2,y+G/2+40,'?',120,R,1-fly,10)}</g>;}))}
   </g>
   {/* Antwort-Optionen */}
   {OPT.map((o,i)=>{const ox=150+i*260,oy=1360;const win=i===1;
     const p=PB(t,.6+i*.1,.3);const fade=t>=T.sol&&!win?1-cl((t-T.sol)/.3):1;
     const tx=win?ox+(gx+2.5*G-ox)*fly:ox,ty=win?oy+(gy+2.5*G-oy)*fly:oy;
     return <g key={i} opacity={fade} transform={`translate(${tx} ${ty}) scale(${p*(win&&t>=T.sol?1+.1*Math.sin(Math.PI*fly):1)})`}>
      {!(win&&fly>.95)&&<rect x={-112} y={-90} width={224} height={180} rx={20} fill="#fff" stroke={win&&t>=T.sol?'#2a9d8f':INK} strokeWidth={win&&t>=T.sol?10:6}/>}
      {cell(o[0] as string,o[1] as number,COL[o[2] as number],0,10,.72)}
      {!(win&&t>=T.sol)&&<g><circle cx={0} cy={-90} r={30} fill={Y} stroke={INK} strokeWidth={5}/>{txt(0,-78,'ABCD'[i],36,INK,1,0)}</g>}</g>;})}
   <g transform={`translate(540 120) scale(${PB(t,0,.35)})`}><rect x={-180} y={-40} width={360} height={72} rx={36} fill={R} stroke={INK} strokeWidth={6}/>{txt(0,12,L.pill,fit(L.pill,38,320),'#fff',1,0)}</g>
   {t<T.cd&&<g transform={`translate(540 255) scale(${PB(t,0,.35)})`}>{txt(0,0,L.hook,fit(L.hook,88),Y)}{txt(0,85,L.s1,fit(L.s1,56,1000),'#fff',1,11)}</g>}
   {t>=T.cd&&t<T.sol&&<g transform={`translate(540 255) scale(${PB(t,T.cd,.35)})`}>{txt(0,0,L.q,fit(L.q,100),Y)}{txt(0,80,L.ab,fit(L.ab,46,1000),'#fff',1,10)}</g>}
   {cdN>0&&<g transform={`translate(540 1600) scale(${PB(t,T.cd+(5-cdN),.25)})`}><circle r={74} fill={C} stroke={INK} strokeWidth={8}/>{txt(0,34,String(cdN),96,cdN<=2?R:INK,1,0)}</g>}
   {t>=T.sol&&<g transform={`translate(540 330) rotate(-4) scale(${PB(t,T.sol,.3)})`}><rect x={-360} y={-70} width={720} height={130} rx={30} fill="#2a9d8f" stroke={INK} strokeWidth={8}/>{txt(0,28,L.sol,fit(L.sol,76,680),'#fff',1,10)}</g>}
   {t>=T.r1&&t<T.cta&&txt(540,1340,'① '+L.r1,fit(L.r1,52,980),'#fff',cl((t-T.r1)/.3),11)}
   {t>=T.r2&&t<T.cta&&txt(540,1430,'② '+L.r2,fit(L.r2,52,980),'#fff',cl((t-T.r2)/.3),11)}
   {t>=T.cta&&<g transform={`translate(540 1560) scale(${PB(t,T.cta,.35)*(.97+.03*Math.sin(t*6))})`}><rect x={-490} y={-62} width={980} height={124} rx={62} fill={Y} stroke={INK} strokeWidth={8}/>{txt(0,18,L.c1,fit(L.c1,50,920),INK,1,0)}</g>}
   {t>=T.cta+.4&&txt(540,1720,L.c2,fit(L.c2,44,980),INK,cl((t-T.cta-.4)/.3),0)}
  </svg>
 </AbsoluteFill>;
};
const Root:React.FC=()=><>{['de','en','es','pt','fr'].map(l=><Composition key={l} id={'MX'+l.toUpperCase()} component={MX} durationInFrames={Math.round((D+SH[l][0]+SH[l][1])*30)} fps={30} width={1080} height={1920} defaultProps={{lang:l}}/>)}</>;
registerRoot(Root);
