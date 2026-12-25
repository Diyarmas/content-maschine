// Schrittfolgen fuer Briefing 01 (acht Damen) und 11 (Springer). Reine Logik, geprueft durch pruefe().
export const damen=S=>{const L=[],q=[];const kon=(r,c)=>{for(let i=0;i<r;i++){if(q[i]===c)return [i,q[i],'spalte'];if(Math.abs(q[i]-c)===r-i)return [i,q[i],'diagonal'];}return null;};
 const go=r=>{if(r===8)return true;for(let k=0;k<8;k++){const c=(S[r]+k)%8;const x=kon(r,c);L.push({t:'pruefen',r,c});if(x){L.push({t:'konflikt',r,c,by:x});continue;}q[r]=c;L.push({t:'setzen',r,c});if(go(r+1))return true;L.push({t:'zurueck',r,c});q.length=r;}return false;};go(0);return {L,q:[...q]};};
export const pruefeDamen=q=>q.length===8&&new Set(q).size===8&&new Set(q.map((c,r)=>r-c)).size===8&&new Set(q.map((c,r)=>r+c)).size===8;
export const SP=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]];const ok=(x,y)=>x>=0&&y>=0&&x<8&&y<8;
export const ziele=(p,V)=>SP.map(([a,b])=>[p[0]+a,p[1]+b]).filter(([x,y])=>ok(x,y)&&!V.has(x+y*8));
export const zufall=(R,s)=>{const W=[s],V=new Set([s[0]+s[1]*8]);for(;;){const z=ziele(W.at(-1),V);if(!z.length)return W;const n=z[R()*z.length|0];W.push(n);V.add(n[0]+n[1]*8);}};
const mit=([x,y])=>Math.hypot(x-3.5,y-3.5);
export const grade=(p,V)=>ziele(p,V).map(z=>{const U=new Set(V);U.add(z[0]+z[1]*8);return {z,n:ziele(z,U).length};});
export const regel=s=>{const W=[s],V=new Set([s[0]+s[1]*8]);for(;;){const G=grade(W.at(-1),V);if(!G.length)return W;G.sort((a,b)=>a.n-b.n||mit(b.z)-mit(a.z)||a.z[1]-b.z[1]||a.z[0]-b.z[0]);const n=G[0].z;W.push(n);V.add(n[0]+n[1]*8);}};
export const pruefeWeg=W=>W.length===64&&new Set(W.map(([x,y])=>x+y*8)).size===64&&W.every((p,i)=>!i||[1,2].includes(Math.abs(p[0]-W[i-1][0]))&&[1,2].includes(Math.abs(p[1]-W[i-1][1]))&&Math.abs(p[0]-W[i-1][0])!==Math.abs(p[1]-W[i-1][1]));
export const rnd=s=>()=>(s=(s*48271)%2147483647)/2147483647;
