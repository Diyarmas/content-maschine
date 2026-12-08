import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {FI} from './Fisch';
import D1 from './w_fi_de.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const R:React.FC=()=><><Composition id="FIDE" component={FI as any} defaultProps={{lang:'de'}} durationInFrames={D(D1)} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
