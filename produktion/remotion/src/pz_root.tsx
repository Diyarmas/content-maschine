import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {PZ} from './Plaetzchen';
import D1 from './w_pz_de.json';import D2 from './w_pz_en.json';import D3 from './w_pz_es.json';import D4 from './w_pz_pt.json';import D5 from './w_pz_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any)=><Composition id={id} component={PZ as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('PZDE','de',D1)}{Cm('PZEN','en',D2)}{Cm('PZES','es',D3)}{Cm('PZPT','pt',D4)}{Cm('PZFR','fr',D5)}</>;
registerRoot(R);
