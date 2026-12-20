import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {FI2} from './Fisch2';
import D1 from './w_fi2_de.json';import D2 from './w_fi2_en.json';import D3 from './w_fi2_es.json';import D4 from './w_fi2_pt.json';import D5 from './w_fi2_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any)=><Composition id={id} component={FI2 as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('FI2DE','de',D1)}{Cm('FI2EN','en',D2)}{Cm('FI2ES','es',D3)}{Cm('FI2PT','pt',D4)}{Cm('FI2FR','fr',D5)}</>;
registerRoot(R);
