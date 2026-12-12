import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,FONT} from './kit';
import SDE from './w_sb_de.json';import SEN from './w_sb_en.json';import SES from './w_sb_es.json';import SPT from './w_sb_pt.json';import SFR from './w_sb_fr.json';
// Split Brain Varianten (gleiche Stimme wie v2, nur Bild neu): Becher, Schatzkisten (4), Geschenke, Eimer (4)
const W='#ffffff',O='#ff8c42',GOLD='#ffc93c';
const T:any={
 de:{W:SDE,sub:'SCHAFFST DU BEIDE KUGELN?',q:'WO SIND DIE KUGELN?',qs:'OBEN ? · UNTEN ?',got:'HATTEST DU BEIDE?',tap:'TIPPE DOPPELT!',go:'LOS!',lvl:'LEVEL'},
 en:{W:SEN,sub:'CAN YOU TRACK BOTH BALLS?',q:'WHERE ARE THE BALLS?',qs:'TOP ? · BOTTOM ?',got:'DID YOU GET BOTH?',tap:'DOUBLE TAP!',go:'GO!',lvl:'LEVEL'},
 es:{W:SES,sub:'¿PUEDES SEGUIR LAS DOS BOLAS?',q:'¿DÓNDE ESTÁN LAS BOLAS?',qs:'ARRIBA ? · ABAJO ?',got:'¿ACERTASTE LAS DOS?',tap:'¡TOCA DOS VECES!',go:'¡YA!',lvl:'NIVEL'},
 pt:{W:SPT,sub:'CONSEGUES SEGUIR AS DUAS?',q:'ONDE ESTÃO AS BOLAS?',qs:'CIMA ? · BAIXO ?',got:'ACERTASTE AS DUAS?',tap:'TOCA DUAS VEZES!',go:'JÁ!',lvl:'NÍVEL'},
 fr:{W:SFR,sub:'TU SUIS LES DEUX BALLES ?',q:'OÙ SONT LES BALLES ?',qs:'HAUT ? · BAS ?',got:'TU AS LES DEUX ?',tap:'TAPE DEUX FOIS !',go:'GO !',lvl:'NIVEAU'},
};
type V={n:number,obj:string,bt:[string,string],bb:[string,string],ct:string,cb:string,dt:number,gt:number,db:number,gb:number,seed:number,ballT:number,ballB:number,lvl:number};
export const VARS:Record<string,V>={
 cup:{n:3,obj:'cup',bt:['#6b2a2a','#230c0c'],bb:['#1f4f7a','#0a1a2c'],ct:'#e63946',cb:'#4cc9f0',dt:.42,gt:.2,db:.4,gb:.24,seed:11,ballT:2,ballB:0,lvl:2},
 chest:{n:4,obj:'chest',bt:['#2f5a3a','#0d2214'],bb:['#5a3d1f','#1f1408'],ct:'#8a5a36',cb:'#6b4226',dt:.46,gt:.22,db:.44,gb:.26,seed:23,ballT:1,ballB:3,lvl:3},
 gift:{n:3,obj:'gift',bt:['#7a1f2b','#2a0a10'],bb:['#1f5f4a','#0a2219'],ct:'#e63946',cb:'#2a9d8f',dt:.36,gt:.17,db:.35,gb:.2,seed:37,ballT:0,ballB:1,lvl:4},
 santa:{n:4,obj:'santa',bt:['#1f4d3a','#08180f'],bb:['#5c1a24','#1e070b'],ct:'#d62839',cb:'#2a9d8f',dt:.34,gt:.15,db:.33,gb:.17,seed:67,ballT:2,ballB:1,lvl:6},
 bell:{n:3,obj:'bell',bt:['#2b2f6b','#0c0e26'],bb:['#6b3a1f','#241206'],ct:'#ffc93c',cb:'#c0c8d4',dt:.29,gt:.12,db:.29,gb:.13,seed:83,ballT:0,ballB:2,lvl:7},
 hat:{n:4,obj:'hat',bt:['#3b2466','#120a24'],bb:['#14555a','#05191b'],ct:'#2a2a36',cb:'#8c2333',dt:.3,gt:.13,db:.3,gb:.14,seed:97,ballT:1,ballB:2,lvl:8},
 partyhat:{n:4,obj:'partyhat',bt:['#5a1f7a','#1c0a28'],bb:['#0f5a6b','#041d24'],ct:'#e63946',cb:'#3a86ff',dt:.29,gt:.12,db:.28,gb:.13,seed:139,ballT:0,ballB:0,lvl:9},
 cloche:{n:4,obj:'cloche',bt:['#2a2f38','#0b0d11'],bb:['#5a2f1f','#1f0e08'],ct:'#c0c8d4',cb:'#d9b25c',dt:.27,gt:.11,db:.27,gb:.12,seed:149,ballT:2,ballB:1,lvl:10},
 igloo:{n:4,obj:'igloo',bt:['#123a6b','#041226'],bb:['#2a5a7a','#0a1d29'],ct:'#e8f1f8',cb:'#cfe3f2',dt:.26,gt:.1,db:.26,gb:.11,seed:163,ballT:3,ballB:2,lvl:11},
 flowerpot:{n:4,obj:'flowerpot',bt:['#2f5a2a','#0d1f0b'],bb:['#6b4a2a','#241808'],ct:'#c8643c',cb:'#d9824f',dt:.25,gt:.1,db:.25,gb:.1,seed:179,ballT:1,ballB:0,lvl:12},
 beehive:{n:4,obj:'beehive',bt:['#6b5a1a','#231c06'],bb:['#2a4f6b','#0a1824'],ct:'#e9b949',cb:'#f2c75c',dt:.24,gt:.09,db:.24,gb:.1,seed:191,ballT:2,ballB:3,lvl:13},
 tent:{n:4,obj:'tent',bt:['#1f4a3a','#071a12'],bb:['#5a3a1a','#1f1206'],ct:'#e76f51',cb:'#3d7ea6',dt:.23,gt:.09,db:.23,gb:.09,seed:211,ballT:2,ballB:0,lvl:14},
 cone:{n:4,obj:'cone',bt:['#1f3a5a','#071322'],bb:['#3a3a3a','#101010'],ct:'#ff7a1a',cb:'#ff9f1c',dt:.22,gt:.09,db:.22,gb:.09,seed:223,ballT:3,ballB:1,lvl:15},
 mushroom:{n:4,obj:'mushroom',bt:['#2a5a2a','#0b1f0b'],bb:['#5a2a4a','#1f0a19'],ct:'#e63946',cb:'#8a4fff',dt:.22,gt:.08,db:.22,gb:.09,seed:239,ballT:1,ballB:2,lvl:16},
 lampshade:{n:5,obj:'lampshade',bt:['#4a2a1a','#180b05'],bb:['#1a2f4a','#060f19'],ct:'#2a9d8f',cb:'#e76f51',dt:.27,gt:.1,db:.27,gb:.11,seed:251,ballT:2,ballB:4,lvl:17},
 crown:{n:4,obj:'crown',bt:['#5a1a2a','#1f070d'],bb:['#1a3a5a','#06121f'],ct:'#ffc93c',cb:'#d9dee5',dt:.21,gt:.08,db:.21,gb:.08,seed:263,ballT:0,ballB:3,lvl:18},
 pyramid:{n:4,obj:'pyramid',bt:['#6b4a1a','#241806'],bb:['#1a4a5a','#06191f'],ct:'#e9c46a',cb:'#d4a373',dt:.21,gt:.08,db:.21,gb:.08,seed:271,ballT:2,ballB:0,lvl:19},
 rocket:{n:5,obj:'rocket',bt:['#14213d','#05080f'],bb:['#3a1a5a','#12061f'],ct:'#e63946',cb:'#4cc9f0',dt:.25,gt:.09,db:.25,gb:.1,seed:283,ballT:4,ballB:1,lvl:20},
 house:{n:4,obj:'house',bt:['#2a5a3a','#0b1f12'],bb:['#5a3a2a','#1f120a'],ct:'#f4a261',cb:'#90be6d',dt:.2,gt:.08,db:.2,gb:.08,seed:293,ballT:1,ballB:3,lvl:21},
 cupcake:{n:3,obj:'cupcake',bt:['#5a1a4a','#1f0619'],bb:['#1a3a5a','#06121f'],ct:'#ff8fab',cb:'#a0e7e5',dt:.17,gt:.07,db:.17,gb:.07,seed:307,ballT:0,ballB:2,lvl:22},
 barrel:{n:4,obj:'barrel',bt:['#3a2a1a','#140d06'],bb:['#1a3a2a','#06140d'],ct:'#a0522d',cb:'#8b5a2b',dt:.2,gt:.08,db:.2,gb:.08,seed:311,ballT:3,ballB:2,lvl:23},
 lantern:{n:5,obj:'lantern',bt:['#1a1a3a','#06060f'],bb:['#3a1a1a','#140606'],ct:'#ffb703',cb:'#e63946',dt:.24,gt:.09,db:.24,gb:.09,seed:331,ballT:1,ballB:3,lvl:24},
 heart:{n:4,obj:'heart',bt:['#5a1a2a','#1f060d'],bb:['#3a1a4a','#12061a'],ct:'#e63946',cb:'#ff8fab',dt:.2,gt:.07,db:.2,gb:.08,seed:347,ballT:0,ballB:1,lvl:25},
 ufo:{n:4,obj:'ufo',bt:['#0b132b','#02040a'],bb:['#1c2541','#070b16'],ct:'#90e0ef',cb:'#b5e48c',dt:.19,gt:.07,db:.19,gb:.07,seed:359,ballT:2,ballB:3,lvl:26},
 drum:{n:4,obj:'drum',bt:['#1a3a5a','#06121f'],bb:['#5a1a1a','#1f0606'],ct:'#e63946',cb:'#2a9d8f',dt:.19,gt:.07,db:.19,gb:.07,seed:367,ballT:1,ballB:0,lvl:27},
 ghost:{n:4,obj:'ghost',bt:['#2b1a4a','#0d0619'],bb:['#1a2b2b','#060d0d'],ct:'#f1f1f1',cb:'#d9f0ff',dt:.19,gt:.07,db:.18,gb:.07,seed:373,ballT:3,ballB:0,lvl:28},
 shell:{n:5,obj:'shell',bt:['#0f4c5c','#03161b'],bb:['#5c3d0f','#1b1103'],ct:'#ffafcc',cb:'#ffd6a5',dt:.23,gt:.08,db:.23,gb:.09,seed:379,ballT:0,ballB:4,lvl:29},
 tower:{n:4,obj:'tower',bt:['#3a3a5a','#11111f'],bb:['#2a4a2a','#0b190b'],ct:'#adb5bd',cb:'#c9a227',dt:.18,gt:.07,db:.18,gb:.07,seed:383,ballT:2,ballB:1,lvl:30},
 beanie:{n:4,obj:'beanie',bt:['#1a4a5a','#06191f'],bb:['#4a1a3a','#190612'],ct:'#e63946',cb:'#ffb703',dt:.18,gt:.07,db:.18,gb:.07,seed:389,ballT:0,ballB:2,lvl:31},
 bag:{n:4,obj:'bag',bt:['#3a2a1a','#140d06'],bb:['#1a3a3a','#061414'],ct:'#c8a27a',cb:'#d9b991',dt:.18,gt:.06,db:.18,gb:.07,seed:397,ballT:3,ballB:1,lvl:32},
 volcano:{n:5,obj:'volcano',bt:['#3a1a0a','#140603'],bb:['#1a1a2a','#06060d'],ct:'#6b4a3a',cb:'#5a5a6b',dt:.22,gt:.08,db:.22,gb:.08,seed:401,ballT:2,ballB:0,lvl:33},
 robot:{n:4,obj:'robot',bt:['#0f3a4a','#031419'],bb:['#2a2a3a','#0b0b14'],ct:'#adb5bd',cb:'#90e0ef',dt:.17,gt:.06,db:.17,gb:.07,seed:409,ballT:1,ballB:3,lvl:34},
 penguin:{n:4,obj:'penguin',bt:['#3a8fb7','#0f3a5a'],bb:['#5a7fb5','#1a2a4a'],ct:'#1d2540',cb:'#2b2f4a',dt:.17,gt:.06,db:.17,gb:.06,seed:419,ballT:3,ballB:2,lvl:35},
 cactus:{n:4,obj:'cactus',bt:['#5a3a1a','#1f1206'],bb:['#1a4a2a','#06190d'],ct:'#2a9d8f',cb:'#52b788',dt:.17,gt:.06,db:.17,gb:.06,seed:421,ballT:0,ballB:1,lvl:36},
 jar:{n:5,obj:'jar',bt:['#3a1a2a','#14060d'],bb:['#1a3a2a','#06140d'],ct:'#e63946',cb:'#f4a261',dt:.21,gt:.07,db:.21,gb:.08,seed:431,ballT:4,ballB:2,lvl:37},
 safe:{n:4,obj:'safe',bt:['#2a2a2a','#0d0d0d'],bb:['#1a2a3a','#060b14'],ct:'#6c757d',cb:'#495057',dt:.16,gt:.06,db:.16,gb:.06,seed:433,ballT:2,ballB:3,lvl:38},
 bucket:{n:4,obj:'bucket',bt:['#3a3f6b','#111329'],bb:['#6b4a1f','#231806'],ct:'#9aa7b8',cb:'#c0c8d4',dt:.38,gt:.17,db:.37,gb:.2,seed:51,ballT:3,ballB:0,lvl:5},
};
const cl=(x:number)=>Math.max(0,Math.min(1,x));
const eio=(x:number)=>{x=cl(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
const back=(x:number)=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
type Wd={w:string;s:number;e:number};
const sentsW=(Wj:any)=>{const S:Wd[][]=[];let cur:Wd[]=[];for(const x of Wj.words){cur.push(x);if(/[.?!:]$/.test(x.w)){S.push(cur);cur=[];}}return S;};
const rng=(seed:number)=>{let s=seed;return ()=>{s=(s*16807)%2147483647;return s/2147483647;}};
// Tauschliste: Länge aus fester Lücke (10,5 s in allen Sprachen) -> gleiche Lösung in allen Sprachen
export const swaps=(n:number,seed:number,cnt:number)=>{const r=rng(seed);const L:[number,number][]=[];let prev='';while(L.length<cnt){const i=Math.floor(r()*n);let j=Math.floor(r()*n);if(i===j)continue;const a=Math.min(i,j),b=Math.max(i,j);if(`${a}${b}`===prev)continue;prev=`${a}${b}`;L.push([a,b]);}return L;};
export const plan=(v:V)=>{const avail=10.5-.25-.45;const ct=Math.floor(avail/(v.dt+v.gt)),cb=Math.floor((avail-.35)/(v.db+v.gb));
 const LT=swaps(v.n,v.seed,ct),LB=swaps(v.n,v.seed+101,cb);
 const fin=(L:[number,number][],ball:number)=>{let slot=[...Array(v.n).keys()];for(const [i,j] of L){const x=slot[i];slot[i]=slot[j];slot[j]=x;}return slot.indexOf(ball);};
 return {LT,LB,ft:fin(LT,v.ballT),fb:fin(LB,v.ballB)};};
const rowState=(n:number,XS:number[],t:number,t0:number,dur:number,gap:number,list:[number,number][])=>{
 let slot=[...Array(n).keys()];const pos=[...XS];const dy=Array(n).fill(0);
 for(let k=0;k<list.length;k++){const a=t0+k*(dur+gap);const [i,j]=list[k];const hi=slot[i],hj=slot[j];
  if(t>=a+dur){slot=[...slot];slot[i]=hj;slot[j]=hi;continue;}
  if(t>=a){const u=eio((t-a)/dur);pos[hi]=XS[i]+(XS[j]-XS[i])*u;pos[hj]=XS[j]+(XS[i]-XS[j])*u;const amp=Math.min(110,40+Math.abs(j-i)*45);dy[hi]=-Math.sin(u*Math.PI)*amp;dy[hj]=Math.sin(u*Math.PI)*amp;
   slot.forEach((h,s)=>{if(h!==hi&&h!==hj)pos[h]=XS[s]});return {pos,dy,slot};}
  break;}
 slot.forEach((h,s)=>{pos[h]=XS[s]});return {pos,dy,slot};};
const shadow=(lift:number,rx:number)=><ellipse cx={0} cy={lift+12} rx={rx*(1-cl(lift/400)*.3)} ry={18} fill="#000" opacity={.35}/>;
const OBJ:Record<string,(col:string)=>JSX.Element>={
 santa:(c)=><g><path d="M-105 -20 Q-60 -150 10 -235 Q60 -270 95 -215 Q60 -200 45 -150 Q80 -80 105 -20Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-30 -200 Q10 -150 0 -60" stroke="#000" strokeOpacity={.15} strokeWidth={20} fill="none"/><rect x={-118} y={-38} width={236} height={46} rx={23} fill="#fdfdfd" stroke={W} strokeWidth={4}/><circle cx={100} cy={-212} r={28} fill="#fdfdfd" stroke={W} strokeWidth={4}/></g>,
 bell:(c)=><g><path d="M-110 0 Q-100 -40 -78 -60 Q-75 -190 0 -215 Q75 -190 78 -60 Q100 -40 110 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><rect x={-118} y={-10} width={236} height={22} rx={11} fill={c} stroke={W} strokeWidth={4}/><path d="M-40 -170 Q-60 -110 -55 -60" stroke="#fff" strokeOpacity={.5} strokeWidth={14} fill="none" strokeLinecap="round"/><circle cx={0} cy={-228} r={18} fill="none" stroke={W} strokeWidth={8}/><path d="M-60 -40 Q0 -30 60 -40" stroke="#000" strokeOpacity={.2} strokeWidth={6} fill="none"/></g>,
 cup:(c)=><g><path d="M-95 0 L-70 -230 L70 -230 L95 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-98 -6 L98 -6 L96 6 L-96 6Z" fill="#fff" opacity={.9}/><path d="M-80 -150 L80 -150 M-86 -90 L86 -90" stroke="#00000033" strokeWidth={8}/><ellipse cx={0} cy={-230} rx={70} ry={14} fill="#fff" opacity={.85}/><path d="M-60 -200 Q-56 -110 -70 -30" stroke={W} strokeWidth={9} opacity={.25} fill="none" strokeLinecap="round"/></g>,
 chest:(c)=><g><rect x={-100} y={-150} width={200} height={150} rx={10} fill={c} stroke={W} strokeWidth={5}/><path d="M-100 -150 Q0 -240 100 -150Z" fill="#a0693d" stroke={W} strokeWidth={5}/><rect x={-100} y={-160} width={200} height={20} fill="#ffc93c" stroke={N} strokeWidth={3}/><rect x={-70} y={-150} width={16} height={150} fill="#ffc93c" opacity={.85}/><rect x={54} y={-150} width={16} height={150} fill="#ffc93c" opacity={.85}/><rect x={-18} y={-120} width={36} height={44} rx={6} fill="#ffc93c" stroke={N} strokeWidth={4}/><circle cx={0} cy={-102} r={6} fill={N}/></g>,
 gift:(c)=><g><rect x={-100} y={-190} width={200} height={190} rx={8} fill={c} stroke={W} strokeWidth={5}/><rect x={-112} y={-220} width={224} height={44} rx={8} fill={c} stroke={W} strokeWidth={5}/><rect x={-14} y={-220} width={28} height={220} fill="#ffc93c"/><rect x={-100} y={-112} width={200} height={26} fill="#ffc93c"/><path d="M0 -222 Q-60 -290 -70 -240 Q-66 -214 0 -222Z M0 -222 Q60 -290 70 -240 Q66 -214 0 -222Z" fill="#ffc93c" stroke={N} strokeWidth={4}/></g>,
 hat:(c)=><g><ellipse cx={0} cy={-6} rx={118} ry={22} fill={c} stroke={W} strokeWidth={5}/><path d="M-78 -12 L-70 -230 Q0 -246 70 -230 L78 -12Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-76 -62 L76 -62 L77 -26 L-77 -26Z" fill="#ffc93c" stroke={W} strokeWidth={3}/><ellipse cx={0} cy={-230} rx={70} ry={12} fill="#ffffff22" stroke={W} strokeWidth={3}/><path d="M-46 -205 Q-50 -140 -58 -80" stroke={W} strokeWidth={9} opacity={.25} fill="none" strokeLinecap="round"/></g>,
 partyhat:(c)=><g><path d="M-100 0 L0 -250 L100 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-70 -75 L-38 -150 M-20 -10 L35 -140 M40 -8 L70 -75" stroke="#ffc93c" strokeWidth={14} strokeLinecap="round"/><circle cx={-45} cy={-40} r={9} fill="#fff"/><circle cx={25} cy={-95} r={8} fill="#fff"/><circle cx={0} cy={-262} r={24} fill="#ffc93c" stroke={W} strokeWidth={4}/><ellipse cx={0} cy={0} rx={104} ry={12} fill="#fff" opacity={.85}/></g>,
 cloche:(c)=><g><path d="M-112 0 Q-112 -190 0 -190 Q112 -190 112 0Z" fill={c} stroke={W} strokeWidth={5}/><path d="M-70 -120 Q-40 -165 10 -170" stroke="#fff" strokeOpacity={.55} strokeWidth={14} fill="none" strokeLinecap="round"/><circle cx={0} cy={-205} r={20} fill={c} stroke={W} strokeWidth={5}/><rect x={-125} y={-8} width={250} height={18} rx={9} fill="#d9dee5" stroke={W} strokeWidth={4}/></g>,
 igloo:(c)=><g><path d="M-115 0 Q-115 -200 0 -200 Q115 -200 115 0Z" fill={c} stroke={W} strokeWidth={5}/><path d="M-108 -60 L108 -60 M-92 -120 L92 -120 M-55 -170 L55 -170 M-60 -60 L-60 -120 M20 -60 L20 -120 M-20 -120 L-20 -170 M60 -120 L60 -170 M-30 0 L-30 -60 M60 0 L60 -60" stroke="#9fb6cc" strokeWidth={5}/><path d="M-38 0 Q-38 -58 0 -58 Q38 -58 38 0Z" fill="#2b3a55" stroke={W} strokeWidth={4}/></g>,
 flowerpot:(c)=><g><path d="M-70 -200 L70 -200 L100 -20 L-100 -20Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><rect x={-112} y={-28} width={224} height={30} rx={8} fill={c} stroke={W} strokeWidth={5}/><path d="M-60 -150 L60 -150" stroke="#00000030" strokeWidth={8}/><circle cx={0} cy={-205} r={10} fill="#3a2414"/></g>,
 beehive:(c)=><g><path d="M-105 0 Q-110 -150 0 -225 Q110 -150 105 0Z" fill={c} stroke={W} strokeWidth={5}/><path d="M-104 -45 Q0 -60 104 -45 M-100 -95 Q0 -112 100 -95 M-82 -145 Q0 -160 82 -145 M-50 -190 Q0 -200 50 -190" stroke="#8a5a1a" strokeWidth={6} fill="none"/><path d="M-26 0 Q-26 -40 0 -40 Q26 -40 26 0Z" fill="#3a2414"/></g>,
 tent:(c)=><g><path d="M-115 0 L0 -215 L115 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M0 -215 L-40 0 M0 -215 L40 0" stroke="#00000035" strokeWidth={6}/><path d="M-34 0 L0 -120 L34 0Z" fill="#1d2540" stroke={W} strokeWidth={4} strokeLinejoin="round"/><path d="M0 -215 L0 -250" stroke={W} strokeWidth={6}/><path d="M0 -250 L34 -238 L0 -226Z" fill="#ffc93c" stroke={W} strokeWidth={3}/></g>,
 cone:(c)=><g><rect x={-110} y={-22} width={220} height={24} rx={6} fill={c} stroke={W} strokeWidth={5}/><path d="M-75 -20 L-18 -235 L18 -235 L75 -20Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-58 -85 L58 -85 L47 -125 L-47 -125Z M-38 -160 L38 -160 L30 -190 L-30 -190Z" fill="#fff"/></g>,
 mushroom:(c)=><g><path d="M-55 0 Q-62 -60 -48 -110 L48 -110 Q62 -60 55 0Z" fill="#f3ead8" stroke={W} strokeWidth={5}/><path d="M-125 -95 Q-120 -235 0 -240 Q120 -235 125 -95 Q0 -120 -125 -95Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><circle cx={-60} cy={-165} r={20} fill="#fff"/><circle cx={15} cy={-205} r={16} fill="#fff"/><circle cx={70} cy={-150} r={22} fill="#fff"/><circle cx={-10} cy={-140} r={12} fill="#fff"/></g>,
 lampshade:(c)=><g><path d="M-110 0 L-65 -190 L65 -190 L110 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-108 -4 L108 -4" stroke="#ffc93c" strokeWidth={14}/><path d="M-64 -190 L64 -190" stroke="#ffc93c" strokeWidth={10}/><path d="M0 -192 L0 -232" stroke={W} strokeWidth={8}/><circle cx={0} cy={-240} r={14} fill="#ffc93c" stroke={W} strokeWidth={4}/><path d="M-42 -150 L-64 -40" stroke="#fff" strokeOpacity={.4} strokeWidth={14} strokeLinecap="round"/></g>,
 crown:(c)=><g><path d="M-100 0 L-110 -170 L-55 -100 L0 -200 L55 -100 L110 -170 L100 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><rect x={-104} y={-38} width={208} height={36} rx={6} fill="#00000025"/><circle cx={-55} cy={-20} r={11} fill="#e63946"/><circle cx={0} cy={-20} r={11} fill="#3a86ff"/><circle cx={55} cy={-20} r={11} fill="#2a9d8f"/><circle cx={-110} cy={-180} r={13} fill={c} stroke={W} strokeWidth={4}/><circle cx={0} cy={-212} r={13} fill={c} stroke={W} strokeWidth={4}/><circle cx={110} cy={-180} r={13} fill={c} stroke={W} strokeWidth={4}/></g>,
 pyramid:(c)=><g><path d="M-115 0 L0 -220 L115 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M0 -220 L35 0Z" fill="#00000030"/><path d="M0 -220 L35 0 L115 0Z" fill="#00000022"/><path d="M-80 -60 L80 -60 M-52 -115 L52 -115 M-26 -165 L26 -165" stroke="#00000035" strokeWidth={5}/></g>,
 rocket:(c)=><g><path d="M-60 -10 L-60 -150 Q-60 -230 0 -265 Q60 -230 60 -150 L60 -10Z" fill="#eef2f6" stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-60 -170 Q-60 -230 0 -265 Q60 -230 60 -170Z" fill={c}/><circle cx={0} cy={-125} r={26} fill="#4cc9f0" stroke={c} strokeWidth={8}/><path d="M-60 -70 L-105 -10 L-105 5 L-60 -10Z M60 -70 L105 -10 L105 5 L60 -10Z" fill={c} stroke={W} strokeWidth={4} strokeLinejoin="round"/><rect x={-62} y={-14} width={124} height={16} rx={6} fill={c}/></g>,
 house:(c)=><g><rect x={-90} y={-140} width={180} height={140} fill={c} stroke={W} strokeWidth={5}/><path d="M-115 -130 L0 -235 L115 -130Z" fill="#b5523b" stroke={W} strokeWidth={5} strokeLinejoin="round"/><circle cx={0} cy={-85} r={26} fill="#2b2118" stroke={W} strokeWidth={4}/><rect x={-6} y={-48} width={12} height={30} fill="#7a5230"/><path d="M-90 -100 L90 -100" stroke="#00000020" strokeWidth={6}/></g>,
 cupcake:(c)=><g><path d="M-80 -95 L-62 0 L62 0 L80 -95Z" fill="#d9a066" stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-50 -95 L-40 0 M-15 -95 L-12 0 M15 -95 L12 0 M50 -95 L40 0" stroke="#b07a40" strokeWidth={6}/><path d="M-100 -90 Q-110 -150 -55 -160 Q-50 -215 0 -215 Q50 -215 55 -160 Q110 -150 100 -90Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><circle cx={0} cy={-232} r={20} fill="#e63946" stroke={W} strokeWidth={4}/><path d="M-50 -130 l10 -6 M20 -170 l8 8 M40 -120 l-8 8 M-20 -185 l10 4" stroke="#fff" strokeWidth={7} strokeLinecap="round"/></g>,
 barrel:(c)=><g><path d="M-85 0 Q-110 -110 -85 -220 L85 -220 Q110 -110 85 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-97 -40 Q0 -30 97 -40 M-97 -180 Q0 -190 97 -180" stroke="#2b2b2b" strokeWidth={12} fill="none"/><path d="M-40 -215 Q-52 -110 -40 -5 M40 -215 Q52 -110 40 -5" stroke="#00000030" strokeWidth={6} fill="none"/><ellipse cx={0} cy={-220} rx={85} ry={12} fill="#7a3d1f" stroke={W} strokeWidth={4}/></g>,
 lantern:(c)=><g><rect x={-70} y={-30} width={140} height={30} rx={6} fill="#2b2b2b" stroke={W} strokeWidth={4}/><rect x={-58} y={-170} width={116} height={140} rx={10} fill={c} stroke={W} strokeWidth={5}/><path d="M-58 -120 L58 -120 M-58 -75 L58 -75 M-20 -170 L-20 -30 M20 -170 L20 -30" stroke="#2b2b2b" strokeWidth={6}/><path d="M-75 -170 L0 -225 L75 -170Z" fill="#2b2b2b" stroke={W} strokeWidth={4} strokeLinejoin="round"/><circle cx={0} cy={-240} r={14} fill="none" stroke={W} strokeWidth={6}/></g>,
 heart:(c)=><g><path d="M0 0 C-40 -30 -120 -80 -115 -150 C-110 -215 -30 -225 0 -170 C30 -225 110 -215 115 -150 C120 -80 40 -30 0 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-70 -175 Q-90 -150 -80 -120" stroke="#fff" strokeOpacity={.5} strokeWidth={12} fill="none" strokeLinecap="round"/><path d="M-110 -110 Q0 -90 110 -110" stroke="#ffc93c" strokeWidth={8} fill="none"/></g>,
 ufo:(c)=><g><ellipse cx={0} cy={-150} rx={60} ry={70} fill="#cfefff" fillOpacity={.85} stroke={W} strokeWidth={5}/><ellipse cx={0} cy={-90} rx={125} ry={42} fill={c} stroke={W} strokeWidth={5}/><circle cx={-70} cy={-88} r={10} fill="#ffc93c"/><circle cx={0} cy={-80} r={10} fill="#ffc93c"/><circle cx={70} cy={-88} r={10} fill="#ffc93c"/><path d="M-60 -60 L-90 0 M60 -60 L90 0" stroke={W} strokeWidth={8} strokeLinecap="round"/><path d="M-40 -60 L40 -60 L60 0 L-60 0Z" fill="#fff59d" opacity={.35}/></g>,
 drum:(c)=><g><rect x={-95} y={-170} width={190} height={170} rx={8} fill={c} stroke={W} strokeWidth={5}/><path d="M-95 -160 L-30 -10 L30 -160 L95 -10" stroke="#ffc93c" strokeWidth={6} fill="none"/><ellipse cx={0} cy={-170} rx={95} ry={20} fill="#f3ead8" stroke={W} strokeWidth={5}/><rect x={-100} y={-24} width={200} height={20} rx={6} fill="#ffc93c" stroke={W} strokeWidth={3}/><path d="M-40 -200 L30 -250 M40 -200 L-30 -250" stroke="#8a5a36" strokeWidth={10} strokeLinecap="round"/></g>,
 ghost:(c)=><g><path d="M-95 0 L-95 -130 Q-95 -235 0 -235 Q95 -235 95 -130 L95 0 L63 -25 L32 0 L0 -25 L-32 0 L-63 -25Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><ellipse cx={-32} cy={-140} rx={14} ry={20} fill="#1d2540"/><ellipse cx={32} cy={-140} rx={14} ry={20} fill="#1d2540"/><ellipse cx={0} cy={-90} rx={18} ry={14} fill="#1d2540"/></g>,
 shell:(c)=><g><path d="M-110 0 Q-120 -150 0 -200 Q120 -150 110 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M0 -195 L0 0 M0 -195 L-55 -5 M0 -195 L55 -5 M0 -195 L-95 -20 M0 -195 L95 -20" stroke="#00000030" strokeWidth={6}/><rect x={-30} y={-14} width={60} height={16} rx={6} fill={c} stroke={W} strokeWidth={3}/></g>,
 tower:(c)=><g><rect x={-75} y={-190} width={150} height={190} fill={c} stroke={W} strokeWidth={5}/><path d="M-90 -190 L-90 -240 L-60 -240 L-60 -215 L-30 -215 L-30 -240 L0 -240 L0 -215 L30 -215 L30 -240 L60 -240 L60 -215 L90 -215 L90 -240 L90 -190Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-25 0 L-25 -60 Q0 -90 25 -60 L25 0Z" fill="#3a2414" stroke={W} strokeWidth={4}/><rect x={-12} y={-150} width={24} height={40} rx={10} fill="#1d2540"/><path d="M-75 -100 L75 -100 M-75 -140 L75 -140" stroke="#00000022" strokeWidth={5}/></g>,
 beanie:(c)=><g><path d="M-100 -30 Q-105 -190 0 -200 Q105 -190 100 -30Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><rect x={-108} y={-50} width={216} height={50} rx={14} fill="#f3ead8" stroke={W} strokeWidth={5}/><path d="M-70 -50 L-70 0 M-35 -50 L-35 0 M0 -50 L0 0 M35 -50 L35 0 M70 -50 L70 0" stroke="#00000022" strokeWidth={6}/><circle cx={0} cy={-212} r={30} fill="#f3ead8" stroke={W} strokeWidth={5}/></g>,
 bag:(c)=><g><path d="M-85 0 L-95 -210 L95 -210 L85 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-95 -210 L-80 -230 L-60 -208 L-40 -230 L-20 -208 L0 -230 L20 -208 L40 -230 L60 -208 L80 -230 L95 -210" fill={c} stroke={W} strokeWidth={4} strokeLinejoin="round"/><path d="M-60 -200 L-55 -10 M60 -200 L55 -10" stroke="#00000020" strokeWidth={6}/></g>,
 volcano:(c)=><g><path d="M-120 0 L-40 -190 L40 -190 L120 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><path d="M-40 -190 Q-30 -150 -15 -170 Q0 -130 15 -170 Q30 -150 40 -190Z" fill="#ff7a1a" stroke={W} strokeWidth={4} strokeLinejoin="round"/><path d="M-12 -200 Q0 -240 12 -200" stroke="#ffb703" strokeWidth={8} fill="none" strokeLinecap="round"/></g>,
 robot:(c)=><g><rect x={-85} y={-180} width={170} height={180} rx={22} fill={c} stroke={W} strokeWidth={5}/><rect x={-60} y={-145} width={120} height={60} rx={14} fill="#1d2540"/><circle cx={-30} cy={-115} r={14} fill="#4cc9f0"/><circle cx={30} cy={-115} r={14} fill="#4cc9f0"/><rect x={-40} y={-60} width={80} height={14} rx={6} fill="#1d2540"/><path d="M0 -180 L0 -220" stroke={W} strokeWidth={8}/><circle cx={0} cy={-228} r={14} fill="#e63946" stroke={W} strokeWidth={4}/><rect x={-105} y={-120} width={20} height={50} rx={6} fill={c} stroke={W} strokeWidth={4}/><rect x={85} y={-120} width={20} height={50} rx={6} fill={c} stroke={W} strokeWidth={4}/></g>,
 penguin:(c)=><g><ellipse cx={0} cy={-105} rx={90} ry={110} fill={c} stroke={W} strokeWidth={5}/><ellipse cx={0} cy={-90} rx={58} ry={85} fill="#f3ead8"/><circle cx={-22} cy={-160} r={10} fill="#1d2540"/><circle cx={22} cy={-160} r={10} fill="#1d2540"/><path d="M-14 -138 L14 -138 L0 -118Z" fill="#ffb703"/><path d="M-50 0 L-20 0 L-35 -14Z M20 0 L50 0 L35 -14Z" fill="#ffb703"/></g>,
 cactus:(c)=><g><path d="M-70 0 L-80 -70 L80 -70 L70 0Z" fill="#c8643c" stroke={W} strokeWidth={5} strokeLinejoin="round"/><rect x={-88} y={-86} width={176} height={22} rx={6} fill="#c8643c" stroke={W} strokeWidth={4}/><rect x={-28} y={-230} width={56} height={150} rx={28} fill={c} stroke={W} strokeWidth={5}/><path d="M-28 -150 L-60 -150 Q-72 -150 -72 -165 L-72 -195" stroke={c} strokeWidth={26} fill="none" strokeLinecap="round"/><path d="M28 -130 L62 -130 Q72 -130 72 -145 L72 -170" stroke={c} strokeWidth={26} fill="none" strokeLinecap="round"/></g>,
 jar:(c)=><g><rect x={-80} y={-170} width={160} height={170} rx={30} fill="#cfefff" fillOpacity={.85} stroke={W} strokeWidth={5}/><rect x={-70} y={-205} width={140} height={40} rx={10} fill={c} stroke={W} strokeWidth={5}/><path d="M-70 -195 L70 -195 M-70 -180 L70 -180" stroke="#00000030" strokeWidth={4}/><rect x={-55} y={-120} width={110} height={60} rx={8} fill="#f3ead8" stroke={W} strokeWidth={3}/></g>,
 safe:(c)=><g><rect x={-95} y={-200} width={190} height={200} rx={14} fill={c} stroke={W} strokeWidth={5}/><rect x={-75} y={-180} width={150} height={160} rx={8} fill="#00000025" stroke={W} strokeWidth={3}/><circle cx={0} cy={-100} r={38} fill="#adb5bd" stroke={W} strokeWidth={5}/><path d="M0 -138 L0 -122 M0 -78 L0 -62 M-38 -100 L-22 -100 M22 -100 L38 -100" stroke="#1d2540" strokeWidth={6}/><rect x={-95} y={-6} width={36} height={12} rx={4} fill="#1d2540"/><rect x={59} y={-6} width={36} height={12} rx={4} fill="#1d2540"/></g>,
 bucket:(c)=><g><path d="M-100 0 L-78 -200 L78 -200 L100 0Z" fill={c} stroke={W} strokeWidth={5} strokeLinejoin="round"/><ellipse cx={0} cy={-200} rx={78} ry={14} fill="#7d8796" stroke={W} strokeWidth={4}/><path d="M-90 -60 L90 -60 M-84 -130 L84 -130" stroke="#5c6675" strokeWidth={8}/><path d="M-96 -20 Q0 90 96 -20" stroke="#5c6675" strokeWidth={8} fill="none"/><path d="M-58 -180 Q-60 -100 -76 -30" stroke={W} strokeWidth={10} opacity={.3} fill="none" strokeLinecap="round"/></g>,
};
const ball=(x:number,y:number,hl=false)=> <g transform={`translate(${x} ${y})`}><circle r={hl?42:36} fill={GOLD} stroke={N} strokeWidth={6}/><circle cx={-11} cy={-12} r={10} fill="#fff" opacity={.6}/></g>;
const txt=(s:string,x:number,y:number,size:number,fill=W,stroke=N,sw=14)=><text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} stroke={stroke} strokeWidth={sw} paintOrder="stroke" strokeLinejoin="round">{s}</text>;
const SplitBrain2:React.FC<{lang:string,v:string}>=({lang,v})=>{
 const f=useCurrentFrame(),t=f/30,c=T[lang],V=VARS[v];const SW=sentsW(c.W);const s=(k:number)=>SW[k][0].s,e=(k:number)=>SW[k][SW[k].length-1].e;
 const g0=(c.W as any).gap[0];
 const n=V.n,XS=n===3?[230,540,850]:n===5?[130,335,540,745,950]:[165,395,625,855],sc=n===3?1:n===5?.66:.78;
 const P=plan(V);
 const top=rowState(n,XS,t,g0+.25,V.dt,V.gt,P.LT),bot=rowState(n,XS,t,g0+.6,V.db,V.gb,P.LB);
 const yT=760,yB=1520;
 const introLift=t<g0?Math.min(cl((t-.2)/.35),1-cl((t-(g0-.7))/.4))*150:0;
 const revLift=t>=s(7)-.05?back((t-s(7)+.05)/.45)*170:0;const lift=Math.max(introLift,revLift);
 const showNums=t>=s(2)-.1;
 const cd=[4,5,6].findIndex((k,i)=>t>=s(k)-.05&&t<(i<2?s([4,5,6][i+1])-.05:e(6)+.5));
 const row=(st:any,y:number,col:string,ballObj:number,fin:number,id:string)=> <g>
   {lift>20&&ball(st.pos[ballObj],y-12,t>=s(7))}
   {[...Array(n).keys()].map(h=><g key={id+h} transform={`translate(${st.pos[h]} ${y+st.dy[h]*.6-lift}) scale(${sc})`}>{shadow(lift/sc,120)}{OBJ[V.obj](col)}</g>)}
   {showNums&&[...Array(n).keys()].map(i=>{const hl=t>=s(7)&&i===fin;return <g key={id+'n'+i} transform={`translate(${XS[i]} ${y+95})`}><circle r={34} fill={hl?'#3fae86':'#ffffff22'} stroke={W} strokeWidth={4}/>{txt(String(i+1),0,16,44,W,'none',0)}</g>})}
 </g>;
 return <AbsoluteFill>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
   <defs><radialGradient id="gt" cx="50%" cy="45%" r="70%"><stop offset="0%" stopColor={V.bt[0]}/><stop offset="100%" stopColor={V.bt[1]}/></radialGradient>
    <radialGradient id="gb" cx="50%" cy="55%" r="70%"><stop offset="0%" stopColor={V.bb[0]}/><stop offset="100%" stopColor={V.bb[1]}/></radialGradient></defs>
   <rect width={1080} height={960} fill="url(#gt)"/><rect y={960} width={1080} height={960} fill="url(#gb)"/>
   <rect y={952} width={1080} height={16} fill={W} opacity={.85}/>
   {txt('SPLIT BRAIN',540,200,112,W,N,18)}
   <g transform="translate(890 960)"><rect x={-95} y={-30} width={190} height={60} rx={30} fill={O} stroke={W} strokeWidth={5}/>{txt(`${c.lvl} ${V.lvl}`,0,16,40,W,'none',0)}</g>
   {t<s(2)-.1&&txt(c.sub,540,290,c.sub.length>28?40:50,GOLD,N,10)}
   {row(top,yT,V.ct,V.ballT,P.ft,'t')}
   {row(bot,yB,V.cb,V.ballB,P.fb,'b')}
   {t>=g0-.2&&t<g0+1&&<g transform={`translate(540 960) scale(${back((t-g0+.2)/.3)})`} opacity={1-cl((t-g0-.7)/.3)}><rect x={-150} y={-60} width={300} height={120} rx={60} fill={O} stroke={W} strokeWidth={7}/>{txt(c.go,0,26,72,W,'none',0)}</g>}
   {t>=s(2)-.1&&t<s(7)-.1&&<g>
     <g transform="translate(540 290)">{txt(c.q,0,0,c.q.length>20?58:68,W,N,14)}{txt(c.qs,0,70,46,GOLD,N,10)}</g>
     {cd>=0&&<g transform={`translate(540 960) scale(${back((t-s([4,5,6][cd]))/.25)})`}><circle r={86} fill={O} stroke={W} strokeWidth={8}/>{txt(String(3-cd),0,40,118,W,'none',0)}</g>}
   </g>}
   {t>=s(8)-.1&&<g transform={`translate(540 290) scale(${back((t-s(8))/.3)})`}>{txt(c.got,0,0,c.got.length>18?58:66,W,N,14)}</g>}
   {t>=s(9)-.1&&<g transform={`translate(540 960) scale(${back((t-s(9))/.3)})`}><rect x={-300} y={-62} width={600} height={124} rx={62} fill="#e63946" stroke={W} strokeWidth={7}/>{txt('❤ '+c.tap,0,24,56,W,'none',0)}</g>}
  </svg>
 </AbsoluteFill>;
};
export const SB2:React.FC<{lang:string,v:string}>=(p)=><SplitBrain2 {...p}/>;
