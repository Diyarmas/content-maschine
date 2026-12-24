// Vorlage 18: Schnittplan. 254 Schnitte (127 waagrecht, 127 senkrecht), Ebene fuer Ebene halbiert -> 128x128. cuts(t) = Anzahl Schnitte zur Zeit t
// 24.12. 12:06 Diyar: 54 s zu lang -> 35 s, Tier ab ~27 s erkennbar, danach rasend schnell. TE = letzter Schnitt, END = Laenge
export const TE=31,END=35;
export const K=[[0,0],[.5,0],[.9,1],[1.6,2],[2.6,6],[6.5,14],[14,30],[22.5,46],[26.5,62],[28.3,90],[29.5,140],[30.4,200],[31,254]];
export const cuts=t=>{for(let i=1;i<K.length;i++)if(t<=K[i][0]){const [a,b]=K[i-1],[c,d]=K[i];return b+(d-b)*(t-a)/(c-a);}return 254;};
export const plan=(()=>{const P=[];for(let L=1;L<=7;L++){const n=2**(L-1),s=128/2**L;const o=[...Array(n)].map((_,i)=>i);if(L>2)o.sort((a,b)=>((a*7+3)%n)-((b*7+3)%n)||a-b);for(const i of o){P.push(['h',s*(2*i+1)]);P.push(['v',s*(2*i+1)]);}}return P;})();
export const times=(()=>{const T=[];let j=1;for(let t=0;t<=TE+.2&&j<=254;t+=1/240)while(j<=254&&cuts(t)>=j-1e-6){T.push(t);j++;}return T;})();
if(typeof process!=='undefined'&&process.argv?.[2]==='zeit')console.log(JSON.stringify(times));
