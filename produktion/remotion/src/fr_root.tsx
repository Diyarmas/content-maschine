import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {FR} from './Frosch';
import D1 from './w_fr_de.json';import D2 from './w_fr_en.json';import D3 from './w_fr_es.json';import D4 from './w_fr_pt.json';import D5 from './w_fr_fr.json';
const J:any={de:D1,en:D2,es:D3,pt:D4,fr:D5};
const R:React.FC=()=><>{Object.keys(J).map(l=><Composition key={l} id={'FR'+l.toUpperCase()} component={FR as any} defaultProps={{lang:l}} durationInFrames={Math.ceil((J[l].duration+1.0)*30)} fps={30} width={1080} height={1920}/>)}</>;
registerRoot(R);
