import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {SeilDE,SeilEN,SeilES,SeilPT} from './Seil';
const C=(id:string,c:any,n:number)=><Composition id={id} component={c} durationInFrames={n} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('SeilDE',SeilDE,1671)}{C('SeilEN',SeilEN,1446)}{C('SeilES',SeilES,1270)}{C('SeilPT',SeilPT,1223)}</>;
registerRoot(R);
