// Schnittfolge: 8x4 nach 10 Schnitten (32 Felder), 128x128 nach 254 Schnitten
export const D=30.2,TE=26.2;const st=[];for(let n=2,k=0;n<=128;n*=2){const L=[];for(let i=1;i<n;i+=2)L.push(i/n);st.push(L);}
export const C=[];for(const L of st){for(const p of L)C.push({r:0,p});for(const p of L)C.push({r:1,p});}
// 8x4: nach 2x2 (2), 4x4 (6), 8x4 (10)
export const N=C.length;C.forEach((c,i)=>{const k=i+1;c.t=k<=10?.55+(k-1)*.43:4.42+(TE-4.42)*Math.pow(Math.log(k/10)/Math.log(N/10),1/.93);});
export const stand=t=>{let k=0;while(k<N&&C[k].t<=t)k++;const X=[0,1],Y=[0,1];for(let i=0;i<k;i++)(C[i].r?Y:X).push(C[i].p);X.sort((a,b)=>a-b);Y.sort((a,b)=>a-b);return {k,X,Y};};
