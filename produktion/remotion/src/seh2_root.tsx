import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Seh2DE,Seh2EN,Seh2ES,Seh2PT} from './Seh2';
const C=(id:string,c:any,n:number)=><Composition id={id} component={c} durationInFrames={n} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('Seh2DE',Seh2DE,1958)}{C('Seh2EN',Seh2EN,1830)}{C('Seh2ES',Seh2ES,1800)}{C('Seh2PT',Seh2PT,1663)}</>;
registerRoot(R);
