// Gemeinsam fuer land.html (17) und jelly.html (25): Motiv-Raster, perspektivische Blockoberseite
import {g} from '/nachbau/nb.js';
export const Q={x0:222.8,x1:857.2,y0:615.6,X0:171.5,X1:908.5,y1:1186.5,u0:188.6,u1:891.4,yu:1244.9},w0=Q.x1-Q.x0,w1=Q.X1-Q.X0;
export const TX=1024;
export const S2=v=>v*w1/((1-v)*w0+v*w1),V2=s=>s*w0/(w1-s*(w1-w0));
export const auf=(u,v)=>{const s=S2(v),w=w0+(w1-w0)*s,xl=Q.x0+(Q.X0-Q.x0)*s;return [xl+w*u,Q.y0+(Q.y1-Q.y0)*s,w/TX];};
// Farbmittel beliebiger Felder per Summentabelle
export async function motiv(url){const i=new Image();i.src=url;await i.decode();const N=512,c=new OffscreenCanvas(N,N),x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(i,0,0,N,N);const d=x.getImageData(0,0,N,N).data;const A=[0,1,2].map(()=>new Float64Array((N+1)*(N+1)));for(let y=0;y<N;y++)for(let k=0;k<3;k++){let r=0;for(let X=0;X<N;X++){r+=d[(y*N+X)*4+k];A[k][(y+1)*(N+1)+X+1]=A[k][y*(N+1)+X+1]+r;}}
 return (a,b,p,q)=>{const x0=Math.round(a*N),x1=Math.max(x0+1,Math.round(b*N)),y0=Math.round(p*N),y1=Math.max(y0+1,Math.round(q*N)),n=(x1-x0)*(y1-y0);return A.map(t=>(t[y1*(N+1)+x1]-t[y0*(N+1)+x1]-t[y1*(N+1)+x0]+t[y0*(N+1)+x0])/n);};}
export const rgb=(c,k=1)=>`rgb(${c.map(v=>Math.max(0,Math.min(255,Math.round(v*k))))})`;
// Textur auf die Oberseite legen (Streifen), Vorderseite aus der untersten Reihe
export const legen=(tex,front,hoch=0)=>{const n=Math.round((Q.y1-Q.y0)/1.5);for(let i=0;i<n;i++){const s=i/n,s2=(i+1)/n,v=V2(s),v2=V2(s2),w=w0+(w1-w0)*(s+s2)/2,xl=Q.x0+(Q.X0-Q.x0)*(s+s2)/2;g.drawImage(tex,0,v*TX,TX,Math.max(.6,(v2-v)*TX),xl,Q.y0+(Q.y1-Q.y0)*s-hoch,w,(Q.y1-Q.y0)/n+.8);}
 const m=30;for(let i=0;i<m;i++){const f=i/m,x=Q.X0+(Q.u0-Q.X0)*f,w=w1+(Q.u1-Q.u0-w1)*f;g.drawImage(front,0,f*60,TX,2.2,x,Q.y1-hoch+(Q.yu-Q.y1)*f,w,(Q.yu-Q.y1)/m+.8);}};
export const schatten=()=>{g.save();g.filter='blur(16px)';g.fillStyle='rgba(30,18,10,.42)';g.beginPath();g.moveTo(Q.x0+12,Q.y0+66);g.lineTo(Q.x1+30,Q.y0+66);g.lineTo(Q.u1+34,Q.yu+14);g.lineTo(Q.u0+4,Q.yu+14);g.fill();g.restore();};
