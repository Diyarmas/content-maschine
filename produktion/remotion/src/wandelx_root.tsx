import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {WK} from './Wandel';
const R:React.FC=()=><><Composition id="WXDE" component={WK as any} defaultProps={{lang:'xde'}} durationInFrames={1367} fps={30} width={1080} height={1920}/><Composition id="WXEN" component={WK as any} defaultProps={{lang:'xen'}} durationInFrames={1158} fps={30} width={1080} height={1920}/><Composition id="WXES" component={WK as any} defaultProps={{lang:'xes'}} durationInFrames={1196} fps={30} width={1080} height={1920}/><Composition id="WXPT" component={WK as any} defaultProps={{lang:'xpt'}} durationInFrames={1091} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
