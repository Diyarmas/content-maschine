// Format 28: eigene Verkehrssimulation (Folgemodell IDM + Baustelle mit einer Spur). Einheiten m, s. Gleiche 302 Autos in beiden Laeufen.
// modus 'frueh': alle reihen sich auf den ersten 300 m in die offene Spur ein; 'spaet': beide Spuren bis zu den Kegeln, dann abwechselnd.
export const N_AUTO=302;
export const sim=(modus,{L,X,takt=1.9,H=4,END=600,beob=140}={})=>{// L = Kegel (Ende), X = Abfahrt, Start 0
 const dt=.1,V0=23,VB=10,A=1.6,B=2.2,TH=1.15,S0=2.4,LEN=4.7;let z=5;const r=()=>(z=(z*16807)%2147483647)/2147483647;
 const cars=[...Array(N_AUTO)].map((_,i)=>({i,t0:i*takt+(r()-.5)*.3,ab:i%8===5&&i!==beob,k:r()}));cars.forEach(c=>{c.lane0=c.ab?0:c.i%2;c.lane=modus==='frueh'?0:c.lane0;c.x=null;c.v=V0;});
 const q=[[],[]],raus=[];let ni=0,last=-9,turn=0,letzter=null;const F=[],stat=[];let maxQ=0,blockT=0;const bc=cars[beob];let warte=0;
 const step=(c,lx,lv,v0)=>{const s=Math.max(.3,lx-c.x-LEN),ss=S0+Math.max(0,c.v*TH+c.v*(c.v-lv)/(2*Math.sqrt(A*B)));const a=A*(1-(c.v/v0)**4-(ss/s)**2);c.v=Math.max(0,c.v+Math.max(-7,a)*dt);c.x+=c.v*dt;};
 for(let n=0;n*dt<=END;n++){const t=n*dt;
  while(ni<N_AUTO&&cars[ni].t0<=t){const c=cars[ni],Q=q[c.lane],p=Q.at(-1);if(p&&p.x<LEN+S0+1)break;c.x=0;c.v=p?Math.min(V0,p.v+Math.max(0,p.x-14)*.7):V0;c.t1=c.t0;Q.push(c);ni++;}
  // hinter der Baustelle
  raus.forEach((c,i)=>{const p=raus[i-1];step(c,p?p.x:1e9,p?p.v:VB,VB);});
  for(const w of[0,1]){const Q=q[w];for(let i=0;i<Q.length;i++){const c=Q[i];let lx,lv;const vor=i?Q[i-1]:null;
    if(!c.ok&&(!vor||vor.ok)&&L-c.x<45){const o=q[1-w].find(d=>!d.ok),konk=o&&L-o.x<45;if(t-last>=H&&(!konk||turn===w)){c.ok=1;c.vor=letzter;letzter=c;last=t;turn=1-w;}}
    if(c.ok){const p=c.vor;lx=p?Math.max(p.x,c.x+LEN+.5):1e9;lv=p?p.v:VB;if(vor&&vor.x<lx){lx=vor.x;lv=vor.v;}}else{lx=L+LEN;lv=0;if(vor&&vor.x<lx){lx=vor.x;lv=vor.v;}}
    step(c,lx,lv,c.ab&&X-c.x<70?14:L-c.x<80?12:V0);}
   if(Q[0]&&Q[0].x>=L){const c=Q.shift();raus.push(c);c.durch=t;}
   for(let i=Q.length-1;i>=0;i--)if(Q[i].ab&&Q[i].x>=X){const c=Q.splice(i,1)[0];c.weg=t;}}
  // Schlange: zusammenhaengend langsame Autos ab den Kegeln
  let end=L;{const all=[...q[0],...q[1]].sort((a,b)=>b.x-a.x);let e=L,j=0;for(const c of all){if(e-c.x>45)break;e=c.x;if(c.v<4)end=c.x;}}
  const ql=L-end;maxQ=Math.max(maxQ,ql);const fest=q[0].filter(c=>c.ab&&c.x<X&&c.v<4).length;if(fest)blockT+=dt;
  {let S=0,k=0;for(const c of raus){S+=Math.max(0,c.durch-c.t0-L/V0);k++;}warte=k?S/k:0;}// Durchschnitt aller Autos, die durch sind
  if(n%2===0){const a=new Float32Array(N_AUTO*2).fill(-1);cars.forEach(c=>{if(c.x===null)return;a[c.i*2]=c.weg?-2-(t-c.weg)*14:c.x;a[c.i*2+1]=c.v;});F.push(a);stat.push({q:ql,m:maxQ,w:warte,f:fest,n:raus.length,b:bc.durch||0});}}
 return {F,stat,cars,dt:.2,maxQ,warte,blockT,durch:raus.length,beob:bc.durch,t0:bc.t0};};
