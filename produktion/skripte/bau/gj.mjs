import {sim,pruef,PL} from '/home/claude/content-maschine/produktion/hq3d/nachbau/goldjagd_plan.js';
for(const v of [7,11,13,16]){const p=sim(PL[v].s,PL[v].z);console.log('ref',v,JSON.stringify(pruef(p)));}
const Z=+process.argv[2],S0=+process.argv[3];let R=[];for(let s=S0;s<S0+30;s++){const p=sim(s,Z),q=pruef(p);R.push([q.nah+q.hai*2,s,q.nah,q.hai,Math.round(q.mn),q.nk]);}
R.sort((a,b)=>a[0]-b[0]);console.log(R.slice(0,6).map(x=>x.join(' ')).join('\n'));
