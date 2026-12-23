import fs from 'fs';import {start,open,W} from './srv.mjs';const [s,p]=await start();const [b,g]=await open(`http://localhost:${p}/change_scenes.html`);
for(const a of process.argv.slice(2)){const [n,m]=a.split(':');const o=await g.evaluate(([n,m])=>make(n,m),[n,m]);for(const k of['A','B']){fs.writeFileSync(`${W}/c_${n}_${m}_${k}.png`,Buffer.from(o[k].split(',')[1],'base64'));delete o[k];}fs.writeFileSync(`${W}/c_${n}_${m}.json`,JSON.stringify(o));console.log(a,JSON.stringify(o));}
await b.close();s.close();
