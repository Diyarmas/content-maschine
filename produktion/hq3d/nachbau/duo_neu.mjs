// neue Flaechenduelle: Themen + Laufsuche (kuerzer als Staffel 1: 48-64 s, mehrere Fuehrungswechsel). node duo_neu.mjs
import fs from 'fs';import {TH} from './duo_themen.js';import {EXTRA} from './duo_runs.js';import {sim,LEN} from './duo_sim.js';
const mix=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
const lum=h=>[1,3,5].reduce((s,i,j)=>s+parseInt(h.slice(i,i+2),16)*[.3,.59,.11][j],0);
const T={
suesssalzig:['#ff9ecb','#e8b45a','#7a1fa0','#3a2412',[['SÜSS','SALZIG'],['SWEET','SALTY'],['DULCE','SALADO'],['DOCE','SALGADO'],['SUCRÉ','SALÉ']],2],
kaffeetee:['#6b3f24','#8fbf4a','#ffd98a','#ffffff',[['KAFFEE','TEE'],['COFFEE','TEA'],['CAFÉ','TÉ'],['CAFÉ','CHÁ'],['CAFÉ','THÉ']],1],
sonnemond:['#ffb21f','#4a4f9e','#d8301f','#fff3c0',[['SONNE','MOND'],['SUN','MOON'],['SOL','LUNA'],['SOL','LUA'],['SOLEIL','LUNE']],4],
feuereis:['#ff5a1f','#a8e6ff','#fff04a','#1f5fd0',[['FEUER','EIS'],['FIRE','ICE'],['FUEGO','HIELO'],['FOGO','GELO'],['FEU','GLACE']],3],
stadtland:['#8c93a8','#7cc24a','#ffe04a','#7a2f14',[['STADT','LAND'],['CITY','COUNTRY'],['CIUDAD','CAMPO'],['CIDADE','CAMPO'],['VILLE','CAMPAGNE']],0],
meerberge:['#23a6c8','#9a7a5a','#ffe9b0','#f4f8ff',[['MEER','BERGE'],['SEA','MOUNTAINS'],['MAR','MONTAÑA'],['MAR','MONTANHA'],['MER','MONTAGNE']],2],
pommesnudeln:['#ffd23a','#e8683a','#c81e1e','#fff6d8',[['POMMES','NUDELN'],['FRIES','PASTA'],['PATATAS','PASTA'],['BATATAS','MASSA'],['FRITES','PÂTES']],1],
hexefee:['#5a2f8a','#ffb0e0','#7dff5a','#2fb8d8',[['HEXE','FEE'],['WITCH','FAIRY'],['BRUJA','HADA'],['BRUXA','FADA'],['SORCIÈRE','FÉE']],4],
zuckerchili:['#f6e6f0','#d8221f','#ff5fa8','#5cff4a',[['ZUCKER','CHILI'],['SUGAR','CHILI'],['AZÚCAR','CHILE'],['AÇÚCAR','CHILI'],['SUCRE','PIMENT']],3],
loewebaer:['#f0b040','#5a4030','#a8301a','#8fe0ff',[['LÖWE','BÄR'],['LION','BEAR'],['LEÓN','OSO'],['LEÃO','URSO'],['LION','OURS']],0],
mauselefant:['#c8b8b0','#5a7fa8','#ff4a7a','#ffe04a',[['MAUS','ELEFANT'],['MOUSE','ELEPHANT'],['RATÓN','ELEFANTE'],['RATO','ELEFANTE'],['SOURIS','ÉLÉPHANT']],2],
montagfreitag:['#5a6478','#ff7ab0','#c8f0ff','#ffee3a',[['MONTAG','FREITAG'],['MONDAY','FRIDAY'],['LUNES','VIERNES'],['SEGUNDA','SEXTA'],['LUNDI','VENDREDI']],1],
erdemars:['#2f9e6a','#d8603a','#2f5fff','#ffe0b0',[['ERDE','MARS'],['EARTH','MARS'],['TIERRA','MARTE'],['TERRA','MARTE'],['TERRE','MARS']],4],
donutkeks:['#ff8fc0','#c08a4a','#4ad8ff','#3a1f12',[['DONUT','KEKS'],['DONUT','COOKIE'],['DONA','GALLETA'],['DONUT','BOLACHA'],['DONUT','BISCUIT']],3],
sofasport:['#a86a9a','#3ac88a','#ffe8b0','#ff3a2a',[['SOFA','SPORT'],['COUCH','GYM'],['SOFÁ','DEPORTE'],['SOFÁ','DESPORTO'],['CANAPÉ','SPORT']],0],
rosalila:['#ff9ad8','#7a4ad0','#ffffff','#b8ff4a',[['ROSA','LILA'],['PINK','PURPLE'],['ROSA','MORADO'],['ROSA','ROXO'],['ROSE','VIOLET']],2]};
let s=Number(process.argv[2]||77);const R=()=>(s=(s*48271)%2147483647)/2147483647;const K=Object.keys(LEN);const wins=[0,0];let i=0;
for(const [k,[a,b,c,d,nn,mu]] of Object.entries(T)){if(EXTRA[k]){i++;continue;}
 let best=null;const want=i%2===0?R()<.5?0:1:wins[0]>wins[1]?1:0;for(let n=0;n<900;n++){let bag=[],t=3+R();const sc=[];let team=R()<.5?0:1;while(t<72){if(!bag.length)bag=[...K].sort(()=>R()-.5);sc.push([+t.toFixed(1),team,bag.pop()]);team=R()<.72?1-team:team;t+=2.9+R()*1.9;}
  const Q={sp:22+R()*4,gi:2.6+R()*.5,gh:1.1+R()*.6,br:.2+R()*.25,ho:7+R()*4,wr:1.1+R()*.3,st:Math.floor(R()*6),sc},seed=1+Math.floor(R()*2e9),r=sim(seed,false,Q);if(!r.win||r.win.at<47||r.win.at>64||r.win.t!==want)continue;
  const sh=r.FR.slice(0,Math.round(r.win.at*30));let ch=0,l=null,mx=0,late=0;const y=x=>Array.isArray(x)?x[x.length-1]:x;sh.forEach((q,j)=>{const v=y(q);if(Math.abs(v-.5)<.03)return;const w=v>.5;if(l!==null&&w!==l){ch++;late=j/sh.length;}l=w;});
  const sc2=Math.min(ch,4)+(late>.45&&late<.85?2:0);if(!best||sc2>best[0])best=[sc2,seed,Q,r.win,ch,late];if(sc2>=6)break;}
 if(!best){console.log(k,'nichts');continue;}EXTRA[k]=[best[1],best[2]];wins[best[3].t]++;i++;const bg=mix(mix(a,b,.5),'#000000',.62);
 TH[k]={f:[a,b],b:[c,d],nn,bg:[bg,mix(bg,'#000000',.66)],e:[mix(a,'#000000',.16),mix(b,'#ffffff',.14)],tx:[lum(a)>125?'#2a1a12':'#fff',lum(b)>125?'#2a1a12':'#fff'],mu};
 console.log(k,'Sieger',nn[0][best[3].t],best[3].at.toFixed(1)+'s','Wechsel',best[4],'letzter bei',best[5].toFixed(2));}
const head=f=>fs.readFileSync(f,'utf8').split('\n').filter(l=>l.startsWith('//')).join('\n');
const h1=head('duo_themen.js');fs.writeFileSync('duo_themen.js',h1+'\nexport const TH={'+Object.entries(TH).map(([k,v])=>JSON.stringify(k)+': '+JSON.stringify(v)).join(',\n')+'};\n');fs.writeFileSync('duo_runs.js','export const EXTRA='+JSON.stringify(EXTRA)+';\n');
