import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {MH} from './Monty';
import D1 from './w_mh_de.json';import D2 from './w_mh_en.json';import D3 from './w_mh_es.json';import D4 from './w_mh_pt.json';import D5 from './w_mh_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={MH as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('MHDE','de',D1,false)}{Cm('MHEN','en',D2,true)}{Cm('MHES','es',D3,false)}{Cm('MHPT','pt',D4,true)}{Cm('MHFR','fr',D5,false)}</>;
registerRoot(R);
