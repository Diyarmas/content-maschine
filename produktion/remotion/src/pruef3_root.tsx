import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Pruef3DE,Pruef3EN,Pruef3ES,Pruef3PT} from './Pruef3';
const C=(id:string,c:any,n:number)=><Composition id={id} component={c} durationInFrames={n} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('Pruef3DE',Pruef3DE,1961)}{C('Pruef3EN',Pruef3EN,1638)}{C('Pruef3ES',Pruef3ES,1576)}{C('Pruef3PT',Pruef3PT,1416)}</>;
registerRoot(R);
