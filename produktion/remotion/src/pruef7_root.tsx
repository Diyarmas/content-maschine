import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Pruef7DEp2,Pruef7DE,Pruef7EN,Pruef7ES,Pruef7PT} from './Pruef7';
import D1 from './w_p7_de.json';import D2 from './w_p7_en.json';import D3 from './w_p7_es.json';import D4 from './w_p7_pt.json';
const D=(j:any)=>Math.ceil((j.duration+1.2)*30);
const C=(id:string,c:any,j:any)=><Composition id={id} component={c} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('Pruef7DE',Pruef7DE,D1)}{C('Pruef7DEp2',Pruef7DEp2,D1)}{C('Pruef7EN',Pruef7EN,D2)}{C('Pruef7ES',Pruef7ES,D3)}{C('Pruef7PT',Pruef7PT,D4)}</>;
registerRoot(R);
