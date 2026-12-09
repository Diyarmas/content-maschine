import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {DO} from './Dose';
import D1 from './w_do_de.json';import D2 from './w_do_en.json';import D3 from './w_do_es.json';import D4 from './w_do_pt.json';import D5 from './w_do_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={DO as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('DODE','de',D1,true)}{Cm('DOEN','en',D2,false)}{Cm('DOES','es',D3,true)}{Cm('DOPT','pt',D4,false)}{Cm('DOFR','fr',D5,true)}</>;
registerRoot(R);
