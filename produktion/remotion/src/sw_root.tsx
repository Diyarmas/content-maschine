import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {SW} from './Schalter2';
import D1 from './w_sw_de.json';import D2 from './w_sw_en.json';import D3 from './w_sw_es.json';import D4 from './w_sw_pt.json';import D5 from './w_sw_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={SW as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('SWES','es',D3,false)}{Cm('SWPT','pt',D4,true)}{Cm('SWFR','fr',D5,true)}</>;
registerRoot(R);
