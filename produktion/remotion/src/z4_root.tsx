import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Z4} from './Zahn4';
import {VZ} from './z4voices';
const R:React.FC=()=><>{Object.keys(VZ).map(k=>{const [v,l]=k.split('_');return <Composition key={k} id={`Z4${v}${l.toUpperCase()}`} component={Z4 as any} defaultProps={{lang:l,v}} durationInFrames={Math.ceil((VZ[k].duration+0.8)*30)} fps={30} width={1080} height={1920}/>})}</>;
registerRoot(R);
