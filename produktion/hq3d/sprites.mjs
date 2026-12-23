import fs from 'fs';import {start,open,W} from './srv.mjs';
const [th,...ls]=process.argv.slice(2);fs.mkdirSync(W,{recursive:true});const [s,p]=await start();const [b,g]=await open(`http://localhost:${p}/sprites.html`);
const save=(n,d)=>fs.writeFileSync(`${W}/${n}.png`,Buffer.from(d.split(',')[1],'base64'));
if(!fs.existsSync(W+'/chest_13.png'))for(let i=0;i<14;i++)save('chest_'+i,await g.evaluate(([z,o])=>chest(z,o),[560,i/13]));
for(const [n,c] of [['night','#6a6fa8'],['party','#d9a7b8'],['sea','#7fa3bd']])save('ped_'+n,await g.evaluate(a=>ped(...a),[560,c]));
for(const l of ls)for(let k=0;k<12;k++)save(`m_${th}_${l}_${k}`,await g.evaluate(a=>medal(...a),[th,l,k,360]));
await b.close();s.close();
