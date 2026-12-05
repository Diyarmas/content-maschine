import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {BP} from './BookPromo';
const R:React.FC=()=><><Composition id="PromoDE" component={BP as any} defaultProps={{lang:'de'}} durationInFrames={759} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
