// loes.mjs <seite> <v>… -> Loesungen (window.LOES) einer Baukasten-Folge
import {start,open} from './srv.mjs';const [pg,...V]=process.argv.slice(2);const [s,p]=await start();for(const v of V){const [b,g]=await open(`http://localhost:${p}/nachbau/${pg}.html?v=${v}&l=de`);console.log(v,JSON.stringify(await g.evaluate(()=>LOES)));await b.close();}s.close();
