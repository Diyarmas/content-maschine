import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {BusES,BusPT,BusFR} from './Bus';
const C=(id:string,c:any,d:number)=><Composition id={id} component={c} durationInFrames={d} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('BusES',BusES,1191)}{C('BusPT',BusPT,998)}{C('BusFR',BusFR,1109)}</>;
registerRoot(R);
