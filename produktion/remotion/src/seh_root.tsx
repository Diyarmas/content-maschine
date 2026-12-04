import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {SehDE,SehEN,SehES,SehPT} from './Seh';
const C=(id:string,c:any,n:number)=><Composition id={id} component={c} durationInFrames={n} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('SehDE',SehDE,1793)}{C('SehEN',SehEN,1790)}{C('SehES',SehES,1770)}{C('SehPT',SehPT,1799)}</>;
registerRoot(R);
