import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {AlibiPT} from './AlibiPT';
import P from './w_alibi_pt.json';
const R:React.FC=()=><Composition id="AlibiPT" component={AlibiPT} durationInFrames={Math.ceil(((P as any).duration+1.0)*30)} fps={30} width={1080} height={1920}/>;
registerRoot(R);
