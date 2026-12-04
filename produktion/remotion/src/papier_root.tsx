import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {PapierDE,PapierEN,PapierES,PapierPT} from './Papier';
const C=(id:string,c:any,n:number)=><Composition id={id} component={c} durationInFrames={n} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('PapierDE',PapierDE,1629)}{C('PapierEN',PapierEN,1294)}{C('PapierES',PapierES,1161)}{C('PapierPT',PapierPT,1243)}</>;
registerRoot(R);
