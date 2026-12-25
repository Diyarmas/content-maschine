// Goldfisch-Verfolgung: 40 Fische mit festen IDs, Zielfisch = ID 0, landet auf Platz 7. Alles vorab berechnet, stetige Bahnen.
export const D=29.3,TG=20.6,TE=22.5,Z=6; // TG = Beginn Einsortieren, TE = alle auf Platz, Z = Platzindex (0-basiert) von Nr. 7
export const platz=i=>[162+252*(i%4),412+128*Math.floor(i/4)];
export const HAI=[{a:9.9,b:13.1,y:930,r:1,s:1.15},{a:18.3,b:20.5,y:1000,r:-1,s:1.0}];export const haiX=(h,t)=>{const u=(t-h.a)/(h.b-h.a);return h.r>0?-560+u*2200:1640-u*2200;};
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
export function sim(seed){const q=rnd(seed*7919+13),n=40,dt=1/60;const F=[];for(let i=0;i<n;i++){const a=q()*6.283,r=Math.sqrt(q());F.push({x:540+Math.cos(a)*r*430,y:960+Math.sin(a)*r*430,vx:(q()<.5?-1:1)*(120+q()*60),vy:(q()-.5)*60,p:q()*6.28,f:.35+q()*.35,g:.25+q()*.3,c:q()*6.28,k:q()<.5?-1:1});}
 F[0].x=130;F[0].y=880;F[0].vx=230;F[0].vy=0;const S=[];const N=Math.round(TG/dt);
 for(let j=0;j<=N;j++){const t=j*dt;S.push(F.map(f=>[f.x,f.y,f.vx,f.vy]));for(let i=0;i<n;i++){const f=F[i];let ax=0,ay=0;
   const w=f.c+f.k*t*f.f,R=330+90*Math.sin(t*f.g+f.p);let zx=540+Math.cos(w)*R,zy=965+Math.sin(w)*R*1.12;if(i===0&&t<3.2){zx=560;zy=930;}
   ax+=(zx-f.x)*.62;ay+=(zy-f.y)*.62;for(let k=0;k<n;k++)if(k!==i){const o=F[k],dx=f.x-o.x,dy=(f.y-o.y)*1.25,d=Math.hypot(dx,dy);if(d<118&&d>.01){const s=(118-d)*(i===0?3.4:4.6);ax+=dx/d*s;ay+=dy/d*s;}}
   f.vx+=ax*dt;f.vy+=ay*dt;const v=Math.hypot(f.vx,f.vy),m=t<13?205:235;if(v>m){f.vx*=m/v;f.vy*=m/v;}if(v<70){f.vx*=70/v;f.vy*=70/v;}f.vy*=.995;}
  for(const f of F){f.x+=f.vx*dt;f.y+=f.vy*dt;}}
 // Plaetze zuordnen: Ziel -> 7, andere kuerzeste Summe (Tausch-Verbesserung)
 const E=S[N];const A=[...Array(n).keys()].filter(i=>i!==Z);const zu=[Z,...A];const co=(i,p)=>{const [x,y]=platz(p);return Math.hypot(E[i][0]+E[i][2]*.5-x,E[i][1]+E[i][3]*.5-y)**1.6;};for(let r=0;r<60;r++){let w=0;for(let i=1;i<n;i++)for(let k=i+1;k<n;k++)if(co(i,zu[k])+co(k,zu[i])<co(i,zu[i])+co(k,zu[k])-1e-6){[zu[i],zu[k]]=[zu[k],zu[i]];w=1;}if(!w)break;}
 return {S,zu,N,dt};}
export const pos=(p,i,t)=>{if(t<=TG){const u=t/p.dt,a=Math.min(p.N,Math.floor(u)),b=Math.min(p.N,a+1),f=u-a,A=p.S[a][i],B=p.S[b][i];return [0,1,2,3].map(k=>A[k]+(B[k]-A[k])*f);}
 const T=TE-TG,u=Math.min(1,(t-TG)/T),A=p.S[p.N][i],[X,Y]=platz(p.zu[i]);const h=(a,va,b)=>{const u2=u*u,u3=u2*u;return a*(2*u3-3*u2+1)+va*T*(u3-2*u2+u)+b*(-2*u3+3*u2);},dh=(a,va,b)=>(a*(6*u*u-6*u)+va*T*(3*u*u-4*u+1)+b*(-6*u*u+6*u))/T;return [h(A[0],A[2],X),h(A[1],A[3],Y),dh(A[0],A[2],X),dh(A[1],A[3],Y)];};
// Guete: wie oft liegt ein anderer Fisch fast deckungsgleich auf dem Ziel, vor allem hinter dem Hai
export function pruef(p){let nah=0,hai=0,mn=1e9,nk=0;for(let t=3;t<TE;t+=.05){const a=pos(p,0,t);let d=1e9;for(let i=1;i<40;i++){const b=pos(p,i,t);d=Math.min(d,Math.hypot(a[0]-b[0],a[1]-b[1]));}mn=Math.min(mn,d);if(d<48)nah++;for(const h of HAI)if(t>h.a&&t<h.b&&Math.abs(haiX(h,t)-a[0])<430*h.s&&Math.abs(h.y-a[1])<150*h.s){nk++;if(d<75)hai++;}}return {nah,hai,mn,nk};}
