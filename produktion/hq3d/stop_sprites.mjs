// Pause-Spiel ohne Werbung: Sportwagen von oben
import fs from 'fs';import {start,open,W} from './srv.mjs';const [s,p]=await start();const [b,g]=await open(`http://localhost:${p}/s4.html`);for(const k of['car','carsil'])fs.writeFileSync(W+`/${k}.png`,Buffer.from((await g.evaluate(k=>car(k==='carsil'),k)).split(',')[1],'base64'));await b.close();s.close();
