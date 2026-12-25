// Weihnachtsgruss (Diyar 25.12.): Sternbahn. Ein Weg (Mittelpunkt des Sterns), Figuren stehen auf der Bahn, jede zaehlt genau einmal beim Kontakt.
export const R=76,DS=4,TB=15.9,D=21,N=98;
const rad=Math.PI/180;const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
// Abschnitte: [Laenge, Winkelaenderung in Grad, Versatz x je px]
const A=[[420,0],[260,14],[260,-14],[1240,-360,.13],[420,16],[380,-34],[300,18],[1100,-360,.14],[260,24],[520,-48],[420,36],[200,0],[1000,-360,.15],[980,-360,.15],[260,22],[420,-40],[420,30],[930,-360,.16],[240,0],[300,18],[420,-36],[330,18],[900,-360,.16],[880,-360,.17],[300,14],[420,-28],[360,14],[850,-360,.18],[620,-8]];
export function plan(){let x=0,y=0,a=8;const P=[];
 for(const [L,da,dx=0] of A){const n=Math.round(L/DS);for(let i=0;i<n;i++){const u=(i+.5)/n;const w=dx?1:(1-Math.cos(2*Math.PI*u));a+=da/n*w;x+=Math.cos(a*rad)*DS+dx*DS;y+=Math.sin(a*rad)*DS;P.push([x,y,a*rad]);}if(dx)a+=360;}
 // Tempo aus Hoehe (Energie) um gleitende Mittelhoehe
 const n=P.length;let m=P[0][1];const v=P.map((p,i)=>{let s=0,c=0;for(let k=Math.max(0,i-190);k<=Math.min(n-1,i+190);k+=10){s+=P[k][1];c++;}const u=i/n,vb=640+640*u;return Math.sqrt(Math.max(300*300*(1+u),vb*vb+2*620*(p[1]-s/c)));});
 let T=[0];for(let i=1;i<n;i++)T.push(T[i-1]+DS/v[i]);const f=TB/T[n-1];T=T.map(t=>t*f);
 // Figuren: Abstand nimmt ab
 const Q=[];for(let i=0;i<N;i++){const u=(i+.35)/N;Q.push(Math.pow(u,.66));}
 const s0=430/DS,s1=n-170/DS;const H=Q.map((q,i)=>{const k=Math.round(s0+(s1-s0)*(q-Q[0])/(Q[N-1]-Q[0]));return {k,t:T[Math.max(0,k-Math.round(58/DS))],i};});
 const ST=[4.9,9.2,13].map(t=>H.reduce((b,h)=>Math.abs(h.t-t)<Math.abs(b-t)?h.t:b,99));
 return {P,T,H,ST,n};}
export function at(p,t){const {T,n}=p;if(t<=0)return 0;if(t>=T[n-1])return n-1;let a=0,b=n-1;while(b-a>1){const m=(a+b)>>1;T[m]<=t?a=m:b=m;}return a+(t-T[a])/(T[b]-T[a]);}
