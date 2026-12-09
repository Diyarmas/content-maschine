import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {GL2} from './Glas2';
import {VJ} from './g2voices';
const R:React.FC=()=><>{Object.keys(VJ).map(k=>{const [v,l]=k.split('_');return <Composition key={k} id={`G2${v}${l.toUpperCase()}`} component={GL2 as any} defaultProps={{lang:l,v}} durationInFrames={Math.ceil((VJ[k].duration+0.8)*30)} fps={30} width={1080} height={1920}/>})}</>;
registerRoot(R);
