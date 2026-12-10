import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {KZ2} from './Kerzen2';
import D1 from './w_kz2_de.json';import D2 from './w_kz2_en.json';import D3 from './w_kz2_es.json';import D4 from './w_kz2_pt.json';import D5 from './w_kz2_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any,cap:boolean)=><Composition id={id} component={KZ2 as any} defaultProps={{lang,cap}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('KXDE','de',D1,true)}{Cm('KXEN','en',D2,false)}{Cm('KXES','es',D3,true)}{Cm('KXPT','pt',D4,false)}{Cm('KXFR','fr',D5,true)}</>;
registerRoot(R);
