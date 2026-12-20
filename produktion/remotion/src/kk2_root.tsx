import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {KK2} from './Kueken2';
import D1 from './w_kk_de.json';import D2 from './w_kk_en.json';import D3 from './w_kk_es.json';import D4 from './w_kk_pt.json';import D5 from './w_kk_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any)=><Composition id={id} component={KK2 as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('KK2DE','de',D1)}{Cm('KK2EN','en',D2)}{Cm('KK2ES','es',D3)}{Cm('KK2PT','pt',D4)}{Cm('KK2FR','fr',D5)}</>;
registerRoot(R);
