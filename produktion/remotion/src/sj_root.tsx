import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {SJ} from './Schalt';
import D1 from './w_sj_de.json';import D2 from './w_sj_en.json';import D3 from './w_sj_es.json';import D4 from './w_sj_pt.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={SJ as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('SJDE','de',D1,false)}{Cm('SJEN','en',D2,true)}{Cm('SJES','es',D3,false)}{Cm('SJPT','pt',D4,true)}</>;
registerRoot(R);
