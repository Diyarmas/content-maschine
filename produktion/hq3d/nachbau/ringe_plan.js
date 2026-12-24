// Format 31: rotierende Zahlensuche 1-40. 5 Ringe, 70 Zahlen (41-70 Ablenkung). Nachbarzahlen liegen nie auf demselben Ring direkt nebeneinander.
export const ANZ=[4,9,14,19,24],RAD=[92,184,274,364,452];
const plan=(seed,f,d)=>{let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let v=0;v<5000;v++){const a=[...Array(70)].map((_,i)=>i+1);for(let i=69;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}const R=[];let k=0;for(const n of ANZ)R.push(a.slice(k,k+=n));let ok=1;const on=[];R.forEach((L,i)=>L.forEach((n,j)=>on[n]=[i,j]));for(let n=1;n<40;n++)if(on[n][0]===on[n+1][0]&&Math.min(Math.abs(on[n][1]-on[n+1][1]),L0(on[n][0])-Math.abs(on[n][1]-on[n+1][1]))<3)ok=0;if(on[1][0]<2)ok=0;if(ok)return {R,f,v:[...ANZ].map((_,i)=>(i%2?-1:1)*d*(13-1.6*i)*(.85+.3*r())),o:ANZ.map(()=>r()*360)};}};
const L0=i=>ANZ[i];
export const RV={original:plan(31,0,1)};for(let i=2;i<=10;i++)RV['f'+i]=plan(31+i*977,(i-1)%5,i%2?1:-1);
