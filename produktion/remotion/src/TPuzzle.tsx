import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot} from 'remotion';
import {Y,R,C,cl,eio,PB,FONT} from './kit';
// Nachbau Viral-Liste #5 „T aus vier Teilen“ (PuzzleHive 71,6 Mio.) – eigene Zerlegung, ohne Stimme (17.12.)
const INK='#1d2540', D=16.5, U=172, OX=540-1.5*U, OY=1000-2*U;
const TX:any={
 de:{pill:'🧩 IQ-TEST',hook:'NUR 3 % SCHAFFEN DAS!',s1:'Baue aus diesen 4 Teilen ein T',q:'SCHAFFST DU ES IN 5 SEKUNDEN?',ab:'Schreib JA oder NEIN in die Kommentare 👇',sol:"SO GEHT'S! ✅",trick:'Der Trick: die schräge Kante gehört in die Mitte!',c1:'TIPPE DOPPELT, WENN DU ES GESCHAFFT HÄTTEST 🔥',c2:'Speichern & Freunde testen 😏'},
 en:{pill:'🧩 IQ TEST',hook:'ONLY 3% CAN DO THIS!',s1:'Build a T from these 4 pieces',q:'CAN YOU DO IT IN 5 SECONDS?',ab:'Comment YES or NO 👇',sol:'HERE IS HOW! ✅',trick:'The trick: the slanted edge goes in the middle!',c1:'DOUBLE TAP IF YOU WOULD HAVE MADE IT 🔥',c2:'Save it & test your friends 😏'},
 es:{pill:'🧩 TEST DE IQ',hook:'¡SOLO EL 3 % LO LOGRA!',s1:'Forma una T con estas 4 piezas',q:'¿LO LOGRAS EN 5 SEGUNDOS?',ab:'Escribe SÍ o NO en los comentarios 👇',sol:'¡ASÍ SE HACE! ✅',trick:'El truco: ¡el borde inclinado va en el centro!',c1:'TOCA DOS VECES SI LO HABRÍAS LOGRADO 🔥',c2:'Guárdalo y pon a prueba a tus amigos 😏'},
 pt:{pill:'🧩 TESTE DE QI',hook:'SÓ 3 % CONSEGUEM!',s1:'Forma um T com estas 4 peças',q:'CONSEGUES EM 5 SEGUNDOS?',ab:'Escreve SIM ou NÃO nos comentários 👇',sol:'É ASSIM! ✅',trick:'O truque: a aresta inclinada fica no meio!',c1:'TOCA DUAS VEZES SE TERIAS CONSEGUIDO 🔥',c2:'Guarda e testa os teus amigos 😏'},
 fr:{pill:'🧩 TEST DE QI',hook:'SEULS 3 % Y ARRIVENT !',s1:'Forme un T avec ces 4 pièces',q:'TU Y ARRIVES EN 5 SECONDES ?',ab:'Écris OUI ou NON en commentaire 👇',sol:'VOILÀ COMMENT ! ✅',trick:'L’astuce : le bord en biais va au milieu !',c1:'TAPE DEUX FOIS SI TU AURAIS RÉUSSI 🔥',c2:'Enregistre et teste tes amis 😏'}};
// Teile in T-Einheiten (T: Balken 0..3 x 0..1, Stiel 1..2 x 1..4)
const PIECES:{pts:[number,number][];col:string;s:[number,number,number]}[]=[
 {pts:[[0,0],[0.5,0],[2,1.5],[2,2.5],[1,2.5],[1,1],[0,1]],col:'#e76f51',s:[270,780,38]},
 {pts:[[0.5,0],[2.5,0],[2.5,1],[2,1],[2,1.5]],col:'#2a9d8f',s:[800,720,-70]},
 {pts:[[2.5,0],[3,0],[3,1],[2.5,1]],col:Y,s:[830,1290,62]},
 {pts:[[1,2.5],[2,2.5],[2,4],[1,4]],col:'#8e7dbe',s:[270,1310,-35]}];
const cen=(p:[number,number][])=>{const n=p.length;return [p.reduce((a,b)=>a+b[0],0)/n,p.reduce((a,b)=>a+b[1],0)/n];};
const SH={"de": [4.32, 3.01], "en": [3.52, 1.25], "es": [2.48, 0.85], "pt": [2.24, 0.37], "fr": [2.24, 0.85]};
const T0={cd:2.6,go:7.9,dt:.75,sol:11.0,cta:13.6};
const txt=(x:number,y:number,s:string,size:number,fill:string,op=1,stroke=14)=><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} stroke={INK} strokeWidth={stroke} paintOrder="stroke" opacity={op}>{s}</text>;
const fit=(s:string,max:number,w=1000)=>Math.min(max,w/(s.length*.58));
const TP:React.FC<{lang?:string}>=({lang='de'})=>{const L=TX[lang];const t=useCurrentFrame()/30;const [A,B]=(SH as any)[lang];const T:any={};for(const k in T0)T[k]=(T0 as any)[k]+(k==='dt'?0:A)+(k==='cta'?B:0);
 const cdN=t>=T.cd&&t<T.go?5-Math.floor(t-T.cd):0;
 return <AbsoluteFill style={{background:'#f3ead8'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <rect width={1080} height={1920} fill="#f3ead8"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(i*197)%1080} cy={120+((i*331)%1700)} r={60+(i%3)*30} fill={Y} opacity={.08}/>)}
   {/* Ziel-Umriss erscheint erst bei der Lösung */}
   {t>=T.go&&<path d={`M${OX} ${OY} h${3*U} v${U} h${-U} v${3*U} h${-U} v${-3*U} h${-U}Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeDasharray="18 14" opacity={cl((t-T.go)/.3)*.9}/>}
   {PIECES.map((P,i)=>{const [cx,cy]=cen(P.pts);const ex=OX+cx*U,ey=OY+cy*U;const a=T.go+i*T.dt;const u=eio((t-a)/T.dt);
     const pop=PB(t,.15+i*.12,.35);const wob=t<T.go?Math.sin(t*2+i)*4:0;
     const x=P.s[0]+(ex-P.s[0])*u,y=P.s[1]+(ey-P.s[1])*u,rot=(P.s[2]+wob)*(1-u);
     const d='M'+P.pts.map(([px,py])=>`${(px-cx)*U} ${(py-cy)*U}`).join(' L')+'Z';
     const glow=i===0&&t>=T.sol&&t<T.cta;
     return <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${pop})`}><path d={d} fill="#00000022" transform="translate(8 10)"/><path d={d} fill={P.col} stroke={glow?R:INK} strokeWidth={glow?14:8} strokeLinejoin="round"/></g>;})}
   <g transform={`translate(540 120) scale(${PB(t,0,.35)})`}><rect x={-170} y={-40} width={340} height={72} rx={36} fill={R} stroke={INK} strokeWidth={6}/>{txt(0,12,L.pill,fit(L.pill,38,300),'#fff',1,0)}</g>
   {t<T.cd&&<g transform={`translate(540 255) scale(${PB(t,0,.35)})`}>{txt(0,0,L.hook,fit(L.hook,96),Y)}{txt(0,85,L.s1,fit(L.s1,52,980),'#fff',1,11)}</g>}
   {t>=T.cd&&t<T.sol&&<g transform={`translate(540 255) scale(${PB(t,T.cd,.35)})`}>{txt(0,0,L.q,fit(L.q,80),Y)}{txt(0,80,L.ab,fit(L.ab,46,980),'#fff',1,10)}</g>}
   {cdN>0&&<g transform={`translate(540 1560) scale(${PB(t,T.cd+(5-cdN),.25)})`}><circle r={84} fill={C} stroke={INK} strokeWidth={8}/>{txt(0,38,String(cdN),110,cdN<=2?R:INK,1,0)}</g>}
   {t>=T.sol&&<g transform={`translate(540 330) rotate(-4) scale(${PB(t,T.sol,.3)})`}><rect x={-360} y={-70} width={720} height={130} rx={30} fill="#2a9d8f" stroke={INK} strokeWidth={8}/>{txt(0,28,L.sol,fit(L.sol,76,680),'#fff',1,10)}</g>}
   {t>=T.sol+.5&&t<T.cta&&txt(540,1560,L.trick,fit(L.trick,50,1020),'#fff',cl((t-T.sol-.5)/.3),11)}
   {t>=T.cta&&<g transform={`translate(540 1580) scale(${PB(t,T.cta,.35)*(.97+.03*Math.sin(t*6))})`}><rect x={-490} y={-62} width={980} height={124} rx={62} fill={Y} stroke={INK} strokeWidth={8}/>{txt(0,18,L.c1,fit(L.c1,50,920),INK,1,0)}</g>}
   {t>=T.cta+.4&&txt(540,1740,L.c2,fit(L.c2,44,980),INK,cl((t-T.cta-.4)/.3),0)}
   {t>=T.sol&&t<T.sol+1.5&&[...Array(30)].map((_,i)=>{const u=(t-T.sol)/1.5;const ang=i*12*Math.PI/180;const cx=540+Math.cos(ang)*u*520,cy=1000+Math.sin(ang)*u*520+u*u*300;return <rect key={'c'+i} x={cx} y={cy} width={18} height={10} fill={[R,Y,'#2a9d8f','#8e7dbe'][i%4]} opacity={1-u} transform={`rotate(${i*40+u*400} ${cx} ${cy})`}/>;})}
  </svg>
 </AbsoluteFill>;
};
const Root:React.FC=()=><>{['de','en','es','pt','fr'].map(l=><Composition key={l} id={'TP'+l.toUpperCase()} component={TP} durationInFrames={Math.round((D+SH[l][0]+SH[l][1])*30)} fps={30} width={1080} height={1920} defaultProps={{lang:l}}/>)}</>;
registerRoot(Root);
