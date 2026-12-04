import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Pruef2DE,Pruef2EN,Pruef2ES,Pruef2PT,Pruef2DEcap} from './Pruef2';
const C=(id:string,c:any,n:number)=><Composition id={id} component={c} durationInFrames={n} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('Pruef2DE',Pruef2DE,1830)}{C('Pruef2DEcap',Pruef2DEcap,1830)}{C('Pruef2EN',Pruef2EN,1522)}{C('Pruef2ES',Pruef2ES,1624)}{C('Pruef2PT',Pruef2PT,1380)}</>;
registerRoot(R);
