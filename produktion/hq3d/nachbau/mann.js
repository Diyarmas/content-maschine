// mann.js: eigene kleine 3D-Gelenkfigur (runder Kopf, zweigliedrige Arme/Beine) fuer Gefaengnis, Schlafrennen, Buero. Hoehe ~1,75. Winkel in rad, Blick nach +x wenn G.rotation.y=PI/2.
import * as T from 'three';const PI=Math.PI;
export const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.6,...o});
export const me=(ge,m,p,x=0,y=0,z=0,sh=1)=>{const q=new T.Mesh(ge,m);q.position.set(x,y,z);if(sh)q.castShadow=q.receiveShadow=true;p.add(q);return q;};
export const gl=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),r=q.createRadialGradient(64,64,2,64,64,64);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(.35,'rgba(255,255,255,.3)');r.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=r;q.fillRect(0,0,128,128);return new T.CanvasTexture(c);})();
export const schein=(c,s,o=.5)=>{const q=new T.Sprite(new T.SpriteMaterial({map:gl,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));q.scale.set(s,s,1);return q;};
// o: c Koerperfarbe, haut, hose, leucht, extra(kopf,M,me)
export const mann=(o={})=>{const c=o.c||'#5aa8ff',E=o.leucht??.18,G=new T.Group(),huef=new T.Group();G.add(huef);huef.position.y=.62;const L=(k,e=E)=>({emissive:new T.Color(k),emissiveIntensity:e});
 const mk=M(c,L(c)),mh=M(o.haut||c,L(o.haut||c)),mb=M(o.hose||c,L(o.hose||c)),mf=M(o.schuh||'#2a2536'),du=M('#15121f',{roughness:.25}),ws=new T.MeshBasicMaterial({color:'#fff'});
 const rumpf=new T.Group();huef.add(rumpf);const b=me(new T.CapsuleGeometry(.2,.34,8,24),mk,rumpf,0,.26,0);b.scale.set(1,1,.86);
 const kopf=new T.Group();kopf.position.y=.74;rumpf.add(kopf);const ko=me(new T.SphereGeometry(.27,32,24),mh,kopf,0,.06,0);
 const aug=[],pup=[];for(const s of[-1,1]){const a=me(new T.SphereGeometry(.07,18,14),ws,kopf,s*.105,.09,.215,0);a.scale.set(.85,1.1,.5);aug.push(a);const p=me(new T.SphereGeometry(.038,14,10),du,kopf,s*.105,.09,.25,0);p.scale.set(.85,1.1,.4);pup.push(p);}
 const br=[-1,1].map(s=>me(new T.CapsuleGeometry(.014,.085,4,8),du,kopf,s*.105,.2,.235,0));br.forEach(q=>q.rotation.z=PI/2);
 const mu=me(new T.TorusGeometry(.065,.014,8,18,PI),du,kopf,0,-.035,.25,0);mu.rotation.z=PI;const mo=me(new T.SphereGeometry(.05,14,10),M('#5a1420'),kopf,0,-.06,.245,0);mo.scale.set(1,1.2,.4);mo.visible=false;
 const glied=(p,x,y,l,r,m,endm,er)=>{const A=new T.Group();A.position.set(x,y,0);p.add(A);me(new T.CapsuleGeometry(r,l-r,6,14),m,A,0,-l/2,0);const B=new T.Group();B.position.y=-l;A.add(B);me(new T.CapsuleGeometry(r*.94,l-r,6,14),m,B,0,-l/2,0);const e=me(new T.SphereGeometry(er,16,12),endm,B,0,-l,0);return {A,B,e};};
 const arm=[-1,1].map(s=>glied(rumpf,s*.24,.46,.27,.065,mk,mh,.082)),bein=[-1,1].map(s=>glied(huef,s*.1,.02,.29,.078,mb,mf,.1));bein.forEach(q=>q.e.scale.set(.95,.72,1.45));bein.forEach(q=>q.e.position.z=.045);
 const m={G,huef,rumpf,kopf,arm,bein,aug,pup,br,mu,mo,mk,mh,mb,ko,b};
 // Gesicht: f 'froh','ernst','traurig','wild','muede','schreck'; bl Blick [-1..1,-1..1]; t fuer Blinzeln
 m.gesicht=(f,t=0,bl=[0,0])=>{const zu=f==='schlaf'||((t*1.0+m.id*1.37)%3.3)<.11;aug.forEach((q,i)=>{q.scale.y=zu?.1:f==='schreck'||f==='wild'?1.4:f==='muede'?.55:1.1;q.scale.x=f==='schreck'||f==='wild'?1.05:.85;pup[i].visible=!zu;pup[i].position.set((i?1:-1)*.105+bl[0]*.028,.09+bl[1]*.03,.25);const k=f==='wild'?(i?1.15:.6):f==='schreck'?.6:1;pup[i].scale.set(.85*k,1.1*k,.4);});
  br.forEach((q,i)=>{const s=i?1:-1;q.rotation.z=PI/2+s*(f==='traurig'||f==='muede'?-.42:f==='ernst'||f==='wild'?.38:f==='schreck'?-.25:-.08);q.position.y=f==='schreck'?.245:f==='ernst'?.185:.205;});
  mo.visible=f==='schreck'||f==='lach'||f==='gaehn';mo.scale.set(f==='lach'?1.3:1,f==='gaehn'?1.7:1.15,.4);mu.visible=!mo.visible;mu.rotation.z=f==='traurig'||f==='muede'?0:PI;mu.position.y=f==='traurig'||f==='muede'?-.1:-.035;mu.scale.set(1,f==='ernst'||f==='schlaf'?.12:1,1);};m.id=o.id||0;
 // Haltung: a=[[schulterX,schulterZ,ellbogen],[..]] b=[[hueftX,knie],[..]]
 m.pose=(a,b,r=0,k=0,h=.62)=>{a.forEach((q,i)=>{arm[i].A.rotation.set(-q[0],0,(i?1:-1)*(q[1]??.12));arm[i].B.rotation.x=-(q[2]||0);});b.forEach((q,i)=>{bein[i].A.rotation.x=-q[0];bein[i].B.rotation.x=q[1]||0;});rumpf.rotation.x=r;kopf.rotation.x=k;huef.position.y=h;};
 m.farbe=(c2,e=E)=>{for(const q of[mk,mh,mb]){q.color.set(c2);q.emissive.set(c2);q.emissiveIntensity=e;}};
 m.lauf=(t,sp=1,am=.75)=>{const s=Math.sin(t*9*sp)*am;m.pose([[-s*.9,.14,.7],[s*.9,.14,.7]],[[s,Math.max(0,-Math.cos(t*9*sp))*am+.1],[-s,Math.max(0,Math.cos(t*9*sp))*am+.1]],.08,0,.62+.025*Math.abs(Math.cos(t*9*sp)));};
 return m;};
