import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {SB} from './SplitBrain';
const R:React.FC=()=><><Composition id="SBDE" component={SB as any} defaultProps={{lang:'de'}} durationInFrames={913} fps={30} width={1080} height={1920}/><Composition id="SBEN" component={SB as any} defaultProps={{lang:'en'}} durationInFrames={870} fps={30} width={1080} height={1920}/><Composition id="SBES" component={SB as any} defaultProps={{lang:'es'}} durationInFrames={821} fps={30} width={1080} height={1920}/><Composition id="SBPT" component={SB as any} defaultProps={{lang:'pt'}} durationInFrames={793} fps={30} width={1080} height={1920}/><Composition id="SBFR" component={SB as any} defaultProps={{lang:'fr'}} durationInFrames={738} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
