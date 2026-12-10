import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {FL2} from './Fluss2';
import D1 from './w_fl2_de.json';import D2 from './w_fl2_en.json';import D3 from './w_fl2_es.json';import D4 from './w_fl2_pt.json';import D5 from './w_fl2_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={FL2 as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('FLDE','de',D1,true)}{Cm('FLEN','en',D2,false)}{Cm('FLES','es',D3,true)}{Cm('FLPT','pt',D4,false)}{Cm('FLFR','fr',D5,true)}</>;
registerRoot(R);
