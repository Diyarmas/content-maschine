import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {KreisDE,KreisEN,KreisES,KreisPT} from './Kreise';
const C=(id:string,c:any,d:number)=><Composition id={id} component={c} durationInFrames={d} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('KreisDE',KreisDE,1021)}{C('KreisEN',KreisEN,739)}{C('KreisES',KreisES,846)}{C('KreisPT',KreisPT,789)}</>;
registerRoot(R);
