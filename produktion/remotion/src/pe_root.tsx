import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {PerlaES,PerlaES2} from './Perla';
import S from './w_pe_es.json';
const R:React.FC=()=><><Composition id="PerlaES" component={PerlaES} durationInFrames={Math.ceil((S.duration+1.2)*30)} fps={30} width={1080} height={1920}/><Composition id="PerlaES2" component={PerlaES2} durationInFrames={Math.ceil((S.duration+1.2)*30)} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
