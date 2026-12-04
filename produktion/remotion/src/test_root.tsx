import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Zahnrad3HQDE} from './Zahnrad3HQ';
import {Zahnrad3DE} from './Zahnrad3';
const R:React.FC=()=><><Composition id="Zahnrad3HQDE" component={Zahnrad3HQDE} durationInFrames={1857} fps={30} width={1080} height={1920}/><Composition id="Zahnrad3DE" component={Zahnrad3DE} durationInFrames={1857} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
