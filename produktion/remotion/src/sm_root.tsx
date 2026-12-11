import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {SM} from './Schneemann';
import D1 from './w_sm_de.json';import D2 from './w_sm_en.json';import D3 from './w_sm_es.json';import D4 from './w_sm_pt.json';import D5 from './w_sm_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={SM as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('SMDE','de',D1,false)}{Cm('SMEN','en',D2,true)}{Cm('SMES','es',D3,false)}{Cm('SMPT','pt',D4,true)}{Cm('SMFR','fr',D5,false)}</>;
registerRoot(R);
