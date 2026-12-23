import {TV} from './turm_varianten.js';
// Rechnung fuer turm.html (und turm_audio via node): HP a*q^(k-1); q so geloest, dass links beim Durchbruch rechts noch ~0,3-0,5 % fehlen
export const sim=v=>{const E=TV[v]||{},M=E.M||(v==='drei'?3:2),N0=E.N0||(v==='drei'?1e9:1e6),F=E.F||30,r=2.1,END=E.END||28.3,W=E.w??1;const mk=q=>{const w=[...Array(F)].map((_,k)=>q**k);let s=0;w.forEach((x,k)=>s+=x/M**k/r);const a=END/s;return w.map(x=>Math.max(1,Math.round(a*x)));};
 const ev=H=>{const T=[[0],[0]];for(let k=0;k<F;k++){T[0].push(T[0][k]+H[k]/(N0*r));T[1].push(T[1][k]+H[k]/(M**k*r));}return T;};
 let lo=1.02,hi=Math.max(M*1.6,3);for(let i=0;i<70;i++){const q=(lo+hi)/2,H=mk(q),T=ev(H);const miss=W?(T[0][F]-T[1][F])*N0*r/H[F-1]:-(T[1][F]-T[0][F])*M**(F-1)*r/H[F-1];miss<(W?.003:-.004)?lo=q:hi=q;}
 const H=mk(W?hi:lo),T=ev(H),TE=T[W][F];const idx=(i,t)=>{let k=0;while(k<F&&T[i][k+1]<=t)k++;return k;};const fl=(i,t)=>Math.min(F,idx(i,i===W?t:Math.min(t,TE))+1),hp=(i,t)=>{const k=Math.min(F-1,idx(i,i===W?t:Math.min(t,TE)));return Math.max(0,H[k]-(Math.min(t,TE)-T[i][k])*(i?M**k:N0)*r);};
 const rest=Math.ceil(hp(1-W,TE));return {M,N0,F,r,H,T,TE,fl,hp,rest,pct:rest/H[F-1]*100,n:t=>M**idx(1,Math.min(t,W?1e9:TE-1e-6)),W,done:(i,t)=>i===W&&t>=TE,last:t=>{const k=idx(1,Math.min(t,W?1e9:TE));return k?T[1][k]:-1;},prog:(i,t)=>{const k=fl(i,t);return k+1-hp(i,t)/H[k-1];}};};
if(typeof process!=='undefined'&&process.argv?.[2])console.log(JSON.stringify(sim(process.argv[2])));
