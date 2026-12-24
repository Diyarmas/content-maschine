// Vorlagen 25/26 + Serie: k = Stufe (2^k Murmeln). LT = Landezeit je Stufe
import {Z,NAME,ZX} from '/tiere.js';
const A={K:13,LT:[0,.62,1.45,2.35,3.25,4.15,5.05,5.98,6.98,8.0,9.05,10.05,11.4,12.95],cta:14.6,rw:15.3,re:16.52,D:16.7,h:[1,4.6]},B={K:14,LT:[.3,.75,1.15,1.55,1.95,2.55,3.2,3.85,4.45,5.75,6.95,7.9,8.85,9.75,10.88],cta:10.4,rw:13.5,re:14.2,D:14.3667,h:[.35,4.3],q2:[4.45,7.2]};
export const plan=v=>v==='katze'?{...A,img:'katzef',was:'tier'}:v==='gorilla'?{...B,img:'gorilla',was:'bild'}:{...(v.length%2?A:B),img:v,was:v.length%2&&!v.startsWith('o_')?'tier':'bild'};
export const MV=['katze','gorilla','loewe','panda','frosch','einhorn','pinguin','elefant','krokodil','hahn','eule','tiger','schaf','koala','hund','igel','affe','schwein'];
