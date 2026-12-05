import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {WandelDE,WK} from './Wandel';
import KDE from './w_wandel_k_de.json';import KEN from './w_wandel_k_en.json';import KES from './w_wandel_k_es.json';import KPT from './w_wandel_k_pt.json';import KFR from './w_wandel_k_fr.json';
const D=(W:any)=>Math.ceil((W.duration+1.2)*30);
const K=[['de',KDE],['en',KEN],['es',KES],['pt',KPT],['fr',KFR]];
const R:React.FC=()=><><Composition id="WandelDE" component={WandelDE} durationInFrames={2086} fps={30} width={1080} height={1920}/>
{K.map(([l,W]:any)=><Composition key={l} id={'WK'+l.toUpperCase()} component={WK as any} defaultProps={{lang:'k'+l}} durationInFrames={D(W)} fps={30} width={1080} height={1920}/>)}</>;
registerRoot(R);
