import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Pruef3DE,Pruef3EN,Pruef3ES,Pruef3PT,Pruef3FR} from './Pruef3';
import {Pruef4DE,Pruef4EN,Pruef4ES,Pruef4PT,Pruef4FR} from './Pruef4';
const C=(id:string,c:any,n:number)=><Composition id={id} component={c} durationInFrames={n} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('Pruef3DE',Pruef3DE,1932)}{C('Pruef3EN',Pruef3EN,1699)}{C('Pruef3ES',Pruef3ES,1790)}{C('Pruef3PT',Pruef3PT,1463)}{C('Pruef3FR',Pruef3FR,1476)}{C('Pruef4DE',Pruef4DE,2206)}{C('Pruef4EN',Pruef4EN,1969)}{C('Pruef4ES',Pruef4ES,1799)}{C('Pruef4PT',Pruef4PT,1574)}{C('Pruef4FR',Pruef4FR,1468)}</>;
registerRoot(R);
