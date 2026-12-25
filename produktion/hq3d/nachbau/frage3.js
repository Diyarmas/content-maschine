// frage3.js: Laden der Kurz-Fangfragen fuer 3D-Szenen
import {l} from '/nachbau/t.js';export const lade=async k=>{const q=(await(await fetch('/nachbau/fang.json')).json()).Q[k].t[l];return{S:[q[0],q[0],q[1]],Z:await(await fetch(`/w/gesch_f_${k}_${l}.json`)).json()};};
