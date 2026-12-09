import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {WK} from './Wandel';
import {VW} from './wvvoices';
const R:React.FC=()=><>{Object.keys(VW).map(k=>{const [v,l]=k.split('_');return <Composition key={k} id={`WV${v}${l.toUpperCase()}`} component={WK as any} defaultProps={{lang:v+l}} durationInFrames={Math.ceil((VW[k].duration+0.8)*30)} fps={30} width={1080} height={1920}/>})}</>;
registerRoot(R);
