import {EXTRA} from './duo_runs.js';
// Vorlage 19: Flaechenduell zweier Farben (eigene Regeln, frei gewaehlt): Kugel prallt an gegnerischen Feldern ab und faerbt sie um; rote Pickups loesen einen Effekt aus. Sieg = zuerst ZIEL Anteil.
export const GW=40,GH=58,ZIEL=.86,FPS=30,SUB=4;const RN=s=>()=>(s=(s*16807)%2147483647)/2147483647;
// Reihenfolge der Effekte (Drehbuch): [Zeit fruehestens, Team, Art]
export const SCRIPT=[[5,0,'ghost'],[13,0,'hole'],[20,1,'wave'],[21.5,0,'speed'],[27,1,'nitro'],[31,1,'wreck'],[36,0,'giant'],[45,0,'spy'],[52,1,'three'],[54,1,'wreck'],[59,1,'three'],[62,0,'worm'],[65,1,'wreck'],[71,1,'turret'],[77,1,'nitro'],[80,1,'giant'],[81.5,1,'giant'],[83,1,'hole']];
export const LEN={ghost:6,hole:5.5,wave:3.2,speed:8,nitro:7,wreck:6,giant:7,spy:10,three:13,worm:6,turret:6};
export const PW={sp:21,gi:2.5,gh:1.25,br:.22,ho:8,wr:1.5};
// Startfelder: links/rechts, oben/unten, schraeg, Kreis in der Mitte, vier Felder, Streifen
export const START=[(x,y)=>x>=GW/2,(x,y)=>y>=GH/2,(x,y)=>x/GW+y/GH>1,(x,y)=>Math.hypot(x-GW/2,y-GH/2)<21.5,(x,y)=>(x<GW/2)!==(y<GH/2),(x,y)=>Math.floor(y/(GH/4))%2===1];
export const POS=[[.25,.5,.75,.46],[.5,.25,.5,.75],[.25,.3,.75,.7],[.12,.08,.5,.5],[.25,.25,.75,.25],[.5,.12,.5,.38]];
export const sim=(seed,rec=true,Q=PW)=>{const R=RN(seed),g=new Uint8Array(GW*GH);for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)g[y*GW+x]=START[Q.st||0](x+.5,y+.5)?1:0;const SC=Q.sc||SCRIPT;const cnt=[0,0];for(const c of g)cnt[c]++;const EV=[],FR=[];
 const ball=(t,x,y,a,main)=>({t,x,y,vx:Math.cos(a),vy:Math.sin(a),main,tele:0});const PO=POS[Q.st||0];let B=[ball(0,GW*PO[0],GH*PO[1],.7+R()*.5,1),ball(1,GW*PO[2],GH*PO[3],2.4+R()*.5,1)];let act=[],pick=null,si=0,waves=[],shots=[],win=null;const dt=1/(FPS*SUB);
 const set=(x,y,t)=>{x|=0;y|=0;if(x<0||y<0||x>=GW||y>=GH)return 0;const i=y*GW+x;if(g[i]===t)return 0;cnt[g[i]]--;g[i]=t;cnt[t]++;return 1;};const disk=(x,y,r,t)=>{let n=0;for(let j=Math.floor(y-r);j<=y+r;j++)for(let i=Math.floor(x-r);i<=x+r;i++)if((i+.5-x)**2+(j+.5-y)**2<=r*r)n+=set(i,j,t);return n;};
 const has=(t,k)=>act.filter(a=>a.t===t&&a.k===k).length;
 for(let f=0;f<120*FPS;f++){const T=f/FPS;
  if(win===null){
   // Pickup erscheint in der Naehe der Zielkugel und wird eingesammelt
   if(!pick&&si<SC.length&&T>=SC[si][0]-2.2){const [,t,k]=SC[si];const cells=[];for(let i=0;i<GW*GH;i++)if(g[i]===t)cells.push(i);const c=cells[Math.floor(R()*cells.length)]||0;pick={x:Math.min(GW-3,Math.max(2,c%GW))+.5,y:Math.min(GH-3,Math.max(2,Math.floor(c/GW)))+.5,t,k,at:SC[si][0],born:T};}
   if(pick&&T>=pick.at){const b=B.filter(q=>q.t===pick.t).sort((a,b)=>Math.hypot(a.x-pick.x,a.y-pick.y)-Math.hypot(b.x-pick.x,b.y-pick.y))[0];const dx=pick.x-b.x,dy=pick.y-b.y,d=Math.hypot(dx,dy);// sanfter Zug zum Pickup
    const w=.10+.22*Math.max(0,T-pick.at);if(T-pick.at>1.6){const mb=B.find(q=>q.t===pick.t&&q.main);let bx=mb.x+mb.vx*7,by=mb.y+mb.vy*7;pick.x=Math.min(GW-3,Math.max(3,bx));pick.y=Math.min(GH-3,Math.max(3,by));pick.at=T-.2;pick.born=T;}b.vx+=dx/d*w;b.vy+=dy/d*w;const q=Math.hypot(b.vx,b.vy);b.vx/=q;b.vy/=q;}
   if(pick){for(const b of B)if(b.t===pick.t&&T>=pick.at-.3&&Math.hypot(b.x-pick.x,b.y-pick.y)<2.4+1.4*has(b.t,'giant')){const {t,k}=pick;act.push({t,k,s:T,e:T+LEN[k]});EV.push([T,'pick',t,k]);if(k==='three')for(let i=0;i<2;i++)B.push({...ball(t,b.x,b.y,R()*6.283,0),e:T+LEN.three});if(k==='wave')waves.push({t,s:T,x:t?GW:0});if(k==='spy'){let bx=t?GW*.2:GW*.8,by=GH*(.25+.5*R());b.x=bx;b.y=by;disk(bx,by,3.2,t);}pick=null;si++;break;}}
   act=act.filter(a=>a.e>T);B=B.filter(b=>!b.e||b.e>T);
   for(const w of waves){w.x+=(w.t?-1:1)*GW/ (3.2*FPS)*.9;const y0=GH*.5;for(let j=0;j<GH;j++){const am=6*Math.sin(j*.35+T*3)+4*Math.sin(j*.13);if(Math.abs(j-y0)<GH*.33)set(w.x+am*.25,j,w.t);}}waves=waves.filter(w=>w.x>GW*.18&&w.x<GW*.82);
   for(const t of[0,1])if(has(t,'turret')&&f%5===0){const b=B.find(q=>q.t===t&&q.main);const a=T*2.6+R()*.4;for(const o of[0,3.1416])shots.push({t,x:b.x,y:b.y,vx:Math.cos(a+o),vy:Math.sin(a+o),l:0});EV.push([T,'shot',t]);}
   for(const s of shots){for(let i=0;i<3;i++){s.x+=s.vx*.42;s.y+=s.vy*.42;}s.l++;if(disk(s.x,s.y,1.1,s.t)>1)s.l+=14;}shots=shots.filter(s=>s.l<42&&s.x>0&&s.y>0&&s.x<GW&&s.y<GH);
   for(let u=0;u<SUB;u++)for(const b of B){const t=b.t,ns=has(t,'nitro'),sp=(Q.sp+T*.05)*(1+.33*has(t,'speed')+.75*ns),r=.95+Q.gi*Math.min(1.7,has(t,'giant'))*(b.main?1:.5),pierce=has(t,'wreck')||(has(t,'ghost')&&b.main)||(has(t,'spy')&&b.main&&T%1<.45);
    let nx=b.x+b.vx*sp*dt,ny=b.y+b.vy*sp*dt,bx=0;if(nx<r){nx=r;b.vx=Math.abs(b.vx);bx=1;}if(nx>GW-r){nx=GW-r;b.vx=-Math.abs(b.vx);bx=1;}if(ny<r){ny=r;b.vy=Math.abs(b.vy);bx=1;}if(ny>GH-r){ny=GH-r;b.vy=-Math.abs(b.vy);bx=1;}
    if(has(t,'worm')&&b.main&&bx&&T-b.tele>.9){b.tele=T;EV.push([T,'worm',t]);b.x=2+R()*(GW-4);b.y=2+R()*(GH-4);disk(b.x,b.y,3.4,t);continue;}
    if(pierce){if(has(t,'ghost')&&!has(t,'wreck')){disk(nx,ny,Q.gh,t);if(R()<Q.br){const a=R()*6.283,l=4+R()*7;for(let i=0;i<l;i++)set(nx+Math.cos(a+Math.sin(i*.5)*.5)*i,ny+Math.sin(a+Math.sin(i*.5)*.5)*i,t);}}else if(disk(nx,ny,r*Q.wr+.4,t)&&f%4===0&&!u)EV.push([T,'hit',t]);}
    else{// Treffer: gegnerische Felder am Rand -> umfaerben + abprallen
     let hx=0,hy=0,n=0;for(let a=0;a<16;a++){const x=nx+Math.cos(a*.3927)*r,y=ny+Math.sin(a*.3927)*r,i=Math.floor(y)*GW+Math.floor(x);if(x>=0&&y>=0&&x<GW&&y<GH&&g[i]!==t){hx+=Math.cos(a*.3927);hy+=Math.sin(a*.3927);n++;}}
     if(n){for(let a=0;a<16;a++)set(nx+Math.cos(a*.3927)*r,ny+Math.sin(a*.3927)*r,t);if(r>1.4)disk(nx,ny,r+.4,t);const q=Math.hypot(hx,hy)||1;hx/=q;hy/=q;const dn=b.vx*hx+b.vy*hy;if(dn>0){b.vx-=2*dn*hx;b.vy-=2*dn*hy;}const j=(R()-.5)*.24,c=Math.cos(j),s=Math.sin(j);[b.vx,b.vy]=[b.vx*c-b.vy*s,b.vx*s+b.vy*c];EV.push([T,'hit',t]);nx=b.x+b.vx*sp*dt;ny=b.y+b.vy*sp*dt;}
     else if(bx)EV.push([T,'wall',t]);}
    if(Math.abs(b.vx)<.16){b.vx=.16*Math.sign(b.vx||1);}if(Math.abs(b.vy)<.16)b.vy=.16*Math.sign(b.vy||1);const q=Math.hypot(b.vx,b.vy);b.vx/=q;b.vy/=q;b.x=Math.min(GW-.6,Math.max(.6,nx));b.y=Math.min(GH-.6,Math.max(.6,ny));b.r=r;}
   for(const a of act)if(a.k==='hole'){const b=B.find(q=>q.t===a.t&&q.main);const p=(T-a.s)/LEN.hole,rr2=2.4+Q.ho*Math.sin(Math.PI*Math.min(1,p*1.05));for(let i=0;i<16;i++){const an=R()*6.283,q=rr2*Math.sqrt(R());set(b.x+q*Math.cos(an),b.y+q*Math.sin(an),a.t);}}
   for(const t of[0,1])if(cnt[t]/(GW*GH)>=ZIEL&&win===null)win={t,at:T};}
  else if(T>win.at+4.4){return {FR,EV,win,share:null};}
  if(rec)FR.push({g:g.slice(),b:B.map(b=>[b.t,b.x,b.y,b.r||1,b.main,b.vx,b.vy]),a:act.map(a=>[a.t,a.k,a.s,a.e]),p:pick?[pick.x,pick.y,pick.born]:null,s:shots.map(s=>[s.t,s.x,s.y]),c:cnt[0]/(GW*GH)});else FR.push(cnt[0]/(GW*GH));
 }return {FR,EV,win};};
export const RUN={kaffee:[44528550,{sp:19.33285322946553,gi:2.730796898221512,gh:1.2127874544613264,br:0.1598627500967693,ho:5.663492019833479,wr:1.0317480796712897}],
 eis:[5408690,{sp:21.00573417076007,gi:2.622228151104754,gh:1.6347346273454497,br:0.37598132535936746,ho:10.661429892838711,wr:1.1729328507047136}],
 lava:[7149289051,{sp:23.825386124770457,gi:2.529048892930549,gh:1.668160331422495,br:0.17429239417638176,ho:10.651213006478805,wr:1.03452050005022}],
 ...EXTRA};
