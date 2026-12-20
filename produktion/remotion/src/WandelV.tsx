import React from 'react';
// Veränderungsblindheit – neue Szenen (KW51–KW1). Jede Szene: col(u), room(t,col), zoom(col), tag[vorher,nachher]
const NV='#1d2540';
const hsl=(h0:number,h1:number,s=66,l=55)=>(u:number)=>{u=Math.max(0,Math.min(1,u));return `hsl(${(((h0+(h1-h0)*u)%360)+360)%360},${s}%,${l}%)`;};
const planks=(y0:number,y1:number,c:string,line:string)=><g><rect x={0} y={y0} width={1080} height={y1-y0} fill={c}/>{[...Array(Math.ceil((y1-y0)/50))].map((_,i)=><line key={i} x1={0} y1={y0+30+i*50} x2={1080} y2={y0+30+i*50} stroke={line} strokeWidth={5}/>)}</g>;
// ---------- Schlafzimmer: Lampenschirm rot -> blau ----------
const shade=(x:number,y:number,col:string,sc=1)=><g transform={`translate(${x} ${y}) scale(${sc})`}><rect x={-14} y={0} width={28} height={70} fill="#c9a26b" stroke={NV} strokeWidth={5}/><ellipse cx={0} cy={74} rx={48} ry={12} fill="#c9a26b" stroke={NV} strokeWidth={5}/><path d="M-50 0 L-72 -96 L72 -96 L50 0Z" transform="scale(1 -1) translate(0 0)" fill="none"/><path d="M-72 0 L-46 -100 L46 -100 L72 0Z" fill={col} stroke={NV} strokeWidth={7} strokeLinejoin="round"/><path d="M-40 -84 L-56 -12" stroke="#fff" strokeWidth={8} opacity={.3} strokeLinecap="round"/></g>;
const bedroom=(t:number,col:string)=><g>
 <rect x={0} y={420} width={1080} height={830} fill="#ddd6ee"/>{[...Array(11)].map((_,i)=><rect key={i} x={i*100+40} y={420} width={22} height={830} fill="#cfc6e6" opacity={.7}/>)}
 {planks(1240,1520,'#a1785a','#87614a')}<rect x={0} y={1228} width={1080} height={20} fill="#f7f0e2" stroke={NV} strokeWidth={5}/>
 <g><rect x={100} y={480} width={280} height={320} rx={10} fill="#2b3a67" stroke={NV} strokeWidth={8}/><circle cx={300} cy={560} r={40} fill="#f6e7a1"/><circle cx={318} cy={548} r={36} fill="#2b3a67"/>{[[150,540],[200,620],[260,700],[170,740],[330,680]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={5} fill="#fff"/>)}
  <line x1={240} y1={480} x2={240} y2={800} stroke="#fff" strokeWidth={9}/><line x1={100} y1={640} x2={380} y2={640} stroke="#fff" strokeWidth={9}/>
  <path d="M70 465 Q100 640 80 820 L130 820 Q140 640 120 465Z" fill="#b79fd8" stroke={NV} strokeWidth={6}/><path d="M410 465 Q380 640 400 820 L350 820 Q340 640 360 465Z" fill="#b79fd8" stroke={NV} strokeWidth={6}/><rect x={60} y={455} width={360} height={16} rx={8} fill="#6b4226"/></g>
 <g><rect x={640} y={540} width={260} height={200} rx={8} fill="#fff" stroke="#8a5a36" strokeWidth={14}/><path d="M654 726 L730 620 L790 690 L830 640 L886 726Z" fill="#6a994e"/><circle cx={840} cy={590} r={22} fill="#ffb347"/></g>
 <g><rect x={520} y={860} width={480} height={250} rx={30} fill="#8a5a36" stroke={NV} strokeWidth={8}/><rect x={550} y={890} width={420} height={60} rx={20} fill="#a0693d"/>
  <rect x={480} y={1070} width={560} height={150} rx={26} fill="#e9c46a" stroke={NV} strokeWidth={8}/><path d="M480 1130 L1040 1130" stroke="#d4a72c" strokeWidth={8}/>
  <rect x={560} y={1010} width={170} height={80} rx={36} fill="#fff" stroke={NV} strokeWidth={6}/><rect x={760} y={1010} width={170} height={80} rx={36} fill="#fff" stroke={NV} strokeWidth={6}/>
  <rect x={500} y={1216} width={24} height={40} fill="#6b4226"/><rect x={996} y={1216} width={24} height={40} fill="#6b4226"/>
  <g transform="translate(940 1040)"><circle r={34} fill="#b5835a" stroke={NV} strokeWidth={5}/><circle cx={-26} cy={-28} r={14} fill="#b5835a" stroke={NV} strokeWidth={4}/><circle cx={26} cy={-28} r={14} fill="#b5835a" stroke={NV} strokeWidth={4}/><circle cx={-10} cy={-4} r={4} fill={NV}/><circle cx={10} cy={-4} r={4} fill={NV}/><ellipse cx={0} cy={10} rx={10} ry={7} fill="#e8c9a8"/></g></g>
 <g><rect x={300} y={1110} width={170} height={140} rx={10} fill="#a0693d" stroke={NV} strokeWidth={7}/><line x1={300} y1={1180} x2={470} y2={1180} stroke={NV} strokeWidth={5}/><circle cx={385} cy={1150} r={7} fill="#ffc93c"/><circle cx={385} cy={1215} r={7} fill="#ffc93c"/>
  {shade(385,1036,col,1)}<rect x={420} y={1080} width={36} height={30} rx={6} fill="#3d7ea6" stroke={NV} strokeWidth={4}/></g>
 <ellipse cx={600} cy={1420} rx={330} ry={60} fill="#7a9e7e" stroke={NV} strokeWidth={6}/><ellipse cx={600} cy={1420} rx={260} ry={40} fill="none" stroke="#a8c5a0" strokeWidth={8}/>
 <g transform="translate(200 1440)"><rect x={-50} y={-30} width={100} height={40} rx={14} fill="#e76f51" stroke={NV} strokeWidth={5}/><rect x={-40} y={-50} width={80} height={24} rx={10} fill="#f4a261" stroke={NV} strokeWidth={4}/></g>
</g>;
// ---------- Garten: Haustür blau -> grün ----------
const door=(x:number,y:number,col:string,sc=1)=><g transform={`translate(${x} ${y}) scale(${sc})`}><rect x={-80} y={-150} width={160} height={300} rx={8} fill={col} stroke={NV} strokeWidth={8}/><rect x={-56} y={-124} width={112} height={110} rx={6} fill="none" stroke={NV} strokeWidth={5} opacity={.5}/><rect x={-56} y={10} width={112} height={110} rx={6} fill="none" stroke={NV} strokeWidth={5} opacity={.5}/><circle cx={52} cy={0} r={10} fill="#ffc93c" stroke={NV} strokeWidth={4}/></g>;
const garden=(t:number,col:string)=><g>
 <rect x={0} y={420} width={1080} height={830} fill="#bfe3f2"/><circle cx={930} cy={520} r={56} fill="#ffd166"/>
 <path d="M60 560 Q120 520 180 560 Q220 530 260 566 L60 566Z" fill="#fff" opacity={.9}/>
 <rect x={0} y={1180} width={1080} height={340} fill="#7cb66a"/>{[...Array(26)].map((_,i)=><path key={i} d={`M${i*42+10} 1200 l8 -22 l8 22`} stroke="#5f9a52" strokeWidth={4} fill="none"/>)}
 <path d="M440 1520 L500 1250 L580 1250 L640 1520Z" fill="#d9c8a9"/>{[1300,1360,1430,1500].map((y,i)=><ellipse key={i} cx={540} cy={y} rx={40+i*8} ry={12} fill="#c4b08c"/>)}
 <g><path d="M160 640 L540 470 L920 640Z" fill="#b5523b" stroke={NV} strokeWidth={8} strokeLinejoin="round"/><rect x={190} y={640} width={700} height={610} fill="#f4d6a0" stroke={NV} strokeWidth={8}/>
  <rect x={760} y={500} width={60} height={110} fill="#8d6e63" stroke={NV} strokeWidth={6}/>
  {[[300,780],[780,780]].map(([x,y],i)=><g key={i}><rect x={x-80} y={y-80} width={160} height={160} fill="#9fd3ea" stroke="#fff" strokeWidth={12}/><rect x={x-80} y={y-80} width={160} height={160} fill="none" stroke={NV} strokeWidth={5}/><line x1={x} y1={y-80} x2={x} y2={y+80} stroke="#fff" strokeWidth={8}/>
   <rect x={x-95} y={y+86} width={190} height={34} rx={6} fill="#8a5a36" stroke={NV} strokeWidth={5}/>{[-60,-20,20,60].map((dx,k)=><circle key={k} cx={x+dx} cy={y+76} r={14} fill={['#e63946','#ffc93c','#e63946','#ffc93c'][k]} stroke={NV} strokeWidth={3}/>)}</g>)}
  {door(540,1100,col,1)}<rect x={440} y={1244} width={200} height={14} fill="#a1785a" stroke={NV} strokeWidth={4}/>
  <path d="M470 920 Q540 880 610 920" stroke={NV} strokeWidth={6} fill="none"/><rect x={510} y={895} width={60} height={22} rx={4} fill="#fff" stroke={NV} strokeWidth={3}/></g>
 <g>{[...Array(5)].map((_,i)=><rect key={i} x={20+i*34} y={1100} width={22} height={160} rx={6} fill="#fff" stroke={NV} strokeWidth={4}/>)}<rect x={10} y={1140} width={190} height={14} fill="#fff" stroke={NV} strokeWidth={4}/></g>
 <g><rect x={950} y={1000} width={40} height={250} fill="#8d6e63" stroke={NV} strokeWidth={6}/><circle cx={970} cy={930} r={110} fill="#4f9d5b" stroke={NV} strokeWidth={6}/><circle cx={930} cy={900} r={16} fill="#e63946"/><circle cx={1010} cy={960} r={16} fill="#e63946"/></g>
 <g transform="translate(800 1330)"><ellipse cx={0} cy={0} rx={54} ry={30} fill="#f4a261" stroke={NV} strokeWidth={5}/><circle cx={-50} cy={-26} r={24} fill="#f4a261" stroke={NV} strokeWidth={5}/><path d="M-66 -44 L-62 -66 L-50 -48Z M-44 -48 L-32 -66 L-30 -42Z" fill="#f4a261" stroke={NV} strokeWidth={3}/><path d="M50 -4 Q90 -20 76 -50" stroke="#f4a261" strokeWidth={12} fill="none" strokeLinecap="round"/></g>
 {[[160,1300],[260,1340],[880,1400]].map(([x,y],i)=><g key={i}><line x1={x} y1={y} x2={x} y2={y+40} stroke="#3c7a3c" strokeWidth={5}/><circle cx={x} cy={y} r={14} fill={['#ff8fab','#ffc93c','#ff8fab'][i]} stroke={NV} strokeWidth={3}/></g>)}
</g>;
// ---------- Büro: Tasse orange -> lila ----------
const mug=(x:number,y:number,col:string,sc=1)=><g transform={`translate(${x} ${y}) scale(${sc})`}><path d="M38 -46 Q78 -40 74 -14 Q70 10 38 8" fill="none" stroke={NV} strokeWidth={20}/><path d="M38 -46 Q78 -40 74 -14 Q70 10 38 8" fill="none" stroke={col} strokeWidth={8}/><rect x={-44} y={-70} width={88} height={100} rx={12} fill={col} stroke={NV} strokeWidth={7}/><ellipse cx={0} cy={-70} rx={44} ry={10} fill="#5a3a22" stroke={NV} strokeWidth={5}/><path d="M-28 -50 L-28 14" stroke="#fff" strokeWidth={8} opacity={.3} strokeLinecap="round"/></g>;
const office=(t:number,col:string)=><g>
 <rect x={0} y={420} width={1080} height={830} fill="#e3ebe8"/>
 <g><rect x={640} y={480} width={330} height={320} rx={10} fill="#a9d8ee" stroke={NV} strokeWidth={8}/><path d="M640 720 L720 640 L790 700 L860 620 L970 720 L970 800 L640 800Z" fill="#8fb8a8"/><line x1={805} y1={480} x2={805} y2={800} stroke="#fff" strokeWidth={9}/>
  {[...Array(6)].map((_,i)=><rect key={i} x={640} y={488+i*36} width={330} height={10} fill="#f0ead8" opacity={.75}/>)}</g>
 <g><rect x={110} y={600} width={400} height={16} fill="#8a5a36" stroke={NV} strokeWidth={4}/>{[['#e63946',40,90],['#2a9d8f',34,100],['#ffc93c',44,86],['#3d7ea6',30,104],['#6a994e',38,92],['#264653',42,96]].reduce((a:any,[c,w,h]:any,i)=>{a.x+=a.w+4;a.w=w;a.el.push(<rect key={i} x={a.x} y={600-h} width={w} height={h} rx={4} fill={c} stroke={NV} strokeWidth={4}/>);return a;},{x:120,w:0,el:[] as any[]}).el}
  <g transform="translate(450 560)"><rect x={-24} y={-20} width={48} height={40} rx={6} fill="#c8553d" stroke={NV} strokeWidth={4}/><circle cx={-10} cy={-36} r={18} fill="#4f9d5b" stroke={NV} strokeWidth={4}/><circle cx={12} cy={-40} r={16} fill="#4f9d5b" stroke={NV} strokeWidth={4}/></g></g>
 {planks(1250,1520,'#b08b6e','#94725a')}
 <rect x={90} y={1150} width={900} height={34} rx={8} fill="#a0693d" stroke={NV} strokeWidth={7}/><rect x={130} y={1184} width={28} height={200} fill="#6b4226"/><rect x={922} y={1184} width={28} height={200} fill="#6b4226"/>
 <g><rect x={370} y={850} width={380} height={250} rx={16} fill="#22283d" stroke={NV} strokeWidth={8}/><rect x={390} y={870} width={340} height={210} rx={8} fill="#9ad1d4"/>{[0,1,2,3].map(i=><rect key={i} x={410} y={895+i*42} width={[220,280,160,250][i]} height={16} rx={8} fill="#fff" opacity={.75}/>)}
  <rect x={535} y={1100} width={50} height={30} fill="#5b6177"/><rect x={480} y={1126} width={160} height={24} rx={8} fill="#5b6177" stroke={NV} strokeWidth={4}/></g>
 <rect x={420} y={1120} width={0} height={0}/>
 <g><rect x={150} y={1060} width={120} height={90} rx={10} fill="#d9d2c5" stroke={NV} strokeWidth={6}/>{[[-40,-60],[0,-80],[40,-58],[-20,-30],[25,-34]].map(([dx,dy],i)=><ellipse key={i} cx={210+dx} cy={1060+dy} rx={26} ry={40} fill="#4f9d5b" stroke={NV} strokeWidth={4} transform={`rotate(${dx/2} ${210+dx} ${1060+dy})`}/>)}</g>
 {mug(860,1120,col,1)}
 <g><rect x={300} y={1110} width={50} height={40} rx={4} fill="#fff" stroke={NV} strokeWidth={4}/><rect x={650} y={1125} width={120} height={22} rx={4} fill="#f4f1de" stroke={NV} strokeWidth={4}/><rect x={680} y={1120} width={70} height={8} rx={4} fill="#e63946"/></g>
 <g transform="translate(540 1400)"><rect x={-110} y={-40} width={220} height={40} rx={14} fill="#3d4a6b" stroke={NV} strokeWidth={6}/><rect x={-20} y={0} width={40} height={60} fill="#3d4a6b"/><ellipse cx={0} cy={70} rx={90} ry={16} fill="#3d4a6b"/></g>
</g>;
// ---------- Bad: Handtuch pink -> türkis ----------
const towel=(x:number,y:number,col:string,sc=1)=><g transform={`translate(${x} ${y}) scale(${sc})`}><rect x={-110} y={-10} width={220} height={16} rx={8} fill="#b0b8c4" stroke={NV} strokeWidth={5}/><path d="M-90 0 L90 0 L90 230 Q0 250 -90 230Z" fill={col} stroke={NV} strokeWidth={7} strokeLinejoin="round"/><path d="M-90 190 L90 190 M-90 210 L90 210" stroke="#fff" strokeWidth={6} opacity={.55}/><path d="M-60 20 L-60 170" stroke="#fff" strokeWidth={10} opacity={.25} strokeLinecap="round"/></g>;
const bath=(t:number,col:string)=><g>
 <rect x={0} y={420} width={1080} height={830} fill="#d6eeec"/>{[...Array(12)].map((_,i)=><line key={'v'+i} x1={i*90} y1={420} x2={i*90} y2={1250} stroke="#bfdcd9" strokeWidth={4}/>)}{[...Array(10)].map((_,i)=><line key={'h'+i} x1={0} y1={420+i*90} x2={1080} y2={420+i*90} stroke="#bfdcd9" strokeWidth={4}/>)}
 {[...Array(12)].map((_,i)=>[...Array(4)].map((_,j)=><rect key={i+'_'+j} x={i*90} y={1250+j*70} width={90} height={70} fill={(i+j)%2?'#7a8ca8':'#e8edf3'}/>))}
 <g><ellipse cx={820} cy={700} rx={130} ry={160} fill="#cfe8f5" stroke="#b0b8c4" strokeWidth={14}/><path d="M760 620 Q780 600 800 640" stroke="#fff" strokeWidth={10} fill="none" opacity={.7}/>
  <rect x={690} y={950} width={260} height={50} rx={20} fill="#fff" stroke={NV} strokeWidth={7}/><rect x={810} y={900} width={20} height={50} fill="#b0b8c4" stroke={NV} strokeWidth={4}/><rect x={710} y={1000} width={220} height={240} rx={10} fill="#a8c5a0" stroke={NV} strokeWidth={7}/><line x1={820} y1={1000} x2={820} y2={1240} stroke={NV} strokeWidth={5}/><circle cx={800} cy={1120} r={7} fill={NV}/><circle cx={840} cy={1120} r={7} fill={NV}/>
  <g transform="translate(910 940)"><rect x={-18} y={-40} width={36} height={44} rx={6} fill="#ffb703" stroke={NV} strokeWidth={4}/><line x1={-6} y1={-40} x2={-12} y2={-80} stroke="#e63946" strokeWidth={6}/><line x1={6} y1={-40} x2={10} y2={-78} stroke="#2a9d8f" strokeWidth={6}/></g></g>
 <g><path d="M100 1040 L660 1040 L640 1220 Q380 1260 120 1220Z" fill="#fff" stroke={NV} strokeWidth={8}/><rect x={84} y={1020} width={592} height={36} rx={18} fill="#f4f6f8" stroke={NV} strokeWidth={7}/>
  <rect x={150} y={1222} width={30} height={40} rx={8} fill="#b0b8c4"/><rect x={580} y={1222} width={30} height={40} rx={8} fill="#b0b8c4"/>
  <path d="M600 1020 L600 900 Q600 860 560 860 L540 860" stroke="#b0b8c4" strokeWidth={14} fill="none" strokeLinecap="round"/>
  <g transform="translate(250 1000)"><ellipse cx={0} cy={0} rx={36} ry={26} fill="#ffd166" stroke={NV} strokeWidth={5}/><circle cx={22} cy={-28} r={20} fill="#ffd166" stroke={NV} strokeWidth={5}/><path d="M40 -28 L58 -22 L40 -16Z" fill="#f77f00" stroke={NV} strokeWidth={3}/><circle cx={26} cy={-32} r={4} fill={NV}/></g></g>
 {towel(300,640,col,1)}
 <g transform="translate(560 600)"><rect x={-26} y={0} width={52} height={60} rx={8} fill="#c8553d" stroke={NV} strokeWidth={4}/>{[[-18,-30],[0,-46],[18,-30]].map(([dx,dy],i)=><ellipse key={i} cx={dx} cy={dy} rx={14} ry={30} fill="#4f9d5b" stroke={NV} strokeWidth={4}/>)}<rect x={-70} y={60} width={140} height={14} rx={6} fill="#fff" stroke={NV} strokeWidth={4}/></g>
 <ellipse cx={420} cy={1400} rx={180} ry={48} fill="#e5989b" stroke={NV} strokeWidth={6}/>
</g>;

// ---------- Flur: Jacke gelb -> blau ----------
const jacket=(x:number,y:number,col:string,sc=1)=><g transform={`translate(${x} ${y}) scale(${sc})`}><circle cx={0} cy={-8} r={12} fill="#8a5a36" stroke={NV} strokeWidth={4}/>
 <path d="M-62 20 Q-40 4 -20 6 L0 34 L20 6 Q40 4 62 20 L96 150 L70 160 L58 96 L60 250 L-60 250 L-58 96 L-70 160 L-96 150Z" fill={col} stroke={NV} strokeWidth={7} strokeLinejoin="round"/>
 <path d="M-20 6 L0 34 L20 6 L12 0 L0 16 L-12 0Z" fill="#f3e3c3" stroke={NV} strokeWidth={4}/><line x1={0} y1={34} x2={0} y2={250} stroke={NV} strokeWidth={5}/>
 <rect x={-48} y={170} width={34} height={28} rx={6} fill="none" stroke={NV} strokeWidth={4}/><rect x={14} y={170} width={34} height={28} rx={6} fill="none" stroke={NV} strokeWidth={4}/>
 <path d="M-40 40 L-40 150" stroke="#fff" strokeWidth={9} opacity={.28} strokeLinecap="round"/></g>;
const hall=(t:number,col:string)=><g>
 <rect x={0} y={420} width={1080} height={830} fill="#f1e2c6"/><rect x={0} y={900} width={1080} height={350} fill="#d9c09a"/><rect x={0} y={890} width={1080} height={16} fill="#a0693d" stroke={NV} strokeWidth={4}/>
 {planks(1250,1520,'#9c6f4f','#80583e')}<rect x={0} y={1236} width={1080} height={18} fill="#f7f0e2" stroke={NV} strokeWidth={4}/>
 <g><rect x={720} y={470} width={260} height={760} rx={8} fill="#7a4a2a" stroke={NV} strokeWidth={8}/><rect x={750} y={500} width={200} height={300} rx={6} fill="none" stroke="#5e381e" strokeWidth={7}/><rect x={750} y={840} width={200} height={360} rx={6} fill="none" stroke="#5e381e" strokeWidth={7}/><circle cx={750} cy={860} r={13} fill="#ffc93c" stroke={NV} strokeWidth={4}/></g>
 <g><rect x={430} y={500} width={200} height={300} rx={100} fill="#cfe8f5" stroke="#c9a26b" strokeWidth={16}/><path d="M480 600 Q500 570 520 610" stroke="#fff" strokeWidth={10} fill="none" opacity={.7}/></g>
 <g><rect x={460} y={840} width={140} height={110} fill="#ffffff" stroke={NV} strokeWidth={6}/><path d="M472 938 L510 880 L540 910 L560 890 L590 938Z" fill="#6a994e"/><circle cx={570} cy={870} r={12} fill="#ffb347"/></g>
 <g><rect x={60} y={560} width={340} height={26} rx={10} fill="#8a5a36" stroke={NV} strokeWidth={6}/>{[110,230,350].map((x,i)=><circle key={i} cx={x} cy={600} r={12} fill="#8a5a36" stroke={NV} strokeWidth={4}/>)}
  {jacket(230,610,col,1)}
  <g transform="translate(110 612)"><path d="M0 0 Q-34 20 -30 120 L30 120 Q34 20 0 0Z" fill="#6d597a" stroke={NV} strokeWidth={6}/><path d="M-30 120 L30 120" stroke={NV} strokeWidth={5}/></g>
  <g transform="translate(350 612)"><path d="M-16 0 L16 0 L22 150 L-22 150Z" fill="#e63946" stroke={NV} strokeWidth={6}/>{[30,70,110].map(y=><line key={y} x1={-20} y1={y} x2={20} y2={y} stroke="#fff" strokeWidth={8}/>)}</g></g>
 <g><rect x={60} y={1060} width={380} height={170} rx={10} fill="#a0693d" stroke={NV} strokeWidth={7}/><line x1={60} y1={1140} x2={440} y2={1140} stroke={NV} strokeWidth={5}/><circle cx={250} cy={1100} r={7} fill="#ffc93c"/><circle cx={250} cy={1180} r={7} fill="#ffc93c"/>
  <g transform="translate(130 1010)"><rect x={-26} y={-10} width={52} height={60} rx={8} fill="#c8553d" stroke={NV} strokeWidth={4}/>{[[-16,-36],[0,-52],[16,-36]].map(([dx,dy],i)=><ellipse key={i} cx={dx} cy={dy} rx={13} ry={28} fill="#4f9d5b" stroke={NV} strokeWidth={4}/>)}</g>
  <g transform="translate(330 1040)"><rect x={-40} y={-24} width={80} height={44} rx={8} fill="#3d7ea6" stroke={NV} strokeWidth={4}/><circle cx={0} cy={-36} r={10} fill="#ffc93c" stroke={NV} strokeWidth={3}/></g></g>
 <g transform="translate(560 1170)"><rect x={-40} y={-90} width={80} height={140} rx={12} fill="#2a9d8f" stroke={NV} strokeWidth={6}/><path d="M-12 -90 L-24 -190 M8 -90 L14 -200" stroke={NV} strokeWidth={8} strokeLinecap="round"/><path d="M14 -200 Q30 -214 34 -196" stroke={NV} strokeWidth={8} fill="none" strokeLinecap="round"/></g>
 {[[180,1300],[300,1300]].map(([x,y],i)=><g key={i}><path d={`M${x-50} ${y+20} Q${x-50} ${y-14} ${x-10} ${y-14} L${x+30} ${y-6} Q${x+56} ${y} ${x+56} ${y+20}Z`} fill={['#264653','#8d5524'][i]} stroke={NV} strokeWidth={5}/></g>)}
 <ellipse cx={720} cy={1420} rx={300} ry={56} fill="#c8553d" stroke={NV} strokeWidth={6}/><ellipse cx={720} cy={1420} rx={230} ry={36} fill="none" stroke="#e9c46a" strokeWidth={8}/>
</g>;
// ---------- Esszimmer: Kerze grün -> rot ----------
const candle=(x:number,y:number,col:string,sc=1)=><g transform={`translate(${x} ${y}) scale(${sc})`}><ellipse cx={0} cy={0} rx={50} ry={14} fill="#d4a017" stroke={NV} strokeWidth={5}/><rect x={-14} y={-26} width={28} height={26} fill="#d4a017" stroke={NV} strokeWidth={5}/>
 <rect x={-24} y={-190} width={48} height={166} rx={6} fill={col} stroke={NV} strokeWidth={6}/><path d="M-12 -176 L-12 -40" stroke="#fff" strokeWidth={7} opacity={.3} strokeLinecap="round"/>
 <line x1={0} y1={-190} x2={0} y2={-206} stroke={NV} strokeWidth={4}/><path d="M0 -250 Q16 -222 10 -210 Q0 -200 -10 -210 Q-16 -222 0 -250Z" fill="#ffc93c" stroke="#f77f00" strokeWidth={4}/></g>;
const dining=(t:number,col:string)=><g>
 <rect x={0} y={420} width={1080} height={830} fill="#e7d3c1"/>{[...Array(9)].map((_,i)=><rect key={i} x={i*130+20} y={420} width={60} height={830} fill="#dcc4ae" opacity={.6}/>)}
 {planks(1240,1520,'#8d6e63','#74584e')}<rect x={0} y={1226} width={1080} height={18} fill="#f7f0e2" stroke={NV} strokeWidth={4}/>
 <g><rect x={90} y={470} width={380} height={330} rx={10} fill="#2b3a67" stroke={NV} strokeWidth={8}/>{[[150,540],[260,600],[380,520],[200,700],[420,690],[320,740]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={7} fill="#fff"/>)}
  <path d="M90 760 Q200 730 290 760 Q380 735 470 760 L470 800 L90 800Z" fill="#fff"/><line x1={280} y1={470} x2={280} y2={800} stroke="#f7f0e2" strokeWidth={10}/><line x1={90} y1={635} x2={470} y2={635} stroke="#f7f0e2" strokeWidth={10}/>
  <rect x={70} y={800} width={420} height={20} rx={6} fill="#f7f0e2" stroke={NV} strokeWidth={5}/></g>
 <g><rect x={620} y={500} width={320} height={230} rx={8} fill="#fff" stroke="#c9a26b" strokeWidth={14}/><circle cx={780} cy={600} r={60} fill="#f4a261"/><path d="M640 712 L720 650 L780 690 L850 630 L920 712Z" fill="#2a9d8f"/></g>
 <g><rect x={640} y={790} width={300} height={14} fill="#a0693d" stroke={NV} strokeWidth={4}/>{[['#e63946',30,70],['#3d7ea6',26,80],['#e9c46a',34,64],['#6a994e',28,76]].map(([c,w,h]:any,i)=><rect key={i} x={660+i*40} y={790-h} width={w} height={h} rx={4} fill={c} stroke={NV} strokeWidth={4}/>)}
  <g transform="translate(880 790)"><path d="M-22 0 Q-30 -40 -12 -60 L12 -60 Q30 -40 22 0Z" fill="#8ecae6" stroke={NV} strokeWidth={4}/>{[[-10,-80],[8,-92],[18,-74]].map(([dx,dy],i)=><circle key={i} cx={dx} cy={dy} r={13} fill={['#ff8fab','#ffc93c','#ff8fab'][i]} stroke={NV} strokeWidth={3}/>)}</g></g>
 <g><rect x={90} y={1040} width={900} height={40} rx={10} fill="#8a5a36" stroke={NV} strokeWidth={7}/><path d="M120 1040 L960 1040 L940 1110 L140 1110Z" fill="#f1faee" stroke={NV} strokeWidth={5}/>{[...Array(8)].map((_,i)=><path key={i} d={`M${160+i*100} 1110 l50 22 l50 -22`} fill="#f1faee" stroke={NV} strokeWidth={4}/>)}
  <rect x={150} y={1110} width={28} height={140} fill="#6b4226"/><rect x={900} y={1110} width={28} height={140} fill="#6b4226"/>
  {[300,780].map((x,i)=><g key={i}><ellipse cx={x} cy={1030} rx={80} ry={18} fill="#fff" stroke={NV} strokeWidth={5}/><ellipse cx={x} cy={1028} rx={50} ry={10} fill="#e9ecef"/><path d={`M${x-110} 1000 L${x-110} 1040 M${x-120} 1000 L${x-120} 1018 M${x-100} 1000 L${x-100} 1018`} stroke="#b0b8c4" strokeWidth={5}/><path d={`M${x+110} 996 L${x+110} 1040`} stroke="#b0b8c4" strokeWidth={8} strokeLinecap="round"/></g>)}
  {candle(540,1036,col,1)}
  <g transform="translate(430 1010)"><path d="M-20 -50 L20 -50 L14 10 L-14 10Z" fill="#cfe8f5" stroke={NV} strokeWidth={4} opacity={.9}/><rect x={-16} y={-24} width={32} height={30} fill="#9d0208" opacity={.75}/></g>
  <g transform="translate(660 1022)"><ellipse cx={0} cy={0} rx={46} ry={14} fill="#c9a26b" stroke={NV} strokeWidth={4}/>{[[-20,-10],[0,-16],[20,-10],[-8,-22],[10,-24]].map(([dx,dy],i)=><circle key={i} cx={dx} cy={dy} r={12} fill={['#e63946','#ffb703','#e63946','#6a994e','#ffb703'][i]} stroke={NV} strokeWidth={3}/>)}</g></g>
 {[230,850].map((x,i)=><g key={i}><rect x={x-70} y={1000} width={140} height={22} rx={6} fill="#6b4226" stroke={NV} strokeWidth={5} opacity={0}/><path d={`M${x-60} 1150 L${x+60} 1150 L${x+60} 1180 L${x-60} 1180Z`} fill="#a0693d" stroke={NV} strokeWidth={5}/><rect x={x-56} y={1180} width={16} height={80} fill="#6b4226"/><rect x={x+40} y={1180} width={16} height={80} fill="#6b4226"/></g>)}
 <g transform="translate(980 1330)"><ellipse cx={0} cy={0} rx={60} ry={30} fill="#6c757d" stroke={NV} strokeWidth={5}/><circle cx={-52} cy={-18} r={24} fill="#6c757d" stroke={NV} strokeWidth={5}/><path d="M-70 -36 L-66 -60 L-54 -40Z M-46 -40 L-36 -60 L-32 -36Z" fill="#6c757d" stroke={NV} strokeWidth={3}/><path d="M-60 -18 q4 4 8 0 M-46 -18 q4 4 8 0" stroke={NV} strokeWidth={3} fill="none"/><path d="M56 4 Q90 10 70 -24" stroke="#6c757d" strokeWidth={12} fill="none" strokeLinecap="round"/></g>
 <ellipse cx={540} cy={1430} rx={360} ry={56} fill="#457b9d" stroke={NV} strokeWidth={6}/><ellipse cx={540} cy={1430} rx={280} ry={36} fill="none" stroke="#a8dadc" strokeWidth={8}/>
</g>;

// ---------- Weihnachtsmarkt: Glühweintasse orange -> lila (Stimme = Tasse) ----------
const market=(t:number,col:string)=><g>
 <rect x={0} y={420} width={1080} height={830} fill="#1f2f5c"/>
 {[...Array(22)].map((_,i)=><circle key={'st'+i} cx={30+((i*149)%1020)} cy={440+((i*83)%300)} r={3+(i%3)} fill="#fff" opacity={.8}/>)}
 <path d="M880 470 A40 40 0 1 0 920 540 A32 32 0 1 1 880 470Z" fill="#ffe8a3"/>
 <g><rect x={900} y={780} width={24} height={470} fill="#5a3a22"/><path d="M912 600 L760 1000 L1064 1000Z M912 700 L740 1100 L1080 1100Z" fill="#2d6a4f" stroke={NV} strokeWidth={6} strokeLinejoin="round"/>{[[860,880],[960,930],[820,1040],[1000,1060],[912,1000]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={14} fill={['#e63946','#ffc93c','#4a7be0','#e63946','#ffc93c'][i]} stroke={NV} strokeWidth={3}/>)}<polygon points="912,560 922,588 952,588 928,604 937,632 912,616 887,632 896,604 872,588 902,588" fill="#ffc93c" stroke={NV} strokeWidth={3}/></g>
 <g><path d="M60 700 L540 560 L1000 700Z" fill="#b23a3a" stroke={NV} strokeWidth={8} strokeLinejoin="round"/><path d="M60 700 Q300 650 540 600 Q780 650 1000 700 L1000 676 Q780 628 540 580 Q300 628 60 676Z" fill="#fff"/>
  {[...Array(9)].map((_,i)=><path key={'sc'+i} d={`M${90+i*104} 700 q52 40 104 0`} fill="#e63946" stroke={NV} strokeWidth={4}/>)}
  <rect x={100} y={700} width={20} height={500} fill="#8a5a36" stroke={NV} strokeWidth={5}/><rect x={760} y={700} width={20} height={500} fill="#8a5a36" stroke={NV} strokeWidth={5}/>
  <path d="M120 760 Q440 830 760 760" stroke="#333" strokeWidth={3} fill="none"/>{[...Array(9)].map((_,i)=>{const x=150+i*72,y=770+Math.sin((i/8)*Math.PI)*42;return <g key={'lb'+i}><circle cx={x} cy={y+10} r={11} fill={['#ffc93c','#e63946','#2ec4b6','#ffc93c','#ff8fab','#ffc93c','#e63946','#2ec4b6','#ffc93c'][i]} stroke={NV} strokeWidth={3}/></g>})}
  <g transform="translate(440 640)"><rect x={-120} y={-36} width={240} height={72} rx={16} fill="#f4e1c1" stroke={NV} strokeWidth={6}/><path d="M-70 0 L-40 -20 L-40 20Z M70 0 L40 -20 L40 20Z" fill="#b23a3a"/><polygon points="0,-24 7,-8 24,-8 10,3 15,20 0,10 -15,20 -10,3 -24,-8 -7,-8" fill="#ffc93c" stroke={NV} strokeWidth={3}/></g>
  {[[230,860],[330,880],[540,880],[650,860]].map(([x,y],i)=><g key={'gh'+i}><line x1={x} y1={y-50} x2={x} y2={y-20} stroke="#fff" strokeWidth={3}/><path d={`M${x} ${y+26} C${x-40} ${y} ${x-30} ${y-30} ${x} ${y-12} C${x+30} ${y-30} ${x+40} ${y} ${x} ${y+26}Z`} fill="#b5703c" stroke={NV} strokeWidth={4}/><path d={`M${x-14} ${y-4} q14 10 28 0`} stroke="#fff" strokeWidth={3} fill="none"/></g>)}
  <rect x={80} y={1000} width={720} height={44} rx={8} fill="#a0693d" stroke={NV} strokeWidth={7}/><rect x={100} y={1044} width={680} height={190} fill="#8a5a36" stroke={NV} strokeWidth={6}/>{[0,1,2,3].map(i=><rect key={'bd'+i} x={110+i*170} y={1060} width={150} height={160} rx={6} fill="none" stroke="#6b4226" strokeWidth={5}/>)}
  {[[180,'#e63946'],[300,'#2a9d8f'],[540,'#3d7ea6'],[640,'#f1faee']].map(([x,c]:any,i)=><g key={'mg'+i}>{mug(x,990,c,.8)}</g>)}
  {mug(420,990,col,.8)}
  <g transform="translate(720 990)"><rect x={-30} y={-90} width={60} height={90} rx={10} fill="#c0c0c0" stroke={NV} strokeWidth={5}/><rect x={-38} y={-100} width={76} height={18} rx={8} fill="#9aa0a6" stroke={NV} strokeWidth={4}/><path d="M30 -60 L50 -60 L50 -40" stroke={NV} strokeWidth={6} fill="none"/></g></g>
 <rect x={0} y={1230} width={1080} height={290} fill="#eef4fb"/>{[...Array(10)].map((_,i)=><ellipse key={'fp'+i} cx={120+i*90} cy={1300+((i*37)%120)} rx={14} ry={8} fill="#cfdbe8"/>)}
 <g transform="translate(160 1360)"><circle cx={0} cy={0} r={70} fill="#fff" stroke={NV} strokeWidth={6}/><circle cx={0} cy={-100} r={48} fill="#fff" stroke={NV} strokeWidth={6}/><circle cx={-16} cy={-108} r={6} fill={NV}/><circle cx={16} cy={-108} r={6} fill={NV}/><path d="M0 -98 L34 -92 L0 -86Z" fill="#f77f00" stroke={NV} strokeWidth={3}/><path d="M-50 -60 Q0 -40 50 -60 L50 -46 Q0 -26 -50 -46Z" fill="#2a9d8f" stroke={NV} strokeWidth={4}/><rect x={-34} y={-170} width={68} height={30} rx={6} fill="#22223a" stroke={NV} strokeWidth={4}/><rect x={-48} y={-144} width={96} height={12} rx={6} fill="#22223a"/></g>
 <g transform="translate(470 1420)"><ellipse cx={0} cy={0} rx={70} ry={34} fill="#c68642" stroke={NV} strokeWidth={6}/><circle cx={-66} cy={-30} r={32} fill="#c68642" stroke={NV} strokeWidth={6}/><path d="M-90 -50 Q-104 -30 -92 -14" stroke="#8a5a36" strokeWidth={12} fill="none" strokeLinecap="round"/><circle cx={-72} cy={-34} r={5} fill={NV}/><ellipse cx={-96} cy={-24} rx={8} ry={6} fill={NV}/><path d="M64 -6 Q100 -30 90 -60" stroke="#c68642" strokeWidth={12} fill="none" strokeLinecap="round"/><path d="M-60 -4 Q-40 8 -20 -4" stroke="#e63946" strokeWidth={8} fill="none"/></g>
 <g transform="translate(700 1360)"><rect x={-60} y={-60} width={120} height={100} rx={10} fill="#e63946" stroke={NV} strokeWidth={6}/><rect x={-8} y={-60} width={16} height={100} fill="#ffc93c"/><rect x={-60} y={-18} width={120} height={16} fill="#ffc93c"/><path d="M0 -60 Q-30 -96 -40 -70 Q-30 -60 0 -60 Q30 -96 40 -70 Q30 -60 0 -60Z" fill="#ffc93c" stroke={NV} strokeWidth={4}/></g>
 <g transform="translate(940 1400)"><rect x={-40} y={-30} width={80} height={60} rx={8} fill="#2a9d8f" stroke={NV} strokeWidth={5}/><rect x={-6} y={-30} width={12} height={60} fill="#fff"/></g>
 {[...Array(16)].map((_,i)=>{const y=420+((i*131+t*60)%820);return <circle key={'sn'+i} cx={40+((i*71)%1000)} cy={y} r={5} fill="#fff" opacity={.85}/>})}
</g>;
// ---------- Kinderzimmer: Lampenschirm rot -> blau (Stimme = Lampe) ----------
const kids=(t:number,col:string)=><g>
 <rect x={0} y={420} width={1080} height={830} fill="#fdf0c4"/>{[...Array(14)].map((_,i)=><circle key={'wd'+i} cx={40+((i*157)%1000)} cy={460+((i*89)%380)} r={7} fill="#f6d77a" opacity={.7}/>)}
 {planks(1240,1520,'#c9a26b','#b08853')}<rect x={0} y={1226} width={1080} height={18} fill="#fff" stroke={NV} strokeWidth={4}/>
 <g><rect x={640} y={480} width={300} height={260} rx={10} fill="#a9d8ee" stroke="#fff" strokeWidth={14}/><rect x={640} y={480} width={300} height={260} rx={10} fill="none" stroke={NV} strokeWidth={5}/><line x1={790} y1={480} x2={790} y2={740} stroke="#fff" strokeWidth={10}/>{[[680,540],[740,620],[860,560],[900,680],[700,700]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={7} fill="#fff"/>)}<path d="M640 720 Q720 690 790 720 Q860 690 940 720 L940 740 L640 740Z" fill="#fff"/></g>
 <g transform="translate(250 560)">{[-120,-40,40,120].map((dx,i)=><g key={'mb'+i}><line x1={dx} y1={-60} x2={dx} y2={i%2?40:10} stroke={NV} strokeWidth={3}/><polygon points={`${dx},${(i%2?40:10)-20} ${dx+7},${(i%2?40:10)-6} ${dx+22},${(i%2?40:10)-6} ${dx+10},${(i%2?40:10)+4} ${dx+14},${(i%2?40:10)+20} ${dx},${(i%2?40:10)+11} ${dx-14},${(i%2?40:10)+20} ${dx-10},${(i%2?40:10)+4} ${dx-22},${(i%2?40:10)-6} ${dx-7},${(i%2?40:10)-6}`} fill={['#ffc93c','#ff8fab','#2ec4b6','#ffc93c'][i]} stroke={NV} strokeWidth={3}/></g>)}<rect x={-140} y={-66} width={280} height={10} rx={5} fill="#8a5a36"/></g>
 <g transform="translate(470 620)"><rect x={-80} y={-70} width={160} height={140} rx={8} fill="#fff" stroke={NV} strokeWidth={6}/><path d="M-50 40 Q-40 -20 0 -30 Q30 -34 40 -10 L56 -14 L50 6 Q40 40 -50 40Z" fill="#6a994e" stroke={NV} strokeWidth={4}/><circle cx={30} cy={-20} r={4} fill={NV}/>{[-30,-10,10].map(x=><path key={x} d={`M${x} -24 l6 -14 l6 14`} fill="#e9c46a" stroke={NV} strokeWidth={2}/>)}</g>
 <g><rect x={60} y={860} width={420} height={18} fill="#8a5a36" stroke={NV} strokeWidth={4}/>
  <g transform="translate(120 860)"><circle cx={0} cy={-36} r={30} fill="#b5835a" stroke={NV} strokeWidth={4}/><circle cx={-22} cy={-62} r={11} fill="#b5835a" stroke={NV} strokeWidth={3}/><circle cx={22} cy={-62} r={11} fill="#b5835a" stroke={NV} strokeWidth={3}/><circle cx={-9} cy={-40} r={4} fill={NV}/><circle cx={9} cy={-40} r={4} fill={NV}/></g>
  {[['#e63946',200],['#ffc93c',240],['#4a7be0',220]].map(([c,x]:any,i)=><rect key={'bk'+i} x={x+(i%2)*10} y={812-i*0} width={36} height={46} fill={c} stroke={NV} strokeWidth={4} transform={i===2?`translate(-10 -46)`:''}/>)}
  <g transform="translate(340 820)"><path d="M0 -60 Q24 -30 20 30 L-20 30 Q-24 -30 0 -60Z" fill="#f1faee" stroke={NV} strokeWidth={4}/><circle cx={0} cy={-10} r={9} fill="#4a7be0" stroke={NV} strokeWidth={3}/><path d="M-20 10 L-34 34 L-20 30Z M20 10 L34 34 L20 30Z" fill="#e63946" stroke={NV} strokeWidth={3}/></g>
  <circle cx={430} cy={828} r={30} fill="#ff8fab" stroke={NV} strokeWidth={4}/><path d="M402 828 Q430 806 458 828" stroke="#fff" strokeWidth={5} fill="none"/></g>
 <g><rect x={540} y={930} width={480} height={150} rx={20} fill="#4a7be0" stroke={NV} strokeWidth={7}/><rect x={520} y={1060} width={520} height={110} rx={20} fill="#ffffff" stroke={NV} strokeWidth={7}/><path d="M520 1110 L1040 1110" stroke="#ffc93c" strokeWidth={10}/><rect x={600} y={1000} width={150} height={70} rx={30} fill="#fff" stroke={NV} strokeWidth={5}/>
  <rect x={540} y={1170} width={24} height={60} fill="#8a5a36"/><rect x={996} y={1170} width={24} height={60} fill="#8a5a36"/>
  <g transform="translate(880 1040)"><circle r={28} fill="#fff" stroke={NV} strokeWidth={4}/><circle cx={-20} cy={-24} r={10} fill="#fff" stroke={NV} strokeWidth={3}/><circle cx={20} cy={-24} r={10} fill="#fff" stroke={NV} strokeWidth={3}/><circle cx={-8} cy={-4} r={4} fill={NV}/><circle cx={8} cy={-4} r={4} fill={NV}/><ellipse cx={0} cy={8} rx={6} ry={4} fill={NV}/></g></g>
 <g><rect x={330} y={1110} width={150} height={130} rx={10} fill="#ff8fab" stroke={NV} strokeWidth={7}/><circle cx={405} cy={1176} r={8} fill="#fff" stroke={NV} strokeWidth={3}/>{shade(405,1036,col,.9)}</g>
 <ellipse cx={560} cy={1420} rx={360} ry={58} fill="#2ec4b6" stroke={NV} strokeWidth={6}/>{[0,1,2,3,4].map(i=><circle key={'rd'+i} cx={300+i*130} cy={1420} r={16} fill="#fff" opacity={.6}/>)}
 <g transform="translate(180 1360)"><rect x={-70} y={-40} width={140} height={60} rx={8} fill="#e63946" stroke={NV} strokeWidth={5}/><rect x={-50} y={-80} width={50} height={42} rx={6} fill="#4a7be0" stroke={NV} strokeWidth={4}/><circle cx={-40} cy={26} r={18} fill={NV}/><circle cx={40} cy={26} r={18} fill={NV}/><rect x={20} y={-62} width={16} height={24} fill="#22223a"/></g>
 {[['#ffc93c',620,1450],['#e63946',680,1460],['#4a7be0',650,1410]].map(([c,x,y]:any,i)=><rect key={'bl'+i} x={x} y={y} width={44} height={44} rx={4} fill={c} stroke={NV} strokeWidth={4}/>)}
 <g transform="translate(900 1400)"><circle r={42} fill="#ffc93c" stroke={NV} strokeWidth={5}/><path d="M-42 0 Q0 -20 42 0 M0 -42 Q-18 0 0 42" stroke="#e63946" strokeWidth={6} fill="none"/></g>
 <g transform="translate(90 1000)"><rect x={-40} y={-120} width={80} height={240} rx={10} fill="#ffb703" stroke={NV} strokeWidth={5}/><circle cx={0} cy={-70} r={26} fill="#fff" stroke={NV} strokeWidth={4}/><path d="M-10 -70 L10 -70 M0 -80 L0 -60" stroke={NV} strokeWidth={4}/></g>
</g>;
export const SCN:any={
 markt:{col:hsl(28,-80,70,56),room:market,zoom:(c:string)=>mug(0,30,c,3),tag:['#e8862a','#8e4fd1']},
 kinder:{col:hsl(362,222),room:kids,zoom:(c:string)=>shade(0,40,c,2.2),tag:['#d94848','#3b6fd1']},
 jacke:{col:hsl(48,215,78,55),room:hall,zoom:(c:string)=>jacket(0,-150,c,1.5),tag:['#e0b416','#3b6fd1']},
 kerze:{col:hsl(130,0,62,50),room:dining,zoom:(c:string)=>candle(0,150,c,1.5),tag:['#3fa35a','#d94848']},
 lampe:{col:hsl(362,222),room:bedroom,zoom:(c:string)=>shade(0,40,c,2.2),tag:['#d94848','#3b6fd1']},
 tuer:{col:hsl(215,130),room:garden,zoom:(c:string)=>door(0,0,c,1.35),tag:['#3d7ec9','#3fa35a']},
 tasse:{col:hsl(28,-80,70,56),room:office,zoom:(c:string)=>mug(0,30,c,3),tag:['#e8862a','#8e4fd1']},
 handtuch:{col:hsl(330,175,62,62),room:bath,zoom:(c:string)=>towel(0,-110,c,1.5),tag:['#e05a9b','#2fb3a8']},
};
