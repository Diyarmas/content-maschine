import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {CharadasPT,CharadasDE,CharadasEN,CharadasES} from './Charadas';
const C=(id:string,c:any,n:number)=><Composition id={id} component={c} durationInFrames={n} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('CharadasPT',CharadasPT,1498)}{C('CharadasDE',CharadasDE,1627)}{C('CharadasEN',CharadasEN,1464)}{C('CharadasES',CharadasES,1719)}</>;
registerRoot(R);
