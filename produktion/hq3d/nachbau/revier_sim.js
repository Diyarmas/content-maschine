// revier_sim.js : „1 gegen 500“ – echte Flaechensimulation. Jede Figur prallt am fremden Feld ab und faerbt es um. Sichtbare Regel: der Einzelne frisst jeden, den er erwischt, und wird davon groesser und schneller. Anteile = gezaehlte Felder.
export const GW=30,GH=40,FPS=60,N5=500;
const rnd=s=>()=>(s=(s*48271)%2147483647)/2147483647;
// eigene Winkelfunktionen: Node und Chrome muessen bitgleich rechnen (chaotische Simulation)
const PI2=6.283185307179586,dsin=x=>{x-=PI2*Math.floor(x/PI2+.5);if(x>PI2/4)x=PI2/2-x;else if(x<-PI2/4)x=-PI2/2-x;const q=x*x;return x*(1-q/6*(1-q/20*(1-q/42*(1-q/72*(1-q/110*(1-q/156))))));},dcos=x=>dsin(x+PI2/4),hyp=(a,b)=>Math.sqrt(a*a+b*b);
const at1=z=>{const q=z*z;return z*(.99997726+q*(-.32622973+q*(.17678864+q*(-.09349634+q*(.03287848-q*.00515874)))));},dat2=(y,x)=>{const a=Math.abs(x),b=Math.abs(y);if(!a&&!b)return 0;let r=a>=b?at1(b/a):PI2/4-at1(a/b);if(x<0)r=PI2/2-r;return y<0?-r:r;};
const dpow=(x,e)=>{if(x<=0)return 0;let k=0;while(x<.70710678){x*=2;k--;}while(x>1.41421356){x/=2;k++;}const z=(x-1)/(x+1),q=z*z;let l=2*z*(1+q*(1/3+q*(1/5+q*(1/7+q*(1/9+q/11)))))+k*.6931471805599453;l*=e;const n=Math.floor(l/.6931471805599453+.5);l-=n*.6931471805599453;let r=1,t=1;for(let i=1;i<14;i++){t*=l/i;r+=t;}for(let i=0;i<Math.abs(n);i++)r=n>0?r*2:r/2;return r;};
export const sim=(seed,D=26,full=true,K={})=>{const r=rnd(seed*7919+11);r();r();const k={r0:1.05,r1:3.3,v0:15,v1:62,vs:8.4,e:.6,st:.34,p0:1,p1:70,pe:2.2,g:.15,...K};
 const G=new Uint8Array(GW*GH).fill(1);let c=0;for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(x<GW*k.st+dsin(y*.55)*1.1){G[y*GW+x]=0;c++;}
 const h={x:3.5,y:GH*.45,a:.6+r()*.5},S=[];while(S.length<N5){const x=GW*k.st+2+r()*(GW*(1-k.st)-2.5),y=.5+r()*(GH-1),a=r()*6.283;S.push([x,y,dcos(a),dsin(a)]);}
 const FR=[],n=Math.round(D*FPS),dt=1/FPS,A=[c/(GW*GH)],NN=[N5],EV=[];const at=(x,y)=>x<0||y<0||x>=GW||y>=GH?-1:G[(y|0)*GW+(x|0)];
 const snap=()=>full&&FR.push({g:G.slice(),h:[h.x,h.y,h.r,h.a],n:S.length,s:Float32Array.from(S.flatMap(q=>[q[0],q[1],q[2]])),c});h.r=k.r0;snap();let ko=0;
 for(let i=1;i<=n;i++){const E=N5-S.length,p=dpow(E/N5,k.e),u=p;h.r=k.r0+(k.r1-k.r0)*p;const v=k.v0+(k.v1-k.v0)*p,PE=k.p0+(k.p1-k.p0)*dpow(u,k.pe);
  const st=Math.ceil(v*dt/.45);for(let q=0;q<st;q++){const d=v*dt/st;let vx=dcos(h.a),vy=dsin(h.a);h.x+=vx*d;h.y+=vy*d;const R=Math.min(h.r,1.6);
   if(h.x<R){h.x=R;vx=Math.abs(vx);}if(h.x>GW-R){h.x=GW-R;vx=-Math.abs(vx);}if(h.y<R){h.y=R;vy=Math.abs(vy);}if(h.y>GH-R){h.y=GH-R;vy=-Math.abs(vy);}
   let nx=0,ny=0,m=0;const R2=h.r;for(let y=Math.floor(h.y-R2);y<=h.y+R2;y++)for(let x=Math.floor(h.x-R2);x<=h.x+R2;x++){if(x<0||y<0||x>=GW||y>=GH)continue;const dx=x+.5-h.x,dy=y+.5-h.y,L=hyp(dx,dy);if(L<R2+.35&&G[y*GW+x]===1){G[y*GW+x]=0;c++;m++;if(L>.01){nx-=dx/L;ny-=dy/L;}}}
   if(m){const L=hyp(nx,ny);ko+=m;if(L>.01&&ko>=PE){ko=0;nx/=L;ny/=L;const o=vx*nx+vy*ny;if(o<0){vx-=2*o*nx;vy-=2*o*ny;}}EV.push([+(i/FPS).toFixed(3),m]);h.a=dat2(vy,vx)+(ko?(r()-.5)*.08:(r()-.5)*.5);}else h.a=dat2(vy,vx);}
  for(let j=S.length-1;j>=0;j--){const dx=S[j][0]-h.x,dy=S[j][1]-h.y;if(dx*dx+dy*dy<(h.r+k.g)**2){EV.push([+(i/FPS).toFixed(3),-1]);S[j]=S[S.length-1];S.pop();}}
  for(const s of S){let x=s[0]+s[2]*k.vs*dt,y=s[1];let t=at(x,y);if(t!==1){if(t===0){G[(y|0)*GW+(x|0)]=1;c--;}s[2]*=-1;x=s[0];}y+=s[3]*k.vs*dt;t=at(x,y);if(t!==1){if(t===0){G[(y|0)*GW+(x|0)]=1;c--;}s[3]*=-1;y=s[1];}
   if(at(x,y)===0){const dx=x-h.x,dy=y-h.y,L=hyp(dx,dy)||1;/* von der grossen Figur ueberrollt: wird aus dem Feld geschoben */let b=null;for(let j=0;j<8;j++){const w=dat2(dy,dx)+[0,.6,-.6,1.2,-1.2,2,-2,3.1][j];for(let d=.5;d<h.r+2.5;d+=.5){const X=x+dcos(w)*d,Y=y+dsin(w)*d;if(at(X,Y)===1&&(!b||d<b[2])){b=[X,Y,d];break;}}}if(b){const f=Math.min(1,.35);x+=(b[0]-x)*f;y+=(b[1]-y)*f;if(at(x,y)===0&&hyp(b[0]-x,b[1]-y)<.6){x=b[0];y=b[1];}}}
   const w=(r()-.5)*.12,a=s[2],q=s[3];s[2]=a*dcos(w)-q*dsin(w);s[3]=a*dsin(w)+q*dcos(w);s[0]=x;s[1]=y;}
  A.push(c/(GW*GH));NN.push(S.length);snap();}
 return {FR,A,NN,EV,D,end:A.at(-1)};};
