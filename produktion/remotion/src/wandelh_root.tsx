import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {WK} from './Wandel';
const R:React.FC=()=><><Composition id="WHDE" component={()=> <WK lang="hde"/>} durationInFrames={1395} fps={30} width={1080} height={1920}/><Composition id="WHEN" component={()=> <WK lang="hen"/>} durationInFrames={1219} fps={30} width={1080} height={1920}/><Composition id="WHES" component={()=> <WK lang="hes"/>} durationInFrames={1207} fps={30} width={1080} height={1920}/><Composition id="WHPT" component={()=> <WK lang="hpt"/>} durationInFrames={1053} fps={30} width={1080} height={1920}/><Composition id="WHFR" component={()=> <WK lang="hfr"/>} durationInFrames={1171} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
