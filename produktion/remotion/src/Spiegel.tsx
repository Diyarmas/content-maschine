import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot} from 'remotion';
import {Y,R,C,cl,eio,PB,FONT} from './kit';
// Nachbau Viral #2 (Uhr-Rätsel) – eigene Variante: Spiegel-Uhr. Stimme folgt nach Reset (SH-Map wie TPuzzle).
const INK='#1d2540', D=17;
const SH:any={de:[0,0],en:[0,0],es:[0,0],pt:[0,0],fr:[0,0]};
const TX:any={
 de:{pill:'🪞 SPIEGEL-RÄTSEL',hook:'DIESE UHR SIEHST DU IM SPIEGEL',s1:'Wie spät ist es WIRKLICH in 1 Stunde?',q:'WIE SPÄT IN 1 STUNDE?',ab:'Schreib die Uhrzeit in die Kommentare 👇',sol:'4 UHR! ✅',trick:'Im Spiegel ist alles vertauscht: 9 Uhr = in echt 3 Uhr',c1:'TIPPE DOPPELT, WENN DU 4 GESAGT HAST 🔥',c2:'Schick das jemandem, der 10 sagt 😏'},
 en:{pill:'🪞 MIRROR RIDDLE',hook:'YOU SEE THIS CLOCK IN A MIRROR',s1:'What time is it REALLY in 1 hour?',q:'WHAT TIME IN 1 HOUR?',ab:'Comment the time 👇',sol:"4 O'CLOCK! ✅",trick:"Mirrors flip everything: 9 o'clock = really 3 o'clock",c1:'DOUBLE TAP IF YOU SAID 4 🔥',c2:'Send this to someone who says 10 😏'},
 es:{pill:'🪞 ACERTIJO DEL ESPEJO',hook:'VES ESTE RELOJ EN UN ESPEJO',s1:'¿Qué hora es DE VERDAD dentro de 1 hora?',q:'¿QUÉ HORA EN 1 HORA?',ab:'Escribe la hora en los comentarios 👇',sol:'¡LAS 4! ✅',trick:'El espejo invierte todo: las 9 = en realidad las 3',c1:'TOCA DOS VECES SI DIJISTE 4 🔥',c2:'Envíalo a alguien que diga 10 😏'},
 pt:{pill:'🪞 CHARADA DO ESPELHO',hook:'VÊS ESTE RELÓGIO NUM ESPELHO',s1:'Que horas são DE VERDADE daqui a 1 hora?',q:'QUE HORAS EM 1 HORA?',ab:'Escreve a hora nos comentários 👇',sol:'4 HORAS! ✅',trick:'O espelho inverte tudo: 9 horas = na verdade 3 horas',c1:'TOCA DUAS VEZES SE DISSESTE 4 🔥',c2:'Envia a alguém que diga 10 😏'},
 fr:{pill:'🪞 ÉNIGME DU MIROIR',hook:'TU VOIS CETTE HORLOGE DANS UN MIROIR',s1:'Quelle heure est-il VRAIMENT dans 1 heure ?',q:'QUELLE HEURE DANS 1 HEURE ?',ab:'Écris l’heure en commentaire 👇',sol:'4 HEURES ! ✅',trick:'Le miroir inverse tout : 9 h = en vrai 3 h',c1:'TAPE DEUX FOIS SI TU AS DIT 4 🔥',c2:'Envoie ça à quelqu’un qui dit 10 😏'}};
const T0={cd:2.6,go:7.9,flip:8.9,tick:9.3,sol:10.6,cta:13.6};
const txt=(x:number,y:number,s:string,size:number,fill:string,op=1,stroke=14)=><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} stroke={INK} strokeWidth={stroke} paintOrder="stroke" opacity={op}>{s}</text>;
const fit=(s:string,max:number,w=1000)=>Math.min(max,w/(s.length*.58));
const Clock:React.FC<{h:number,m:number}>=({h,m})=>{const ha=(h%12+m/60)*30,ma=m*6;return <g>
 <circle r={250} fill="#fff" stroke={INK} strokeWidth={14}/>
 {[...Array(60)].map((_,i)=>{const a=i*6*Math.PI/180,r1=i%5?228:212;return <line key={i} x1={Math.sin(a)*r1} y1={-Math.cos(a)*r1} x2={Math.sin(a)*238} y2={-Math.cos(a)*238} stroke={INK} strokeWidth={i%5?3:7}/>;})}
 {[...Array(12)].map((_,i)=>{const n=i+1,a=n*30*Math.PI/180;return <text key={n} x={Math.sin(a)*170} y={-Math.cos(a)*170+20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={INK}>{n}</text>;})}
 <line x1={0} y1={0} x2={Math.sin(ha*Math.PI/180)*120} y2={-Math.cos(ha*Math.PI/180)*120} stroke={INK} strokeWidth={20} strokeLinecap="round"/>
 <line x1={0} y1={0} x2={Math.sin(ma*Math.PI/180)*190} y2={-Math.cos(ma*Math.PI/180)*190} stroke={R} strokeWidth={11} strokeLinecap="round"/>
 <circle r={16} fill={INK}/></g>;};
const SP:React.FC<{lang?:string}>=({lang='de'})=>{const L=TX[lang];const t=useCurrentFrame()/30;const [A,B]=SH[lang];const T:any={};for(const k in T0)T[k]=(T0 as any)[k]+A+(k==='cta'?B:0);
 const cdN=t>=T.cd&&t<T.go?5-Math.floor(t-T.cd):0;
 const fu=eio((t-T.go)/1.0);const sx=Math.cos(Math.PI*fu); // 1 -> -1 (gespiegelt -> echt)
 const tu=eio((t-T.tick)/1.0);const m=tu*60;const h=3;
 const inMirror=fu<.5;
 return <AbsoluteFill style={{background:'#f3ead8'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d6eef5"/><stop offset="1" stopColor="#a9d3e2"/></linearGradient></defs>
   <rect width={1080} height={1920} fill="#f3ead8"/>
   {[...Array(14)].map((_,i)=><circle key={i} cx={(i*197)%1080} cy={120+((i*331)%1700)} r={60+(i%3)*30} fill={Y} opacity={.08}/>)}
   <g transform={`translate(540 940) scale(${PB(t,.05,.4)})`}>
    <rect x={-380} y={-400} width={760} height={800} rx={60} fill="#b07a45" stroke={INK} strokeWidth={10}/>
    <rect x={-345} y={-365} width={690} height={730} rx={40} fill={inMirror?'url(#gl)':'#fdf6e8'} stroke={INK} strokeWidth={6}/>
    {inMirror&&<g opacity={.5}><path d="M-300 -300 L-180 -360 L-330 -60Z" fill="#fff"/><path d="M200 300 L300 240 L310 330Z" fill="#fff"/></g>}
    <g transform={`scale(${(-sx)*.95} .95)`}><Clock h={h} m={m}/></g>
    {!inMirror&&t<T.sol&&<g transform={`translate(0 -330) scale(${PB(t,T.go+.5,.3)})`}><rect x={-150} y={-36} width={300} height={64} rx={32} fill="#2a9d8f" stroke={INK} strokeWidth={6}/>{txt(0,14,'3:00',44,'#fff',1,0)}</g>}
    {t>=T.tick&&<g transform={`translate(0 -330) scale(${PB(t,T.tick,.3)})`}><rect x={-170} y={-36} width={340} height={64} rx={32} fill={R} stroke={INK} strokeWidth={6}/>{txt(0,14,'+1 h = 4:00',40,'#fff',1,0)}</g>}
   </g>
   <g transform={`translate(540 120) scale(${PB(t,0,.35)})`}><rect x={-230} y={-40} width={460} height={72} rx={36} fill={R} stroke={INK} strokeWidth={6}/>{txt(0,12,L.pill,fit(L.pill,38,420),'#fff',1,0)}</g>
   {t<T.cd&&<g transform={`translate(540 255) scale(${PB(t,0,.35)})`}>{txt(0,0,L.hook,fit(L.hook,84),Y)}{txt(0,85,L.s1,fit(L.s1,54,1000),'#fff',1,11)}</g>}
   {t>=T.cd&&t<T.sol&&<g transform={`translate(540 255) scale(${PB(t,T.cd,.35)})`}>{txt(0,0,L.q,fit(L.q,90),Y)}{txt(0,80,L.ab,fit(L.ab,48,1000),'#fff',1,10)}</g>}
   {t<T.go+.3&&['10:00','4:00','8:00'].map((s,n)=><g key={n} transform={`translate(${260+n*280} 1500) scale(${PB(t,.6+n*.12,.3)*(1-cl((t-T.go)/.3))})`}><rect x={-115} y={-58} width={230} height={116} rx={58} fill={[Y,'#2a9d8f','#8e7dbe'][n]} stroke={INK} strokeWidth={8}/>{txt(0,22,s,62,'#fff',1,10)}</g>)}
   {cdN>0&&<g transform={`translate(540 1690) scale(${PB(t,T.cd+(5-cdN),.25)})`}><circle r={74} fill={C} stroke={INK} strokeWidth={8}/>{txt(0,34,String(cdN),96,cdN<=2?R:INK,1,0)}</g>}
   {t>=T.sol&&<g transform={`translate(540 330) rotate(-4) scale(${PB(t,T.sol,.3)})`}><rect x={-330} y={-70} width={660} height={130} rx={30} fill="#2a9d8f" stroke={INK} strokeWidth={8}/>{txt(0,28,L.sol,fit(L.sol,80,620),'#fff',1,10)}</g>}
   {t>=T.sol+.4&&t<T.cta&&txt(540,1520,L.trick,fit(L.trick,48,1020),'#fff',cl((t-T.sol-.4)/.3),11)}
   {t>=T.cta&&<g transform={`translate(540 1560) scale(${PB(t,T.cta,.35)*(.97+.03*Math.sin(t*6))})`}><rect x={-490} y={-62} width={980} height={124} rx={62} fill={Y} stroke={INK} strokeWidth={8}/>{txt(0,18,L.c1,fit(L.c1,50,920),INK,1,0)}</g>}
   {t>=T.cta+.4&&txt(540,1720,L.c2,fit(L.c2,44,980),INK,cl((t-T.cta-.4)/.3),0)}
   {t>=T.sol&&t<T.sol+1.5&&[...Array(30)].map((_,i)=>{const v=(t-T.sol)/1.5;const a=i*12*Math.PI/180;const x=540+Math.cos(a)*v*520,y=940+Math.sin(a)*v*520+v*v*300;return <rect key={'c'+i} x={x} y={y} width={18} height={10} fill={[R,Y,'#2a9d8f','#8e7dbe'][i%4]} opacity={1-v} transform={`rotate(${i*40+v*400} ${x} ${y})`}/>;})}
  </svg>
 </AbsoluteFill>;
};
const Root:React.FC=()=><>{['de','en','es','pt','fr'].map(l=><Composition key={l} id={'SP'+l.toUpperCase()} component={SP} durationInFrames={Math.round((D+SH[l][0]+SH[l][1])*30)} fps={30} width={1080} height={1920} defaultProps={{lang:l}}/>)}</>;
registerRoot(Root);
