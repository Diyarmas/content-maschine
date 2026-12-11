import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {KG} from './Kugeln';
import D1 from './w_kg_de.json';import D2 from './w_kg_en.json';import D3 from './w_kg_es.json';import D4 from './w_kg_pt.json';import D5 from './w_kg_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any)=><Composition id={id} component={KG as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('KGDE','de',D1)}{Cm('KGEN','en',D2)}{Cm('KGES','es',D3)}{Cm('KGPT','pt',D4)}{Cm('KGFR','fr',D5)}</>;
registerRoot(R);
