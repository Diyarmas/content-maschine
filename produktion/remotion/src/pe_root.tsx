import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {PerlaES} from './Perla';
import S from './w_pe_es.json';
const R:React.FC=()=><><Composition id="PerlaES" component={PerlaES} durationInFrames={Math.ceil((S.duration+1.2)*30)} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
