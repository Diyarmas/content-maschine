import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {SB} from './SplitBrain';
import D1 from './w_sb_de.json';import D2 from './w_sb_en.json';import D3 from './w_sb_es.json';import D4 from './w_sb_pt.json';import D5 from './w_sb_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const C=(id:string,lang:string,j:any)=><Composition id={id} component={SB as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('SBDE','de',D1)}{C('SBEN','en',D2)}{C('SBES','es',D3)}{C('SBPT','pt',D4)}{C('SBFR','fr',D5)}</>;
registerRoot(R);
