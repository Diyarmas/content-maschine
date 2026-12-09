import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {SB2,VARS} from './SplitBrain2';
import D1 from './w_sb_de.json';import D2 from './w_sb_en.json';import D3 from './w_sb_es.json';import D4 from './w_sb_pt.json';import D5 from './w_sb_fr.json';
const J:any={de:D1,en:D2,es:D3,pt:D4,fr:D5};
const R:React.FC=()=><>{Object.keys(VARS).flatMap(v=>Object.keys(J).map(l=><Composition key={v+l} id={`SB${v}${l.toUpperCase()}`} component={SB2 as any} defaultProps={{lang:l,v}} durationInFrames={Math.ceil((J[l].duration+1.0)*30)} fps={30} width={1080} height={1920}/>))}</>;
registerRoot(R);
