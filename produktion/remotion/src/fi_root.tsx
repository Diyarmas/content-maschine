import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {FI} from './Fisch';
import D1 from './w_fi2_de.json';import D2 from './w_fi2_en.json';import D3 from './w_fi2_es.json';import D4 from './w_fi2_pt.json';import D5 from './w_fi2_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any)=><Composition id={id} component={FI as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('FIDE','de',D1)}{Cm('FIEN','en',D2)}{Cm('FIES','es',D3)}{Cm('FIPT','pt',D4)}{Cm('FIFR','fr',D5)}</>;
registerRoot(R);
