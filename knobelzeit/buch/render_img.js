const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,src,out,dir]=process.argv;const b=await chromium.launch();const p=await b.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.emulateMedia({media:'print'});await p.goto('file://'+src);await p.waitForFunction(()=>window.__done,null,{timeout:60000});
const files=fs.readdirSync(dir).filter(f=>/^seite\d{3}\.jpg$/.test(f));
const map=Object.fromEntries(files.map(f=>[String(parseInt(f.slice(5,8))),'file://'+dir+'/'+f]));
const r=await p.evaluate(map=>{let n=0,miss=[];document.querySelectorAll('.page').forEach(e=>{const u=map[e.dataset.pn];const im=e.querySelector('.img');if(u&&im){im.innerHTML=`<img src="${u}" style="display:block;width:100%;height:100%;object-fit:cover">`;n++}else if(u)miss.push(e.dataset.pn)});return {n,miss}},map);
await p.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0),null,{timeout:120000});
console.log(JSON.stringify(r));await p.pdf({path:out,preferCSSPageSize:true,printBackground:true});await b.close()})();
