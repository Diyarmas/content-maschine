import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot} from 'remotion';
import {Y,R,C,cl,PB,FONT} from './kit';
// „Haus vom Nikolaus“ als Lebkuchenhaus – Einstrich-Rätsel, ohne Stimme (17.12., Feedback-Backlog HOCH). Lösung: B (untere Ecke, ungerader Grad).
const INK='#1d2540', D=18.5;
const TX:any={
 de:{pill:'🎄 WEIHNACHTS-TEST',hook:'NUR 3 % SCHAFFEN DAS!',s1:'Zeichne das Lebkuchenhaus in EINEM Strich',s2:'Ohne abzusetzen · keine Linie doppelt',q:'WO MUSST DU ANFANGEN?',ab:'A oder B? Schreib es in die Kommentare 👇',fail:'VON A: STECKENGEBLIEBEN! ❌',ok:'VON B KLAPPT ES! ✅',why:['Nur die unteren Ecken haben 3 Linien –','dort musst du starten!'],c1:'TIPPE DOPPELT, WENN DU B HATTEST 🔥',c2:'Speichern & die Familie testen 🎄'},
 en:{pill:'🎄 CHRISTMAS TEST',hook:'ONLY 3% CAN DO THIS!',s1:'Draw the gingerbread house in ONE line',s2:'No lifting the pen · no line twice',q:'WHERE DO YOU HAVE TO START?',ab:'A or B? Write it in the comments 👇',fail:'FROM A: STUCK! ❌',ok:'FROM B IT WORKS! ✅',why:['Only the bottom corners have 3 lines –','you have to start there!'],c1:'DOUBLE TAP IF YOU SAID B 🔥',c2:'Save it & test your family 🎄'},
 es:{pill:'🎄 TEST DE NAVIDAD',hook:'¡SOLO EL 3 % LO LOGRA!',s1:'Dibuja la casita de jengibre de UN solo trazo',s2:'Sin levantar el lápiz · ninguna línea dos veces',q:'¿DÓNDE TIENES QUE EMPEZAR?',ab:'¿A o B? Escríbelo en los comentarios 👇',fail:'DESDE A: ¡ATASCADO! ❌',ok:'¡DESDE B FUNCIONA! ✅',why:['Solo las esquinas de abajo tienen 3 líneas:','¡hay que empezar ahí!'],c1:'TOCA DOS VECES SI DIJISTE B 🔥',c2:'Guárdalo y pon a prueba a tu familia 🎄'},
 pt:{pill:'🎄 TESTE DE NATAL',hook:'SÓ 3 % CONSEGUEM!',s1:'Desenha a casinha de gengibre num SÓ traço',s2:'Sem levantar o lápis · nenhuma linha duas vezes',q:'ONDE TENS DE COMEÇAR?',ab:'A ou B? Escreve nos comentários 👇',fail:'A PARTIR DE A: PRESO! ❌',ok:'A PARTIR DE B RESULTA! ✅',why:['Só os cantos de baixo têm 3 linhas –','tens de começar aí!'],c1:'TOCA DUAS VEZES SE DISSESTE B 🔥',c2:'Guarda e testa a tua família 🎄'},
 fr:{pill:'🎄 TEST DE NOËL',hook:'SEULS 3 % Y ARRIVENT !',s1:"Dessine la maison en pain d'épices d'UN seul trait",s2:'Sans lever le crayon · aucune ligne deux fois',q:'OÙ DOIS-TU COMMENCER ?',ab:'A ou B ? Écris-le en commentaire 👇',fail:'DEPUIS A : BLOQUÉ ! ❌',ok:'DEPUIS B, ÇA MARCHE ! ✅',why:['Seuls les coins du bas ont 3 lignes :','il faut commencer là !'],c1:'TAPE DEUX FOIS SI TU AS DIT B 🔥',c2:'Enregistre et teste ta famille 🎄'}};
// Ecken: 0=BL 1=BR 2=TL 3=TR 4=Dach
const V:[number,number][]=[[290,1330],[790,1330],[290,860],[790,860],[540,600]];
const FAIL=[[4,2],[2,0],[0,1],[1,3],[3,4]];
const OK=[[0,2],[2,3],[3,0],[0,1],[1,2],[2,4],[4,3],[3,1]];
const ALL=[[0,1],[0,2],[1,3],[2,3],[0,3],[1,2],[2,4],[3,4]];
const T={ab:2.2,cd:3.0,fail:6.2,stuck:7.75,ok:9.4,okEnd:12.6,why:13.2,cta:16.0};
const seg=(a:number,b:number,u:number,key:string,col='#fff',w=22)=>{if(u<=0)return null;const [x1,y1]=V[a],[x2,y2]=V[b];const x=x1+(x2-x1)*cl(u),y=y1+(y2-y1)*cl(u);
 return <g key={key}><line x1={x1} y1={y1} x2={x} y2={y} stroke={INK} strokeWidth={w+12} strokeLinecap="round"/><line x1={x1} y1={y1} x2={x} y2={y} stroke={col} strokeWidth={w} strokeLinecap="round"/></g>;};
const path=(P:number[][],t:number,a:number,dt:number,col:string)=>P.map(([s,e],i)=>seg(s,e,(t-a-i*dt)/dt,col+i,col));
const pen=(P:number[][],t:number,a:number,dt:number)=>{const i=Math.floor((t-a)/dt);if(i<0||i>=P.length)return null;const u=cl((t-a-i*dt)/dt);const [s,e]=P[i];const x=V[s][0]+(V[e][0]-V[s][0])*u,y=V[s][1]+(V[e][1]-V[s][1])*u;
 return <g transform={`translate(${x} ${y}) rotate(35)`}><rect x={-14} y={-150} width={28} height={130} rx={8} fill="#e63946" stroke={INK} strokeWidth={5}/><path d="M-14 -20 L0 0 L14 -20Z" fill="#fff" stroke={INK} strokeWidth={5}/><rect x={-14} y={-150} width={28} height={18} fill="#fff" stroke={INK} strokeWidth={4}/></g>;};
const txt=(x:number,y:number,s:string,size:number,fill:string,op=1,stroke=14)=><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} stroke={INK} strokeWidth={stroke} paintOrder="stroke" opacity={op}>{s}</text>;
const fit=(s:string,max:number,w=1000)=>Math.min(max,w/(s.length*.58));
const Nik:React.FC<{lang?:string}>=({lang='de'})=>{const L=TX[lang];const t=useCurrentFrame()/30;
 const hook=PB(t,0,.35), hp=PB(t,.15,.5);
 const showFail=t>=T.fail&&t<T.ok-.1, showOk=t>=T.ok;
 const cdN=t>=T.cd&&t<T.fail?3-Math.floor(t-T.cd):0;
 const flakes=[...Array(40)].map((_,i)=>{const x=(i*137)%1080,sp=60+(i%5)*25,y=((i*233)+t*sp)%1920;return <circle key={i} cx={x+Math.sin(t+i)*15} cy={y} r={3+(i%4)*2} fill="#fff" opacity={.55}/>;});
 const stamp=(s:string,a:number,b:number,col:string)=>{if(t<a||t>b)return null;const p=PB(t,a,.3);return <g transform={`translate(540 470) rotate(-4) scale(${p})`}><rect x={-470} y={-70} width={940} height={130} rx={30} fill={col} stroke={INK} strokeWidth={8}/>{txt(0,28,s,fit(s,72,880),'#fff',1,10)}</g>;};
 const marker=(i:number,lab:string,col:string,dx:number,dy:number)=>{const p=PB(t,T.ab+(lab==='B'?.15:0),.35);return <g transform={`translate(${V[i][0]+dx} ${V[i][1]+dy}) scale(${p})`}><circle r={52} fill={col} stroke={INK} strokeWidth={7}/>{txt(0,22,lab,62,'#fff',1,0)}</g>;};
 return <AbsoluteFill style={{background:'#16213e'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f1a3a"/><stop offset="1" stopColor="#2b3a67"/></linearGradient></defs>
   <rect width={1080} height={1920} fill="url(#sky)"/>
   <circle cx={960} cy={560} r={55} fill="#fdf1c7" opacity={.9}/>
   {flakes}
   <rect x={0} y={1420} width={1080} height={500} fill="#eef3fb"/><path d="M0 1420 Q270 1380 540 1420 T1080 1420 V1440 H0Z" fill="#eef3fb"/>
   {/* Lebkuchenhaus */}
   <g opacity={cl(hp)}>
    <path d={`M${V[0][0]} ${V[0][1]} L${V[1][0]} ${V[1][1]} L${V[3][0]} ${V[3][1]} L${V[4][0]} ${V[4][1]} L${V[2][0]} ${V[2][1]}Z`} fill="#b5703a" stroke={INK} strokeWidth={10} strokeLinejoin="round"/>
    <path d={`M${V[2][0]} ${V[2][1]} L${V[4][0]} ${V[4][1]} L${V[3][0]} ${V[3][1]}Z`} fill="#9a5a2b"/>
    {[...Array(9)].map((_,i)=><circle key={i} cx={330+i*57} cy={1300} r={11} fill={['#e63946','#2a9d8f',Y][i%3]} stroke={INK} strokeWidth={3}/>)}
    {ALL.map(([a,b],i)=><line key={'g'+i} x1={V[a][0]} y1={V[a][1]} x2={V[b][0]} y2={V[b][1]} stroke="#fff" strokeOpacity={.35} strokeWidth={10} strokeDasharray="4 22" strokeLinecap="round"/>)}
    {t>=T.stuck&&t<T.ok-.1&&[[2,3],[0,3],[1,2]].map(([a,b],i)=><line key={'r'+i} x1={V[a][0]} y1={V[a][1]} x2={V[b][0]} y2={V[b][1]} stroke="#e63946" strokeWidth={10} strokeDasharray="18 16" strokeLinecap="round" opacity={.5+.5*Math.abs(Math.sin(t*8))}/>)}
   </g>
   {showFail&&path(FAIL,t,T.fail,.3,'#ffd6e0')}
   {showOk&&path(OK,t,T.ok,.4,'#ffffff')}
   {showOk&&OK.map(([s,e],i)=>{const a=T.ok+(i+1)*.4;if(t<a)return null;const p=PB(t,a,.3);const x=V[s][0]+(V[e][0]-V[s][0])*.3,y=V[s][1]+(V[e][1]-V[s][1])*.3;return <g key={'n'+i} transform={`translate(${x} ${y}) scale(${p*.8})`}><circle r={30} fill={Y} stroke={INK} strokeWidth={5}/>{txt(0,13,String(i+1),36,INK,1,0)}</g>;})}
   {V.map(([x,y],i)=><circle key={'v'+i} cx={x} cy={y} r={16} fill="#fff" stroke={INK} strokeWidth={6} opacity={cl(hp)}/>)}
   {t>=T.ab&&marker(4,'A','#e63946',0,-80)}
   {t>=T.ab&&marker(0,'B','#2a9d8f',-95,-20)}
   {showFail&&pen(FAIL,t,T.fail,.3)}
   {showOk&&pen(OK,t,T.ok,.4)}
   {t>=T.why&&[0,1].map(i=>{const p=PB(t,T.why+i*.15,.3);return <g key={'d'+i} transform={`translate(${V[i][0]} ${V[i][1]+95}) scale(${p})`}><rect x={-44} y={-40} width={88} height={72} rx={20} fill={Y} stroke={INK} strokeWidth={6}/>{txt(0,18,'3',48,INK,1,0)}</g>;})}
   {/* Kopf */}
   <g transform={`translate(540 110) scale(${hook})`}><rect x={-230} y={-40} width={460} height={72} rx={36} fill="#e63946" stroke={INK} strokeWidth={6}/>{txt(0,12,L.pill,fit(L.pill,38,420),'#fff',1,0)}</g>
   {t<T.ab+.1&&<g transform={`translate(540 245) scale(${hook})`}>{txt(0,0,L.hook,fit(L.hook,96),Y)}</g>}
   {t<T.ab+.1&&<g opacity={cl((t-.5)/.3)}>{txt(540,330,L.s1,fit(L.s1,46,980),'#fff',1,10)}{txt(540,395,L.s2,fit(L.s2,38,980),'#cfe3ff',1,8)}</g>}
   {t>=T.ab&&t<T.fail&&<g transform={`translate(540 250) scale(${PB(t,T.ab,.35)})`}>{txt(0,0,L.q,fit(L.q,84),Y)}{txt(0,80,L.ab,fit(L.ab,44,980),'#fff',1,9)}</g>}
   {cdN>0&&<g transform={`translate(880 760) scale(${PB(t,T.cd+(3-cdN),.25)})`}><circle r={78} fill={C} stroke={INK} strokeWidth={8}/>{txt(0,36,String(cdN),104,cdN===1?'#e63946':INK,1,0)}</g>}
   {stamp(L.fail,T.stuck,T.ok-.1,'#e63946')}
   {stamp(L.ok,T.okEnd,T.cta+.2,'#2a9d8f')}
   {t>=T.why&&t<T.cta&&<g opacity={cl((t-T.why)/.3)}>{txt(540,1580,L.why[0],fit(L.why[0],54,1020),'#fff',1,10)}{txt(540,1650,L.why[1],fit(L.why[1],58,1020),Y,1,10)}</g>}
   {t>=T.cta&&<g transform={`translate(540 1600) scale(${PB(t,T.cta,.35)*(.97+.03*Math.sin(t*6))})`}><rect x={-480} y={-62} width={960} height={124} rx={62} fill={Y} stroke={INK} strokeWidth={8}/>{txt(0,18,L.c1,fit(L.c1,52,900),INK,1,0)}</g>}
   {t>=T.cta+.4&&txt(540,1760,L.c2,fit(L.c2,44,980),'#1d2540',cl((t-T.cta-.4)/.3),0)}
   {t>=T.okEnd&&t<T.okEnd+1.5&&[...Array(30)].map((_,i)=>{const u=(t-T.okEnd)/1.5;const ang=i*12*Math.PI/180;return <rect key={'c'+i} x={540+Math.cos(ang)*u*520} y={1000+Math.sin(ang)*u*520+u*u*300} width={18} height={10} fill={['#e63946',Y,'#2a9d8f','#fff'][i%4]} opacity={1-u} transform={`rotate(${i*40+u*400} ${540+Math.cos(ang)*u*520} ${1000+Math.sin(ang)*u*520})`}/>;})}
  </svg>
 </AbsoluteFill>;
};
const Root:React.FC=()=><>{['de','en','es','pt','fr'].map(l=><Composition key={l} id={'Nik'+l.toUpperCase()} component={Nik} durationInFrames={Math.round(D*30)} fps={30} width={1080} height={1920} defaultProps={{lang:l}}/>)}</>;
registerRoot(Root);
