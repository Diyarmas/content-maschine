import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {HF} from './Hafen';
import D1 from './w_hf_de.json';import D2 from './w_hf_en.json';import D3 from './w_hf_es.json';import D4 from './w_hf_pt.json';import D5 from './w_hf_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={HF as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('HFDE','de',D1,false)}{Cm('HFEN','en',D2,true)}{Cm('HFES','es',D3,false)}{Cm('HFPT','pt',D4,true)}{Cm('HFFR','fr',D5,false)}</>;
registerRoot(R);
