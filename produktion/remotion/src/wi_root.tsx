import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {WI} from './Wichtel';
import D1 from './w_wi_de.json';import D2 from './w_wi_en.json';import D3 from './w_wi_es.json';import D4 from './w_wi_pt.json';import D5 from './w_wi_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any)=><Composition id={id} component={WI as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('WIDE','de',D1)}{Cm('WIEN','en',D2)}{Cm('WIES','es',D3)}{Cm('WIPT','pt',D4)}{Cm('WIFR','fr',D5)}</>;
registerRoot(R);
