// Murmelrennen: deterministische 2D-Physik. node race_sim.mjs <name> -> w/race_<name>.json (Bahn, Positionen je Bild, Aufpralle)
import fs from 'fs';const W='/home/claude/hq/w';const N=8,RR=37,FPS=30,SUB=16,DT=1/FPS/SUB,G=2100,GATE=430;
const seg=[],peg=[],spin=[];const S=(a,b,c,d,r=13)=>seg.push([a,b,c,d,r]);
let y=560;
// Start-Trichter
const FIN=[];
const pegs=(y0,rows,dx,dy,r)=>{for(let j=0;j<rows;j++)for(let i=0;i<9;i++){const x=(j%2?dx/2:0)+i*dx+60;if(x>r+84&&x<1080-r-84)peg.push([x,y0+j*dy,r]);}};
const zig=(y0,n,gap=190,drop=150,st=330)=>{for(let i=0;i<n;i++){const yy=y0+i*st;i%2?S(1080,yy,gap,yy+drop):S(0,yy,1080-gap,yy+drop);}return y0+n*st;};
pegs(860,4,150,150,21);
y=zig(1560,2);
spin.push([270,y+190,185,1.9],[810,y+190,185,-1.9]);spin.push([540,y+520,200,2.3]);y+=800;
S(0,y,400,y+230);S(1080,y,680,y+230);y+=360;
pegs(y+40,5,135,140,19);y+=5*140+140;
spin.push([190,y+150,115,-2.4],[540,y+150,115,2.6],[890,y+150,115,-2.4]);y+=430;
y=zig(y,3);
pegs(y+60,3,150,145,21);y+=560;
S(0,y,360,y+190);S(1080,y,720,y+190);spin.push([540,y+430,190,2.2]);y+=760;
const END=y;
export const course={seg,peg,spin,END,GATE:560,N,RR};
export const sim=(seed,maxT=60)=>{let z=seed;const R=()=>(z=(z*16807)%2147483647)/2147483647;const B=[];for(let i=0;i<N;i++)B.push({x:120+i*120,y:500,vx:0,vy:0,a:0,w:0,f:0});const fr=[],hit=[];let t=0;const order=[];let done=0;
 for(let f=0;f<maxT*FPS;f++){fr.push(B.map(b=>[Math.round(b.x*10)/10,Math.round(b.y*10)/10,Math.round(b.a*1000)/1000]));let imp=0;
  for(let s=0;s<SUB;s++){t+=DT;for(const b of B){b.vy+=G*DT;const v=Math.hypot(b.vx,b.vy);const d=1-Math.min(.5,(.2+v*.0007)*DT);b.vx*=d;b.vy*=d;b.x+=b.vx*DT;b.y+=b.vy*DT;b.a+=b.w*DT;}
   const res=(b,nx,ny,pen,sx=0,sy=0,e=.42)=>{b.x+=nx*pen;b.y+=ny*pen;const rx=b.vx-sx,ry=b.vy-sy,vn=rx*nx+ry*ny;if(vn<0){const j=-(1+(vn<-60?e:0))*vn;b.vx+=nx*j;b.vy+=ny*j;imp=Math.max(imp,-vn);}const tx=-ny,ty=nx;b.w+=(((b.vx-sx)*tx+(b.vy-sy)*ty)/RR-b.w)*.15;};
   for(const b of B){if(b.x<RR)res(b,1,0,RR-b.x);if(b.x>1080-RR)res(b,-1,0,b.x-1080+RR);
    for(const [a,c,d,e,r] of seg){if(b.y<Math.min(c,e)-60||b.y>Math.max(c,e)+60)continue;const dx=d-a,dy=e-c,u=Math.max(0,Math.min(1,((b.x-a)*dx+(b.y-c)*dy)/(dx*dx+dy*dy)));const px=b.x-a-u*dx,py=b.y-c-u*dy,D=Math.hypot(px,py);if(D<RR+r&&D>0)res(b,px/D,py/D,RR+r-D,0,0,.3);}
    for(const [px0,py0,r] of peg){const px=b.x-px0,py=b.y-py0,D=Math.hypot(px,py);if(D<RR+r&&D>0)res(b,px/D,py/D,RR+r-D,0,0,.5+R()*.12);}
    for(const [cx,cy,L,om] of spin){if(Math.abs(b.y-cy)>L+70)continue;for(let k=0;k<2;k++){const an=om*t+k*Math.PI/2,ux=Math.cos(an),uy=Math.sin(an);const q=Math.max(-L,Math.min(L,(b.x-cx)*ux+(b.y-cy)*uy));const px=b.x-cx-q*ux,py=b.y-cy-q*uy,D=Math.hypot(px,py);if(D<RR+15&&D>0)res(b,px/D,py/D,RR+15-D,-om*q*uy,om*q*ux,.35);}}}
   for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=B[i],b=B[j],dx=b.x-a.x,dy=b.y-a.y,D=Math.hypot(dx,dy);if(D<2*RR&&D>0){const nx=dx/D,ny=dy/D,p=(2*RR-D)/2;a.x-=nx*p;a.y-=ny*p;b.x+=nx*p;b.y+=ny*p;const vn=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vn<0){const k=-.75*vn;a.vx-=nx*k;a.vy-=ny*k;b.vx+=nx*k;b.vy+=ny*k;imp=Math.max(imp,-vn*.8);}}}
   if(f===0&&s===0)B.forEach(b=>{b.vx=(R()-.5)*160;});
   B.forEach((b,i)=>{if(!b.f&&b.y>END){b.f=t;order.push([i,t]);}});}
  hit.push(Math.round(imp));if(order.length>=N||(order.length>=3&&t>order[0][1]+3.2))break;}
 return {fr,hit,order,T:t};};
const nm=process.argv[2];if(nm==='test'){for(const q of[1,2,3]){const r=sim(q*7919+1,45);console.log(q,r.order.map(o=>o[0]+1+':'+o[1].toFixed(1)).join(' '),'END',END,'letzte y',r.fr[r.fr.length-1].map(p=>Math.round(p[0])+','+Math.round(p[1])).join(' '));}}
else if(nm){const want=nm==='flags'?1000:1;let best=null;for(let q=want;q<want+260;q++){const r=sim(q*7919%2147483646+1,45);if(r.order.length<3)continue;const win=r.order[0][0],tw=r.order[0][1];const rank=k=>{const f=r.fr[Math.floor(k*tw*FPS)];return f.map((p,i)=>[p[1],i]).sort((a,b)=>b[0]-a[0]).findIndex(p=>p[1]===win);};let lc=0,last=-1;for(let f=30;f<tw*FPS;f+=6){const p=r.fr[f];let m=0;p.forEach((x,i)=>{if(x[1]>p[m][1])m=i;});if(m!==last)lc++;last=m;}const gap=r.order[1][1]-tw;
  let sc=lc*1.2+Math.min(4,rank(.5))*2+Math.min(3,rank(.75))*2.4+(rank(.9)>0?3:0)-Math.abs(tw-23)*.9-Math.max(0,gap-.35)*8-(win===0||win===7?0:0);if(!best||sc>best.sc)best={sc,q,r,win,tw,lc,gap,rk:[rank(.5),rank(.75),rank(.9)]};}
 console.log(nm,'seed',best.q,'Sieger',best.win+1,'Zeit',best.tw.toFixed(1),'Fuehrungswechsel',best.lc,'Vorsprung',best.gap.toFixed(2),'Rang Sieger 50/75/90 %',best.rk);fs.writeFileSync(`${W}/race_${nm}.json`,JSON.stringify({...course,...best.r,win:best.win,tw:best.tw}));}
