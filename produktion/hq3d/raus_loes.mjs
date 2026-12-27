import {start,open} from './srv.mjs';const [s,p]=await start();
for(const w of process.argv[2].split(',')){const [b,g]=await open(`http://localhost:${p}/nachbau/raus.html?v=${w}&l=de`);await g.waitForFunction(()=>window.LOES,{timeout:60000}).catch(()=>0);console.log(w,await g.evaluate(()=>window.LOES+' '+window.INFO));await b.close();}s.close();process.exit(0);
