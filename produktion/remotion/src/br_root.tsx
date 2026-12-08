import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {BR} from './Bruecke';
import D1 from './w_br_de.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any)=><Composition id={id} component={BR as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('BRDE','de',D1)}</>;
registerRoot(R);
