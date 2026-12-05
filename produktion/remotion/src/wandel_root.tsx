import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {WandelDE} from './Wandel';
const R:React.FC=()=><><Composition id="WandelDE" component={WandelDE} durationInFrames={2086} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
