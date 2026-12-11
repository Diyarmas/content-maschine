import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Pruef6DE,Pruef6EN,Pruef6ES,Pruef6PT} from './Pruef6';
import D1 from './w_p6_de.json';import D2 from './w_p6_en.json';import D3 from './w_p6_es.json';import D4 from './w_p6_pt.json';
const D=(j:any)=>Math.ceil((j.duration+1.2)*30);
const C=(id:string,c:any,j:any)=><Composition id={id} component={c} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('Pruef6DE',Pruef6DE,D1)}{C('Pruef6EN',Pruef6EN,D2)}{C('Pruef6ES',Pruef6ES,D3)}{C('Pruef6PT',Pruef6PT,D4)}</>;
registerRoot(R);
