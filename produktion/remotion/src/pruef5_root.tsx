import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Pruef5DE,Pruef5EN,Pruef5ES,Pruef5PT} from './Pruef5';
import D1 from './w_p5_de.json';import D2 from './w_p5_en.json';import D3 from './w_p5_es.json';import D4 from './w_p5_pt.json';
const D=(j:any)=>Math.ceil((j.duration+1.2)*30);
const C=(id:string,c:any,j:any)=><Composition id={id} component={c} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('Pruef5DE',Pruef5DE,D1)}{C('Pruef5EN',Pruef5EN,D2)}{C('Pruef5ES',Pruef5ES,D3)}{C('Pruef5PT',Pruef5PT,D4)}</>;
registerRoot(R);
