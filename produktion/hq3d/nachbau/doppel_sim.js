// doppel_sim.js : „1 gegen 500, verdoppelt sich alle 4 s“ (Vorlage 27.12.). Beide Farben gleich schnell, gleiche Regel: fremdes Feld beruehrt -> umgefaerbt, Kugel prallt ab. Einziger Unterschied: Gelb verdoppelt sich. Anteile = gezaehlte Felder.
export const GW=42,GH=45,FPS=60,N5=500,DD=4;
const rnd=s=>()=>(s=(s*48271)%2147483647)/2147483647,P2=6.283185307179586,ds=x=>{x-=P2*Math.floor(x/P2+.5);if(x>P2/4)x=P2/2-x;else if(x<-P2/4)x=-P2/2-x;const q=x*x;return x*(1-q/6*(1-q/20*(1-q/42*(1-q/72*(1-q/110)))));},dc=x=>ds(x+P2/4);
export const sim=(seed,D=45,full=true,K={})=>{const k={v:9,st:.485,max:512,...K},r=rnd(seed*7919+11);r();r();const G=new Uint8Array(GW*GH).fill(1);let c=0;for(let y=0;y<GH;y++){const w=GW*k.st+ds(y*.7+seed)*.9+ds(y*1.9)*.6;for(let x=0;x<GW;x++)if(x<w){G[y*GW+x]=0;c++;}}
 const Y=[],L=[];{const a=.5+r()*.6;Y.push([GW*k.st*.6,GH*(.3+.4*r()),dc(a),ds(a)]);}while(L.length<N5){const a=r()*P2;L.push([GW*k.st+2.5+r()*(GW*(1-k.st)-3),.5+r()*(GH-1),dc(a),ds(a)]);}
 const FR=[],A=[c/(GW*GH)],V=[],dt=1/FPS,n=Math.round(D*FPS);const at=(x,y)=>x<0||y<0||x>=GW||y>=GH?-1:G[(y|0)*GW+(x|0)];
 const snap=()=>FR.push({g:G.slice(),y:Float32Array.from(Y.flatMap(q=>[q[0],q[1]])),l:Float32Array.from(L.flatMap(q=>[q[0],q[1]])),c,n:Y.length});if(full)snap();
 const zug=(S,own)=>{const d=k.v*dt;for(const s of S){for(const a of[0,1]){const x=s[0]+(a?0:s[2]*d),y=s[1]+(a?s[3]*d:0),t=at(x,y);if(t===own){s[0]=x;s[1]=y;}else{if(t===1-own){G[(y|0)*GW+(x|0)]=own;c+=own?-1:1;}s[2+a]*=-1;}}
   // steht auf fremdem Feld (umgefaerbt worden): Feld zurueckholen
   if(at(s[0],s[1])===1-own){G[(s[1]|0)*GW+(s[0]|0)]=own;c+=own?-1:1;}
   const w=(r()-.5)*.10,a=s[2],q=s[3];s[2]=a*dc(w)-q*ds(w);s[3]=a*ds(w)+q*dc(w);}};
 for(let i=1;i<=n;i++){if(i%(DD*FPS)===0&&Y.length<k.max){const m=Y.length;for(let j=0;j<m;j++){const s=Y[j],a=.5+r()*.8;Y.push([s[0],s[1],s[2]*dc(a)-s[3]*ds(a),s[2]*ds(a)+s[3]*dc(a)]);}V.push(i/FPS);}
  if(i%2){zug(Y,0);zug(L,1);}else{zug(L,1);zug(Y,0);}
  A.push(c/(GW*GH));if(full&&i%2===0)snap();}
 return{FR,A,V,D,end:A.at(-1),n:Y.length};};
