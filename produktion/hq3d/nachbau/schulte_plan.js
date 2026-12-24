// Format 27: Schulte 1-25. m = Raster zeilenweise, h = Farbton, s = Folge
const mix=s=>{const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let v=0;v<999;v++){const a=[...Array(25)].map((_,i)=>i+1);for(let i=24;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}
 const p=[];a.forEach((n,i)=>p[n]=[i%5,i/5|0]);let ok=1,sum=0;for(let n=1;n<25;n++){const d=Math.hypot(p[n][0]-p[n+1][0],p[n][1]-p[n+1][1]);sum+=d;if(d<1.1)ok=0;}if(ok&&sum/24>2.4)return a;}};
export const SV={original:{m:[7,18,3,22,11,14,1,25,9,16,20,12,5,19,2,4,23,15,8,24,17,10,21,13,6],h:'blau',n:1}};
['tuerkis','lila','blau','orange','gruen','pink','blau','tuerkis','rot','lila','gruen'].forEach((h,i)=>SV['f'+(i+2)]={m:mix(1000+i*7919),h,n:i+2});
