import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {BR} from './Bruecke';
import D1 from './w_br_de.json';import D2 from './w_br_en.json';import D3 from './w_br_es.json';import D4 from './w_br_pt.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any)=><Composition id={id} component={BR as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('BRDE','de',D1)}{Cm('BREN','en',D2)}{Cm('BRES','es',D3)}{Cm('BRPT','pt',D4)}</>;
registerRoot(R);
