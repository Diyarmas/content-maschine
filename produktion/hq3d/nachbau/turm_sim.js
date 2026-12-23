// Rechnung fuer turm.html (und turm_audio via node): HP a*q^(k-1); q so geloest, dass links beim Durchbruch rechts noch ~0,3-0,5 % fehlen
export const sim=v=>{const M=v==='drei'?3:2,N0=v==='drei'?1e9:1e6,F=30,r=2.1,END=28.3;const mk=q=>{const w=[...Array(F)].map((_,k)=>q**k);let s=0;w.forEach((x,k)=>s+=x/M**k/r);const a=END/s;return w.map(x=>Math.max(1,Math.round(a*x)));};
 const ev=H=>{const T=[[0],[0]];for(let k=0;k<F;k++){T[0].push(T[0][k]+H[k]/(N0*r));T[1].push(T[1][k]+H[k]/(M**k*r));}return T;};
 let lo=1.05,hi=M-.02;for(let i=0;i<70;i++){const q=(lo+hi)/2,H=mk(q),T=ev(H);const miss=(T[0][F]-T[1][F])*N0*r/H[F-1];miss<.003?lo=q:hi=q;}
 const H=mk(hi),T=ev(H),TE=T[1][F];const idx=(i,t)=>{let k=0;while(k<F&&T[i][k+1]<=t)k++;return k;};const fl=(i,t)=>Math.min(F,idx(i,i?t:Math.min(t,TE))+1),hp=(i,t)=>{const k=Math.min(F-1,idx(i,i?t:Math.min(t,TE)));return Math.max(0,H[k]-(Math.min(t,TE)-T[i][k])*(i?M**k:N0)*r);};
 const rest=Math.ceil(hp(0,TE));return {M,N0,F,r,H,T,TE,fl,hp,rest,pct:rest/H[F-1]*100,n:t=>M**idx(1,t),done:(i,t)=>i===1&&t>=TE,last:t=>{const k=idx(1,t);return k?T[1][k]:-1;},prog:(i,t)=>{const k=fl(i,t);return k+1-hp(i,t)/H[k-1];}};};
if(typeof process!=='undefined'&&process.argv?.[2])console.log(JSON.stringify(sim(process.argv[2])));
