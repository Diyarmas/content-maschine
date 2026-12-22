import React from 'react';
// Neue Optik (22.12.): Aquarium frontal, weiche Verläufe, Lichtstrahlen, KEINE dicken Navy-Konturen.
// Ziel: kleiner Seestern auf dem Sand (rechts vom Anker), pink -> lachs/orange, sehr langsam.
const R=(seed:number)=>{const x=Math.sin(seed*127.1)*43758.5453;return x-Math.floor(x);};
const star5=(r:number,ri:number)=>[...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,rr=i%2?ri:r;return `${(Math.cos(a)*rr).toFixed(1)},${(Math.sin(a)*rr).toFixed(1)}`}).join(' ');
export const seastar=(x:number,y:number,col:string,sc=1,rot=-12)=><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}>
 <ellipse cx={3} cy={14} rx={40} ry={9} fill="#000" opacity={.18}/>
 <polygon points={star5(40,17)} fill={col} stroke="rgba(0,0,0,.22)" strokeWidth={3} strokeLinejoin="round"/>
 <polygon points={star5(30,11)} fill="#fff" opacity={.12}/>
 {[...Array(5)].map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return [10,19,28].map(d=><circle key={i+'_'+d} cx={Math.cos(a)*d} cy={Math.sin(a)*d} r={2.4} fill="#fff" opacity={.45}/>)})}
</g>;
export const STAR_POS={x:742,y:1436,r:70};
const fishA=(c1:string,c2:string)=>(sc:number)=><g transform={`scale(${sc})`}><path d="M-60 0 Q-20 -40 40 -10 L70 -32 L64 0 L70 32 L40 10 Q-20 40 -60 0Z" fill={c1}/><path d="M-20 -24 Q-10 0 -20 24" stroke={c2} strokeWidth={10} fill="none" opacity={.9}/><path d="M10 -22 Q18 0 10 22" stroke={c2} strokeWidth={8} fill="none" opacity={.9}/><circle cx={-40} cy={-6} r={6} fill="#fff"/><circle cx={-41} cy={-6} r={3} fill="#111"/></g>;
const clown=(sc:number)=><g transform={`scale(${sc})`}><path d="M-56 0 Q-20 -36 36 -8 L62 -28 L58 0 L62 28 L36 8 Q-20 36 -56 0Z" fill="#ff7b25"/>{[-30,0,24].map((x,i)=><path key={i} d={`M${x} -${24-i*5} Q${x+8} 0 ${x} ${24-i*5}`} stroke="#fff" strokeWidth={11} fill="none"/>)}<circle cx={-40} cy={-6} r={5} fill="#fff"/><circle cx={-41} cy={-6} r={2.6} fill="#111"/></g>;
const tang=(sc:number)=><g transform={`scale(${sc})`}><path d="M-60 0 Q-30 -46 30 -16 L58 -34 L52 0 L58 34 L30 16 Q-30 46 -60 0Z" fill="#2f6fe0"/><path d="M-36 -16 Q0 -30 30 -6 Q0 -4 -10 10 Q-30 4 -36 -16Z" fill="#14245a" opacity={.85}/><path d="M48 -26 L58 -34 L52 0 L58 34 L48 26Z" fill="#ffd21f"/><circle cx={-42} cy={-8} r={5} fill="#fff"/><circle cx={-43} cy={-8} r={2.6} fill="#111"/></g>;
const angel=(sc:number)=><g transform={`scale(${sc})`}><path d="M-46 0 Q-10 -30 30 -6 L20 -70 L46 -4 L60 -16 L56 0 L60 16 L46 4 L20 70 L30 6 Q-10 30 -46 0Z" fill="#f2e6b8"/>{[-20,4,26].map((x,i)=><line key={i} x1={x} y1={-30} x2={x} y2={30} stroke="#2a2a2a" strokeWidth={6} opacity={.75}/>)}<circle cx={-32} cy={-4} r={4} fill="#111"/></g>;
const neon=(sc:number)=><g transform={`scale(${sc})`}><path d="M-22 0 Q-4 -10 16 -3 L26 -10 L24 0 L26 10 L16 3 Q-4 10 -22 0Z" fill="#c8e6ff"/><path d="M-16 -2 L16 -2" stroke="#21e6ff" strokeWidth={4}/><path d="M-6 3 L16 3" stroke="#ff2d55" strokeWidth={4}/></g>;
const kelp=(x:number,y:number,h:number,t:number,c:string,ph:number)=>{const sw=Math.sin(t*1.1+ph)*18;return <path d={`M${x} ${y} C${x-20+sw*.3} ${y-h*.33} ${x+24+sw*.7} ${y-h*.66} ${x+sw} ${y-h}`} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round"/>;};
const coralBranch=(x:number,y:number,c:string,sc=1)=><g transform={`translate(${x} ${y}) scale(${sc})`} stroke={c} strokeLinecap="round" fill="none">
 <path d="M0 0 L0 -70 M0 -40 L-30 -80 M0 -55 L26 -100 M-30 -80 L-40 -110 M-30 -80 L-14 -112 M26 -100 L18 -130 M26 -100 L46 -122 M0 -70 L4 -118" strokeWidth={13}/>
 {[[-40,-110],[-14,-112],[18,-130],[46,-122],[4,-118]].map(([a,b],i)=><circle key={i} cx={a} cy={b} r={8} fill={c} stroke="none"/>)}</g>;
const fan=(x:number,y:number,c:string,sc=1)=><g transform={`translate(${x} ${y}) scale(${sc})`}><path d="M0 0 Q-90 -40 -80 -140 Q0 -190 80 -140 Q90 -40 0 0Z" fill={c} opacity={.9}/>{[...Array(9)].map((_,i)=>{const a=-Math.PI+.35+i*(Math.PI-.7)/8;return <line key={i} x1={0} y1={0} x2={Math.cos(a)*150} y2={Math.sin(a)*150*.95} stroke="#000" strokeWidth={3} opacity={.15}/>})}<rect x={-6} y={-6} width={12} height={20} fill="#6d4c41"/></g>;
const brain=(x:number,y:number,c:string,sc=1)=><g transform={`translate(${x} ${y}) scale(${sc})`}><path d="M-70 0 Q-74 -64 0 -70 Q74 -64 70 0Z" fill={c}/>{[-48,-24,0,24,48].map((dx,i)=><path key={i} d={`M${dx} -4 q-10 -14 0 -26 q10 -14 0 -28`} stroke="#000" opacity={.18} strokeWidth={5} fill="none"/>)}</g>;
const anemone=(x:number,y:number,t:number,c:string,sc=1)=><g transform={`translate(${x} ${y}) scale(${sc})`}>{[...Array(11)].map((_,i)=>{const a=-Math.PI+.25+i*(Math.PI-.5)/10;const sw=Math.sin(t*1.6+i)*8;return <path key={i} d={`M0 0 Q${Math.cos(a)*40+sw} ${Math.sin(a)*40} ${Math.cos(a)*70+sw*1.6} ${Math.sin(a)*70}`} stroke={c} strokeWidth={12} strokeLinecap="round" fill="none"/>})}<ellipse cx={0} cy={4} rx={34} ry={14} fill="#7b2d55"/></g>;
const shell=(x:number,y:number,c:string,sc=1,rot=0)=><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}><path d="M0 10 L-26 -14 Q0 -36 26 -14Z" fill={c}/>{[-16,-8,0,8,16].map((dx,i)=><line key={i} x1={0} y1={8} x2={dx*1.4} y2={-24} stroke="#000" opacity={.15} strokeWidth={2.5}/>)}</g>;
const pebble=(x:number,y:number,rx:number,c:string)=><ellipse cx={x} cy={y} rx={rx} ry={rx*.55} fill={c}/>;

export const aquarium=(t:number,col:string)=>{
 const rays=[0,1,2,3,4].map(i=>{const x=120+i*220+Math.sin(t*.35+i)*40;return <polygon key={'ry'+i} points={`${x-40},400 ${x+40},400 ${x+170},1520 ${x+20},1520`} fill="#bff6ff" opacity={.07+.03*Math.sin(t*.8+i*1.7)}/>});
 const bubbles=[...Array(26)].map((_,i)=>{const sp=40+R(i)*50;const x0=i<12?600+R(i+3)*50:i<20?150+R(i+7)*40:930+R(i+9)*30;const y=1380-((t*sp+R(i+11)*900)%960);const x=x0+Math.sin(t*2+i)*8;return <g key={'b'+i}><circle cx={x} cy={y} r={4+R(i+5)*8} fill="none" stroke="#e8ffff" strokeWidth={2.5} opacity={.7}/><circle cx={x-2} cy={y-2} r={1.6} fill="#fff" opacity={.8}/></g>});
 const lane=(y:number,sp:number,off:number,dir:number,W=1400)=>{const p=((t*sp+off)%W+W)%W;return dir>0?-160+p:1240-p;};
 const fish:[number,number,number,number,(s:number)=>JSX.Element,number][]=[
  [560,52,100,1,clown,1.05],[690,38,700,-1,tang,1.0],[800,30,300,1,fishA('#ffd21f','#f5a300'),.95],[640,24,1100,-1,angel,1.0],[930,44,500,1,fishA('#ff5d8f','#ffd1e0'),.8],
  [1020,34,950,-1,clown,.8],[860,58,200,-1,fishA('#7cf29a','#1f9c5a'),.75],[740,22,1250,1,tang,.75]];
 return <g>
 <defs>
  <linearGradient id="aqW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#25b4c8"/><stop offset=".55" stopColor="#0f6f9a"/><stop offset="1" stopColor="#0a3f66"/></linearGradient>
  <linearGradient id="aqS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3dca6"/><stop offset="1" stopColor="#c99c5e"/></linearGradient>
  <linearGradient id="aqR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7a8aa8"/><stop offset="1" stopColor="#3b4766"/></linearGradient>
  <linearGradient id="aqG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0"/><stop offset=".5" stopColor="#fff" stopOpacity=".16"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
  <radialGradient id="aqChest" cx=".5" cy=".3" r=".7"><stop offset="0" stopColor="#ffe27a"/><stop offset="1" stopColor="#f0a500"/></radialGradient>
 </defs>
 <rect x={0} y={400} width={1080} height={1120} fill="url(#aqW)"/>
 {rays}
 {/* Hintergrund-Silhouetten */}
 <path d="M0 1240 Q120 1120 260 1190 Q360 1080 520 1180 Q700 1060 860 1170 Q980 1100 1080 1160 L1080 1380 L0 1380Z" fill="#0b5574" opacity={.75}/>
 {[80,200,330,880,1000].map((x,i)=><g key={'bk'+i} opacity={.45}>{kelp(x,1330,260+i*30,t*.7,'#0e7a6a',i)}</g>)}
 {/* Sand */}
 <path d="M0 1330 Q270 1290 540 1320 Q810 1350 1080 1300 L1080 1520 L0 1520Z" fill="url(#aqS)"/>
 {[...Array(12)].map((_,i)=><ellipse key={'ca'+i} cx={60+((i*97+t*14)%1000)} cy={1380+((i*53)%110)} rx={40} ry={7} fill="#fff" opacity={.13}/>)}
 {/* Felsbogen links */}
 <path d="M30 1350 Q20 1150 140 1090 Q250 1040 330 1120 Q390 1190 380 1350 L310 1350 Q320 1220 250 1180 Q170 1150 120 1230 Q100 1290 110 1350Z" fill="url(#aqR)"/>
 <path d="M150 1110 Q200 1090 250 1110" stroke="#fff" strokeWidth={6} opacity={.2} fill="none"/>
 {coralBranch(70,1350,'#ff5a5f',1.1)}{fan(250,1090,'#ffb14a',.65)}{brain(200,1360,'#8bd17c',.8)}
 {/* Burg rechts */}
 <g transform="translate(910 1350)"><rect x={-90} y={-220} width={180} height={220} fill="#b9a389"/><rect x={-130} y={-140} width={60} height={140} fill="#a8927a"/><rect x={70} y={-160} width={60} height={160} fill="#a8927a"/>
  {[-90,-54,-18,18,54].map((x,i)=><rect key={i} x={x} y={-244} width={26} height={26} fill="#b9a389"/>)}<path d="M-26 0 L-26 -70 Q0 -100 26 -70 L26 0Z" fill="#3a2b20"/>
  <rect x={-60} y={-180} width={24} height={36} rx={12} fill="#3a2b20"/><rect x={36} y={-180} width={24} height={36} rx={12} fill="#3a2b20"/><path d="M-90 -220 L90 -220" stroke="#fff" opacity={.2} strokeWidth={6}/>
  <line x1={100} y1={-160} x2={100} y2={-230} stroke="#555" strokeWidth={5}/><path d="M100 -230 L140 -218 L100 -206Z" fill="#e63946"/></g>
 {fan(1010,1370,'#c77dff',.6)}{coralBranch(820,1360,'#ff8fab',.8)}
 {/* Schatztruhe Mitte */}
 <g transform="translate(560 1390)"><rect x={-110} y={-80} width={220} height={90} rx={8} fill="#8d5524"/><path d="M-110 -80 Q0 -160 110 -80Z" fill="#a0632e" transform="rotate(-14 -110 -80)"/>
  {[...Array(14)].map((_,i)=><circle key={i} cx={-90+R(i+20)*180} cy={-84-R(i+30)*30} r={13} fill="url(#aqChest)"/>)}
  <rect x={-110} y={-48} width={220} height={12} fill="#e0a526"/><rect x={-14} y={-60} width={28} height={34} rx={4} fill="#e0a526"/>
  {[...Array(3)].map((_,i)=>{const k=(t*1.3+i*.8)%2.4;return <circle key={'gl'+i} cx={-60+i*60} cy={-100} r={k<.6?k*14:0} fill="#fff" opacity={.9}/>})}</g>
 {/* Anker + Taucherhelm */}
 <g transform="translate(400 1420) rotate(-18)"><rect x={-7} y={-130} width={14} height={130} fill="#59626e"/><circle cx={0} cy={-142} r={16} fill="none" stroke="#59626e" strokeWidth={9}/><path d="M-60 -24 Q0 40 60 -24" stroke="#59626e" strokeWidth={14} fill="none" strokeLinecap="round"/><rect x={-36} y={-110} width={72} height={12} rx={6} fill="#59626e"/></g>
 <g transform="translate(330 1440)"><circle r={46} fill="#c8913a"/><circle r={26} fill="#1b4b5c"/><circle r={26} fill="none" stroke="#ffd98a" strokeWidth={6}/><rect x={-52} y={34} width={104} height={20} rx={8} fill="#a8742c"/></g>
 {anemone(470,1460,t,'#ff9ecf',.85)}{anemone(1010,1470,t+1,'#ffd166',.7)}
 {/* Sandobjekte – Seestern-Ablenker in anderen Tönen */}
 {shell(640,1468,'#f7e2c4',.9,10)}{shell(860,1480,'#ffd4b8',.8,-20)}{shell(130,1470,'#e9d5ff',.8,8)}{shell(980,1430,'#fff1d6',.7,25)}
 {seastar(250,1490,'#ffcf3f',.7,20)}{seastar(1050,1500,'#e2564b',.55,-30)}
 {pebble(690,1500,16,'#9aa3ad')}{pebble(720,1505,11,'#7d8691')}{pebble(810,1440,13,'#a9b1ba')}{pebble(160,1430,12,'#8f98a3')}{pebble(520,1500,14,'#b0b8c0')}
 {seastar(STAR_POS.x,STAR_POS.y,col,.75,-12)}
 {/* Pflanzen vorne */}
 {[[30,1520,230,'#2fbf71',0],[60,1520,170,'#1f9c5a',1],[1050,1520,250,'#2fbf71',2],[1020,1520,180,'#1f9c5a',3],[600,1520,120,'#3ad27f',4]].map(([x,y,h,c,ph]:any,i)=><g key={'kp'+i}>{kelp(x,y,h,t,c,ph)}</g>)}
 {/* Fische */}
 {fish.map(([y,sp,off,dir,f,sc],i)=>{const x=lane(y,sp,off,dir);const yy=y+Math.sin(t*1.4+i)*10;return <g key={'f'+i} transform={`translate(${x} ${yy}) scale(${dir>0?-1:1} 1)`}>{f(sc)}</g>})}
 {/* Neonschwarm */}
 {[...Array(9)].map((_,i)=>{const bx=lane(470,46,600,-1);const x=bx+(i%3)*44+Math.sin(t*3+i)*6;const y=450+Math.floor(i/3)*30+(i%3)*8+Math.sin(t*2+i)*5;return <g key={'n'+i} transform={`translate(${x} ${y})`}>{neon(1.1)}</g>})}
 {/* Qualle */}
 {(()=>{const y=520+Math.sin(t*.6)*30,x=900+Math.sin(t*.3)*30,p=1+Math.sin(t*2.4)*.06;return <g transform={`translate(${x} ${y}) scale(${p} ${2-p})`} opacity={.8}><path d="M-44 0 Q-44 -50 0 -50 Q44 -50 44 0 Q22 10 0 0 Q-22 10 -44 0Z" fill="#f5d0ff"/>{[-30,-10,10,30].map((dx,i)=><path key={i} d={`M${dx} 4 q${6+Math.sin(t*3+i)*6} 30 0 60 q-6 30 0 50`} stroke="#f5d0ff" strokeWidth={4} fill="none"/>)}</g>})()}
 {bubbles}
 {/* Glas: Spiegelung + Rahmen */}
 <polygon points="120,400 300,400 60,1520 -120,1520" fill="url(#aqG)"/><polygon points="760,400 820,400 600,1520 540,1520" fill="url(#aqG)" opacity={.6}/>
 <rect x={0} y={388} width={1080} height={26} fill="#1b1f2a"/><rect x={0} y={1508} width={1080} height={30} fill="#1b1f2a"/><rect x={0} y={414} width={1080} height={6} fill="#fff" opacity={.18}/>
</g>;};
