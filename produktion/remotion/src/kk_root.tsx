import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {KK} from './Kueken';
import D1 from './w_kk_de.json';import D2 from './w_kk_en.json';import D3 from './w_kk_es.json';import D4 from './w_kk_pt.json';import D5 from './w_kk_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any)=><Composition id={id} component={KK as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('KKDE','de',D1)}{Cm('KKEN','en',D2)}{Cm('KKES','es',D3)}{Cm('KKPT','pt',D4)}{Cm('KKFR','fr',D5)}</>;
registerRoot(R);
