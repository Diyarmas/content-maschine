import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {KTZ} from './Katze';
import D1 from './w_ktz_de.json';import D2 from './w_ktz_en.json';import D3 from './w_ktz_es.json';import D4 from './w_ktz_pt.json';import D5 from './w_ktz_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={KTZ as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('KTDE','de',D1,true)}{Cm('KTEN','en',D2,false)}{Cm('KTES','es',D3,true)}{Cm('KTPT','pt',D4,false)}{Cm('KTFR','fr',D5,true)}</>;
registerRoot(R);
