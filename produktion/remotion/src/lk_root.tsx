import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {LK} from './Lichter';
import D1 from './w_lk_de.json';import D2 from './w_lk_en.json';import D3 from './w_lk_es.json';import D4 from './w_lk_pt.json';import D5 from './w_lk_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={LK as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('LKDE','de',D1,false)}{Cm('LKEN','en',D2,true)}{Cm('LKES','es',D3,false)}{Cm('LKPT','pt',D4,true)}{Cm('LKFR','fr',D5,false)}</>;
registerRoot(R);
