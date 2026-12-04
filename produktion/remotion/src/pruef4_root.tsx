import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Pruef4DE,Pruef4EN,Pruef4ES,Pruef4PT} from './Pruef4';
const C=(id:string,c:any,n:number)=><Composition id={id} component={c} durationInFrames={n} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('Pruef4DE',Pruef4DE,1879)}{C('Pruef4EN',Pruef4EN,1721)}{C('Pruef4ES',Pruef4ES,1833)}{C('Pruef4PT',Pruef4PT,1414)}</>;
registerRoot(R);
