import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Pruef8DE,Pruef8EN,Pruef8ES,Pruef8PT} from './Pruef8';
import D from './w_p8_de.json'; import E from './w_p8_en.json'; import S from './w_p8_es.json'; import P from './w_p8_pt.json';
const n=(j:any)=>Math.ceil((j.duration+1.2)*30);
const C=(id:string,c:any,k:number)=><Composition id={id} component={c} durationInFrames={k} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('Pruef8DE',Pruef8DE,n(D))}{C('Pruef8EN',Pruef8EN,n(E))}{C('Pruef8ES',Pruef8ES,n(S))}{C('Pruef8PT',Pruef8PT,n(P))}</>;
registerRoot(R);
