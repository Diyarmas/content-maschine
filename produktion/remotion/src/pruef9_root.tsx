import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Pruef9ES} from './Pruef9';
import S from './w_p9_es.json';
const n=(j:any)=>Math.ceil((j.duration+1.2)*30);
const R:React.FC=()=><><Composition id="Pruef9ES" component={Pruef9ES} durationInFrames={n(S)} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
