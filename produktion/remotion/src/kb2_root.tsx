import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {KB2} from './KoenigsbergHQ';
import D1 from './w_kb2_de.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const R:React.FC=()=><><Composition id="KB2DE" component={KB2 as any} defaultProps={{lang:'de'}} durationInFrames={D(D1)} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
