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
export const SCN:any={
 lampe:{col:hsl(362,222),room:bedroom,zoom:(c:string)=>shade(0,40,c,2.2),tag:['#d94848','#3b6fd1']},
 tuer:{col:hsl(215,130),room:garden,zoom:(c:string)=>door(0,0,c,1.35),tag:['#3d7ec9','#3fa35a']},
 tasse:{col:hsl(28,-80,70,56),room:office,zoom:(c:string)=>mug(0,30,c,3),tag:['#e8862a','#8e4fd1']},
 handtuch:{col:hsl(330,175,62,62),room:bath,zoom:(c:string)=>towel(0,-110,c,1.5),tag:['#e05a9b','#2fb3a8']},
};
