import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {AB} from './ABBild';
import D1 from './w_ab_de.json';import D2 from './w_ab_en.json';import D3 from './w_ab_es.json';import D4 from './w_ab_pt.json';import D5 from './w_ab_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any)=><Composition id={id} component={AB as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('ABDE','de',D1)}{Cm('ABEN','en',D2)}{Cm('ABES','es',D3)}{Cm('ABPT','pt',D4)}{Cm('ABFR','fr',D5)}</>;
registerRoot(R);
