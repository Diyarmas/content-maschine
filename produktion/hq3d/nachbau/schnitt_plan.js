// Vorlage 18: Schnittplan. 254 Schnitte (127 waagrecht, 127 senkrecht), Ebene fuer Ebene halbiert -> 128x128. cuts(t) = Anzahl Schnitte zur Zeit t
export const K=[[0,0],[.6,0],[1.1,1],[1.9,2],[3,6],[8,14],[16,31],[23,53],[29,81],[34,111],[40,159],[46,221],[48.6,253],[49,254]];
export const cuts=t=>{for(let i=1;i<K.length;i++)if(t<=K[i][0]){const [a,b]=K[i-1],[c,d]=K[i];return b+(d-b)*(t-a)/(c-a);}return 254;};
export const plan=(()=>{const P=[];for(let L=1;L<=7;L++){const n=2**(L-1),s=128/2**L;const o=[...Array(n)].map((_,i)=>i);if(L>2)o.sort((a,b)=>((a*7+3)%n)-((b*7+3)%n)||a-b);for(const i of o){P.push(['h',s*(2*i+1)]);P.push(['v',s*(2*i+1)]);}}return P;})();
export const times=(()=>{const T=[];let j=1;for(let t=0;t<=49.2&&j<=254;t+=1/240)while(j<=254&&cuts(t)>=j-1e-6){T.push(t);j++;}return T;})();
if(typeof process!=='undefined'&&process.argv?.[2]==='zeit')console.log(JSON.stringify(times));
