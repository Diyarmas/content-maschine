import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {WA} from './Waechter';
import D1 from './w_wa_de.json';import D2 from './w_wa_en.json';import D3 from './w_wa_es.json';import D4 from './w_wa_pt.json';import D5 from './w_wa_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={WA as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('WADE','de',D1,true)}{Cm('WAEN','en',D2,false)}{Cm('WAES','es',D3,true)}{Cm('WAPT','pt',D4,false)}{Cm('WAFR','fr',D5,true)}</>;
registerRoot(R);
