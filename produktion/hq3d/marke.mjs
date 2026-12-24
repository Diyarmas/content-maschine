// marke(url,lang): Markenzeichen (Herr Brandt + Kanalname) als ffmpeg-Overlay; Position je Format aus marke_pos.json. Ohne Eintrag: unveraendert.
import fs from 'fs';const D=new URL('.',import.meta.url).pathname,P=JSON.parse(fs.readFileSync(D+'marke_pos.json'));
export function marke(u,l){const f=(u.match(/nachbau\/(\w+)\.html/)||[])[1],p=P[f],S='scale=out_color_matrix=bt709:out_range=tv';l=l||(u.match(/[?&]l=(\w\w)/)||[])[1]||'de';
 if(!p||process.env.OHNE_MARKE)return{ein:[],map:'0:v',filter:['-vf',S]};
 return{ein:['-i',`${D}marke/${l}_${p[2]}.png`],map:'[v]',filter:['-filter_complex',`[0:v]${S},format=yuv420p[a];[a][2:v]overlay=${p[0]}:${p[1]}:format=auto,format=yuv420p[v]`]};}
