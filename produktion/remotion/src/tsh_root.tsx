import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {TSH} from './TShirt';
import D1 from './w_tsh_de.json';import D2 from './w_tsh_en.json';import D3 from './w_tsh_es.json';import D4 from './w_tsh_pt.json';import D5 from './w_tsh_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={TSH as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('TSHDE','de',D1,false)}{Cm('TSHEN','en',D2,true)}{Cm('TSHES','es',D3,false)}{Cm('TSHPT','pt',D4,true)}{Cm('TSHFR','fr',D5,false)}</>;
registerRoot(R);
