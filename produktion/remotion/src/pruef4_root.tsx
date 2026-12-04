import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Pruef4DE,Pruef4EN,Pruef4ES,Pruef4PT} from './Pruef4';
const C=(id:string,c:any,n:number)=><Composition id={id} component={c} durationInFrames={n} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('Pruef4DE',Pruef4DE,2078)}{C('Pruef4EN',Pruef4EN,1838)}{C('Pruef4ES',Pruef4ES,1688)}{C('Pruef4PT',Pruef4PT,1660)}</>;
registerRoot(R);
