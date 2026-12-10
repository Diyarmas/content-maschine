import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {LE} from './Leiter';
import D1 from './w_le_de.json';import D2 from './w_le_en.json';import D3 from './w_le_es.json';import D4 from './w_le_pt.json';import D5 from './w_le_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={LE as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('LEDE','de',D1,true)}{Cm('LEEN','en',D2,false)}{Cm('LEES','es',D3,true)}{Cm('LEPT','pt',D4,false)}{Cm('LEFR','fr',D5,true)}</>;
registerRoot(R);
