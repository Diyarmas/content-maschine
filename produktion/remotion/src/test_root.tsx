import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Zahnrad3HQDE,Zahnrad3HQEN,Zahnrad3HQES,Zahnrad3HQPT} from './Zahnrad3HQ';
const C=(id:string,c:any,n:number)=><Composition id={id} component={c} durationInFrames={n} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('Zahnrad3HQDE',Zahnrad3HQDE,1857)}{C('Zahnrad3HQEN',Zahnrad3HQEN,1538)}{C('Zahnrad3HQES',Zahnrad3HQES,1412)}{C('Zahnrad3HQPT',Zahnrad3HQPT,1445)}</>;
registerRoot(R);
