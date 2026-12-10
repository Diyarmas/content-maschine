import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {AN} from './Angeln';
import D1 from './w_an_de.json';import D2 from './w_an_en.json';import D3 from './w_an_es.json';import D4 from './w_an_pt.json';import D5 from './w_an_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={AN as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('ANDE','de',D1,false)}{Cm('ANEN','en',D2,true)}{Cm('ANES','es',D3,false)}{Cm('ANPT','pt',D4,true)}{Cm('ANFR','fr',D5,false)}</>;
registerRoot(R);
