import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {K5} from './Kinder5';
import {VK} from './k5voices';
const R:React.FC=()=><>{Object.keys(VK).map(k=>{const [v,l]=k.split('_');return <Composition key={k} id={`K5${v}${l.toUpperCase()}`} component={K5 as any} defaultProps={{lang:l,v}} durationInFrames={Math.ceil((VK[k].duration+0.8)*30)} fps={30} width={1080} height={1920}/>})}</>;
registerRoot(R);
