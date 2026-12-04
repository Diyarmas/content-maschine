import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {CharadasPT} from './Charadas';
const R:React.FC=()=><><Composition id="CharadasPT" component={CharadasPT} durationInFrames={1498} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
