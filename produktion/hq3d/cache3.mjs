// cache3.mjs <seite?query> <ordner> <teil> <von> – 3D-Bilder einmal fuer alle Sprachen: a0..aN (vor der Loesung), b0.. (danach)
import fs from 'fs';import {start,open,W} from './srv.mjs';const [u,o,t,n,NA,NB]=process.argv.slice(2);const [s,p]=await start();const [b,g]=await open(`http://localhost:${p}/${u}`);fs.mkdirSync(`${W}/${o}`,{recursive:true});
const L=[];for(let i=0;i<=+NA;i++)L.push(['a'+i,i/30]);for(let i=0;i<=+NB;i++)L.push(['b'+i,100+i/30+.001]);let k=0;const t0=Date.now();
for(const [f,x] of L.filter((_,i)=>i%+n===+t)){const z=`${W}/${o}/${f}.jpg`;if(fs.existsSync(z))continue;fs.writeFileSync(z+'.t',Buffer.from(await g.evaluate(x=>roh(x,.94),x),'base64'));fs.renameSync(z+'.t',z);if(++k%20===0)console.log(f,k,((Date.now()-t0)/k|0)+'ms');}
await b.close();s.close();console.log('CACHE_FERTIG');
