// studio.js: Quizstudio 16:9 (Brandts Raetselshow) – Pult links, grosse Leinwand rechts
import * as T from 'three';import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const KL=+(new URLSearchParams(location.search).get('kl')||1);export const W=Math.round(1920*KL),H=Math.round(1080*KL);const M=o=>new T.MeshPhysicalMaterial(o);
export const makeStudio=(o={})=>{const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:!!o.alpha});r.setPixelRatio(1);r.setSize(W,H);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.06;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 const s=new T.Scene();s.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.34;s.background=new T.Color('#0b0a24');s.fog=new T.Fog('#0b0a24',16,34);
 const add=(g,m,x=0,y=0,z=0,p=s)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q;};const glow=(c,k=2.2)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),toneMapped:true});
 // Boden, glaenzend
 add(new T.CylinderGeometry(15,15,.2,96),M({color:'#1a1050',roughness:.3,metalness:.0,clearcoat:.7,clearcoatRoughness:.18,envMapIntensity:.25}),0,-2.75,0);add(new T.TorusGeometry(8.6,.045,10,160),glow('#7a5cff',2),0,-2.63,-1).rotation.x=Math.PI/2;add(new T.TorusGeometry(5.9,.03,10,160),glow('#2fd3ff',1.6),0,-2.63,-1).rotation.x=Math.PI/2;
 // Rueckwand: gebogene Lamellen mit Lichtkanten
 for(let i=-16;i<=16;i++){const a=i*.085,R=11.5,x=Math.sin(a)*R,z=-Math.cos(a)*R+5.2;const l=add(new RB(.82,9.6,.34,3,.08),M({color:i%2?'#3a2b96':'#2b2078',roughness:.5,clearcoat:.4}),x,1.6,z);l.rotation.y=-a;if(i%2===0){const k=add(new T.BoxGeometry(.05,9.2,.05),glow(i%4?'#8a5cff':'#ff4fa0',1.5),x+Math.cos(a)*.47,1.6,z+.16);k.rotation.y=-a;k.castShadow=false;}}
 // Fragezeichen-Lampen
 const qz=(x,y,z,k,c)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(k);const cu=new T.CatmullRomCurve3([[-.42,.5],[-.36,.86],[0,1.02],[.4,.84],[.4,.46],[.12,.16],[0,-.12],[0,-.32]].map(p=>new T.Vector3(p[0],p[1],0)));const m=M({color:c,emissive:c,emissiveIntensity:.75,roughness:.3,clearcoat:1});add(new T.TubeGeometry(cu,60,.13,18),m,0,0,0,g);for(const u of[0,1])add(new T.SphereGeometry(.13,18,14),m,...cu.getPoint(u).toArray(),g);add(new T.SphereGeometry(.17,24,18),m,0,-.72,0,g);s.add(g);return g;};
 const deko=[qz(-7.3,2.7,-3.2,1.15,'#ffb928'),qz(7.6,3.1,-3.6,1.0,'#ff4f8b'),qz(-1.15,3.35,-5.2,.8,'#29c5ff')];
 // Leinwand
 const LB=7.0,LH=LB*9/16,lw=new T.Group();lw.position.set(2.35,.95,-1.6);lw.rotation.y=o.front?0:-.13;s.add(lw);add(new RB(LB+.5,LH+.5,.34,5,.14),M({color:'#17171f',roughness:.3,metalness:.7,clearcoat:1}),0,0,-.2,lw);add(new RB(LB+.24,LH+.24,.1,4,.05),glow('#ffc02e',1.35),0,0,-.04,lw).castShadow=false;
 const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;const sm=new T.MeshBasicMaterial({map:tex,toneMapped:false});const schirm=add(new T.PlaneGeometry(LB,LH),sm,0,0,.03,lw);schirm.castShadow=schirm.receiveShadow=false;
 for(const e of[-1,1])add(new T.CylinderGeometry(.12,.16,1.4,24),M({color:'#2b2b36',metalness:.8,roughness:.3}),e*2.4,-LH/2-.8,-.3,lw);
 // Pult
 const pult=new T.Group();pult.position.set(-3.55,-1.62,1.35);pult.rotation.y=.12;s.add(pult);const pk=add(new T.CylinderGeometry(1.75,1.45,2.0,72,1,false),M({color:'#2b1e78',roughness:.34,clearcoat:.8,clearcoatRoughness:.2}),0,-.1,0,pult);pk.scale.z=.55;const pl=add(new T.CylinderGeometry(2.0,1.95,.16,72),M({color:'#f3ead8',roughness:.2,clearcoat:1}),0,.96,0,pult);pl.scale.z=.6;const kt=add(new T.TorusGeometry(1.97,.05,12,96),glow('#ffc02e',1.6),0,.86,0,pult);kt.rotation.x=Math.PI/2;kt.scale.y=.6;const pz=qz(0,0,0,.62,'#ffc02e');s.remove(pz);pult.add(pz);pz.position.set(0,-.2,.98);
 // Licht
 const spot=(c,k,x,y,z,tx,ty,tz,w=.5,sh=0)=>{const l=new T.SpotLight(c,k,34,w,.75,1.6);l.position.set(x,y,z);l.target.position.set(tx,ty,tz);if(sh){l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.bias=-.0005;l.shadow.radius=7;}s.add(l,l.target);return l;};
 spot('#fff0dc',120,-6.5,6.5,8.5,-3.5,.6,0,.42,1);spot('#8fb4ff',95,1,5,-3,-3.6,1,0,.6);spot('#a06bff',150,5,8,7,2,1.5,-6,.8);spot('#6b7bff',150,-4,8,8,-5,2,-6,.7);spot('#ff6fb0',70,-10,3,3,-3.6,.6,0,.6);const vl=new T.PointLight('#fff',10,9);vl.position.set(1.2,.8,1.8);s.add(vl);
 // Lichtkegel
 for(const [x,c,ro]of[[-5.6,'#8a6cff',.22],[-1.9,'#4fd0ff',-.12],[4.8,'#ff6fb0',-.2]]){const k=new T.Mesh(new T.ConeGeometry(1.7,9,48,1,true),new T.ShaderMaterial({transparent:true,depthWrite:false,side:2,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color(c)}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 c;varying vec2 u;void main(){float a=pow(u.y,1.6)*.16;gl_FragColor=vec4(c*a,a);}'}));k.position.set(x,3.4,-4.2);k.rotation.z=ro;s.add(k);}
 const cam=new T.PerspectiveCamera(33,W/H,.1,80);
 return {r,s,cam,cv,tex,lw,schirm,LB,LH,pult,deko,vl};};
// Kamerafahrten: 0 = Totale, 1 = nah am Moderator, 2 = Leinwand fuellt fast das Bild
export const KAM=[[[0,.95,13.2],[-.25,.45,0]],[[-2.55,1.15,7.9],[-3.35,.72,0]],[[2.05,.95,6.3],[2.3,.95,-1.6]]];
export const kamera=(c,a,b,u)=>{u=Math.max(0,Math.min(1,u));u=u*u*(3-2*u);const q=(k)=>new T.Vector3(...KAM[a][k]).lerp(new T.Vector3(...KAM[b][k]),u);c.position.copy(q(0));c.lookAt(q(1));};
