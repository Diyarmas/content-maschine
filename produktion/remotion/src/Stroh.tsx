import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot} from 'remotion';
import {Y,R,C,cl,eio,PB,FONT} from './kit';
// Topologie-Format (Viral-Liste #4 UNIVEA 76 Mio.) – eigene Variante: Löcher im Strohhalm, ohne Stimme (17.12.)
const INK='#1d2540', D=16.5;
const TX:any={
 de:{pill:'🧠 TOPOLOGIE',hook:'WIE VIELE LÖCHER HAT EIN STROHHALM?',s1:'Die meisten liegen falsch 😏',q:'0, 1 ODER 2?',ab:'Kommentiere deine Zahl 👇',sol:'NUR 1 LOCH! ✅',trick:'Drück ihn flach: Es bleibt ein Ring – wie ein Donut 🍩',c1:'TIPPE DOPPELT, WENN DU 1 GESAGT HAST 🔥',c2:'Schick das jemandem, der 2 sagt 😏'},
 en:{pill:'🧠 TOPOLOGY',hook:'HOW MANY HOLES DOES A STRAW HAVE?',s1:'Most people get it wrong 😏',q:'0, 1 OR 2?',ab:'Comment your number 👇',sol:'JUST 1 HOLE! ✅',trick:'Squash it flat: it stays a ring – like a donut 🍩',c1:'DOUBLE TAP IF YOU SAID 1 🔥',c2:'Send this to someone who says 2 😏'},
 es:{pill:'🧠 TOPOLOGÍA',hook:'¿CUÁNTOS AGUJEROS TIENE UNA PAJITA?',s1:'Casi todos fallan 😏',q:'¿0, 1 O 2?',ab:'Comenta tu número 👇',sol:'¡SOLO 1 AGUJERO! ✅',trick:'Aplástala: queda un anillo, como una dona 🍩',c1:'TOCA DOS VECES SI DIJISTE 1 🔥',c2:'Envíalo a alguien que diga 2 😏'},
 pt:{pill:'🧠 TOPOLOGIA',hook:'QUANTOS BURACOS TEM UMA PALHINHA?',s1:'Quase todos erram 😏',q:'0, 1 OU 2?',ab:'Comenta o teu número 👇',sol:'SÓ 1 BURACO! ✅',trick:'Espalma-a: fica um anel, como um donut 🍩',c1:'TOCA DUAS VEZES SE DISSESTE 1 🔥',c2:'Envia a alguém que diga 2 😏'},
 fr:{pill:'🧠 TOPOLOGIE',hook:'COMBIEN DE TROUS A UNE PAILLE ?',s1:'La plupart se trompent 😏',q:'0, 1 OU 2 ?',ab:'Commente ton chiffre 👇',sol:'UN SEUL TROU ! ✅',trick:'Écrase-la : il reste un anneau, comme un donut 🍩',c1:'TAPE DEUX FOIS SI TU AS DIT 1 🔥',c2:'Envoie ça à quelqu’un qui dit 2 😏'}};
const T={cd:2.6,go:7.9,flat:10.0,sol:10.6,cta:13.6};
const txt=(x:number,y:number,s:string,size:number,fill:string,op=1,stroke=14)=><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} stroke={INK} strokeWidth={stroke} paintOrder="stroke" opacity={op}>{s}</text>;
const fit=(s:string,max:number,w=1000)=>Math.min(max,w/(s.length*.58));
const ST:React.FC<{lang?:string}>=({lang='de'})=>{const L=TX[lang];const t=useCurrentFrame()/30;
 const cdN=t>=T.cd&&t<T.go?5-Math.floor(t-T.cd):0;
 const u=eio((t-T.go)/(T.flat-T.go));
 const rx=80+170*u, ry=26+144*u, h=660*(1-u), cx=540, cyBot=1290-110*u, cyTop=cyBot-h, hole=.62-.1*u;
 const wob=t<T.go?Math.sin(t*2)*3:0;
 const stripes=[...Array(16)].map((_,i)=>{const y=cyTop+i*h/8-h/16;return <path key={i} d={`M${cx-rx} ${y} L${cx+rx} ${y-60}`} stroke="#fff" strokeWidth={26*(1-u)+0.01} opacity={1-u}/>;});
 const pickO=t>=T.sol?1:0;
 return <AbsoluteFill style={{background:'#f3ead8'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <rect width={1080} height={1920} fill="#f3ead8"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(i*197)%1080} cy={120+((i*331)%1700)} r={60+(i%3)*30} fill={Y} opacity={.08}/>)}
   <defs><clipPath id="body"><rect x={cx-rx} y={cyTop} width={2*rx} height={Math.max(h,0.01)}/></clipPath></defs>
   <g transform={`rotate(${wob} 540 1000) translate(540 1000) scale(${PB(t,.1,.45)}) translate(-540 -1000)`}>
    <ellipse cx={cx+8} cy={cyBot+12} rx={rx} ry={ry} fill="#00000022"/>
    {/* Körper */}
    {h>1&&<g><rect x={cx-rx} y={cyTop} width={2*rx} height={h} fill={R}/><g clipPath="url(#body)">{stripes}</g><line x1={cx-rx} y1={cyTop} x2={cx-rx} y2={cyBot} stroke={INK} strokeWidth={8}/><line x1={cx+rx} y1={cyTop} x2={cx+rx} y2={cyBot} stroke={INK} strokeWidth={8}/></g>}
    <ellipse cx={cx} cy={cyBot} rx={rx} ry={ry} fill={R} stroke={INK} strokeWidth={8}/>
    {/* Deckel / Ring oben */}
    <ellipse cx={cx} cy={cyTop} rx={rx} ry={ry} fill={u>.98?'#f08a5d':R} stroke={INK} strokeWidth={8}/>
    <ellipse cx={cx} cy={cyTop} rx={rx*hole} ry={ry*hole} fill="#3a2230" stroke={INK} strokeWidth={6}/>
    {t>=T.sol&&<ellipse cx={cx} cy={cyTop} rx={rx*hole+30} ry={ry*hole+30} fill="none" stroke={Y} strokeWidth={12} opacity={.5+.5*Math.sin(t*8)}/>}
   </g>
   <g transform={`translate(540 120) scale(${PB(t,0,.35)})`}><rect x={-190} y={-40} width={380} height={72} rx={36} fill={R} stroke={INK} strokeWidth={6}/>{txt(0,12,L.pill,fit(L.pill,38,340),'#fff',1,0)}</g>
   {t<T.cd&&<g transform={`translate(540 255) scale(${PB(t,0,.35)})`}>{txt(0,0,L.hook,fit(L.hook,90),Y)}{txt(0,85,L.s1,fit(L.s1,54,1000),'#fff',1,11)}</g>}
   {t>=T.cd&&t<T.sol&&<g transform={`translate(540 255) scale(${PB(t,T.cd,.35)})`}>{txt(0,0,L.q,fit(L.q,110),Y)}{txt(0,80,L.ab,fit(L.ab,50,1000),'#fff',1,10)}</g>}
   {/* Antwort-Buttons */}
   {t<T.go+.3&&[0,1,2].map(n=><g key={n} transform={`translate(${300+n*240} 1500) scale(${PB(t,.5+n*.12,.3)*(1-cl((t-T.go)/.3))})`}><circle r={78} fill={[Y,'#2a9d8f','#8e7dbe'][n]} stroke={INK} strokeWidth={8}/>{txt(0,34,String(n),96,'#fff',1,10)}</g>)}
   {cdN>0&&<g transform={`translate(540 1690) scale(${PB(t,T.cd+(5-cdN),.25)})`}><circle r={74} fill={C} stroke={INK} strokeWidth={8}/>{txt(0,34,String(cdN),96,cdN<=2?R:INK,1,0)}</g>}
   {t>=T.sol&&<g transform={`translate(540 330) rotate(-4) scale(${PB(t,T.sol,.3)})`}><rect x={-360} y={-70} width={720} height={130} rx={30} fill="#2a9d8f" stroke={INK} strokeWidth={8}/>{txt(0,28,L.sol,fit(L.sol,78,680),'#fff',1,10)}</g>}
   {t>=T.sol+.5&&t<T.cta&&txt(540,1520,L.trick,fit(L.trick,50,1020),'#fff',cl((t-T.sol-.5)/.3),11)}
   {t>=T.cta&&<g transform={`translate(540 1560) scale(${PB(t,T.cta,.35)*(.97+.03*Math.sin(t*6))})`}><rect x={-490} y={-62} width={980} height={124} rx={62} fill={Y} stroke={INK} strokeWidth={8}/>{txt(0,18,L.c1,fit(L.c1,50,920),INK,1,0)}</g>}
   {t>=T.cta+.4&&txt(540,1720,L.c2,fit(L.c2,44,980),INK,cl((t-T.cta-.4)/.3),0)}
   {pickO>0&&t<T.sol+1.5&&[...Array(30)].map((_,i)=>{const v=(t-T.sol)/1.5;const a=i*12*Math.PI/180;const x=540+Math.cos(a)*v*520,y=1100+Math.sin(a)*v*520+v*v*300;return <rect key={'c'+i} x={x} y={y} width={18} height={10} fill={[R,Y,'#2a9d8f','#8e7dbe'][i%4]} opacity={1-v} transform={`rotate(${i*40+v*400} ${x} ${y})`}/>;})}
  </svg>
 </AbsoluteFill>;
};
const Root:React.FC=()=><>{['de','en','es','pt','fr'].map(l=><Composition key={l} id={'ST'+l.toUpperCase()} component={ST} durationInFrames={Math.round(D*30)} fps={30} width={1080} height={1920} defaultProps={{lang:l}}/>)}</>;
registerRoot(Root);
