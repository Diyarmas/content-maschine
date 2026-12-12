import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {KM} from './Kammer';
import D1 from './w_kam_de.json';import D2 from './w_kam_en.json';import D3 from './w_kam_es.json';import D4 from './w_kam_pt.json';import D5 from './w_kam_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={KM as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('KAMDE','de',D1,false)}{Cm('KAMEN','en',D2,true)}{Cm('KAMES','es',D3,false)}{Cm('KAMPT','pt',D4,true)}{Cm('KAMFR','fr',D5,false)}</>;
registerRoot(R);
