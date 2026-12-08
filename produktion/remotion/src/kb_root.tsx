import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {KB} from './Koenigsberg';
import D1 from './w_kb_de.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const R:React.FC=()=><><Composition id="KBDE" component={KB as any} defaultProps={{lang:'de'}} durationInFrames={D(D1)} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
