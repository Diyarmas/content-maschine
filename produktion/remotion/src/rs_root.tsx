import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {RS} from './Raeucher';
import D1 from './w_rs_de.json';import D2 from './w_rs_en.json';import D3 from './w_rs_es.json';import D4 from './w_rs_pt.json';import D5 from './w_rs_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={RS as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('RSDE','de',D1,true)}{Cm('RSEN','en',D2,false)}{Cm('RSES','es',D3,true)}{Cm('RSPT','pt',D4,false)}{Cm('RSFR','fr',D5,true)}</>;
registerRoot(R);
