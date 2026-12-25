// Quadrat gegen Fibonacci: T[n] = Zeit, zu der Runde n fertig ist (Zahl springt), n=1..14
export const D=19.2;export const T=[0,0,2.9,3.9,4.75,5.5,6.2,6.85,7.5,8.15,8.75,9.35,10.35,12.6,14.35];
export const FIB=[0,1,1];for(let i=3;i<15;i++)FIB.push(FIB[i-1]+FIB[i-2]);
export const BAU=n=>Math.min(.8,(n<12?.62:n===12?.7:1.0)); // Dauer, in der die neuen Wuerfel fallen
export const runde=t=>{let n=1;while(n<14&&t>=T[n+1])n++;return n;};
export const LB=13; // Breite des rechten Turms
export const L=[],R=[]; // Wuerfel: {x,y,n,k,z}  y nach oben; n = Runde, k = Reihenfolge in der Runde
for(let n=1;n<=14;n++){let k=0;for(let y=0;y<n-1;y++)L.push({x:n-1,y,n,k:k++});for(let x=n-1;x>=0;x--)L.push({x,y:n-1,n,k:k++});}
{let i=0;for(let n=1;n<=14;n++){const neu=n<=2?(n===1?1:0):FIB[n]-FIB[n-1];for(let k=0;k<neu;k++,i++)R.push({x:i%LB,y:Math.floor(i/LB),n,k});}}
for(const A of[L,R]){const m={};A.forEach(c=>m[c.n]=(m[c.n]||0)+1);A.forEach(c=>{const d=BAU(c.n);c.t=c.n===1?-9:T[c.n]-d-.12+d*(c.k/m[c.n])*.8;});}
