import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {GS} from './Geschenk';
import D1 from './w_gs_de.json';import D2 from './w_gs_en.json';import D3 from './w_gs_es.json';import D4 from './w_gs_pt.json';import D5 from './w_gs_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any)=><Composition id={id} component={GS as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('GSDE','de',D1)}{Cm('GSEN','en',D2)}{Cm('GSES','es',D3)}{Cm('GSPT','pt',D4)}{Cm('GSFR','fr',D5)}</>;
registerRoot(R);
