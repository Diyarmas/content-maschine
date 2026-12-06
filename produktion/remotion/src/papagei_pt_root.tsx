import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {PapageiPT} from './PapageiPT';
const R:React.FC=()=><Composition id="PapageiPT" component={PapageiPT} durationInFrames={1583} fps={30} width={1080} height={1920}/>;
registerRoot(R);
