import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {GK} from './Gifts';
import D1 from './w_gk_de.json';import D2 from './w_gk_en.json';import D3 from './w_gk_es.json';import D4 from './w_gk_pt.json';import D5 from './w_gk_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={GK as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('GKDE','de',D1,false)}{Cm('GKEN','en',D2,true)}{Cm('GKES','es',D3,false)}{Cm('GKPT','pt',D4,true)}{Cm('GKFR','fr',D5,false)}</>;
registerRoot(R);
