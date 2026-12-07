import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {UhrDE,UhrEN,UhrES,UhrPT} from './Uhr';
import D from './w_uhr_de.json';import E_ from './w_uhr_en.json';import S from './w_uhr_es.json';import P from './w_uhr_pt.json';
const F=(j:any)=>Math.ceil((j.duration+0.8)*30);
const C=(id:string,c:any,d:number)=><Composition id={id} component={c} durationInFrames={d} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('UhrDE',UhrDE,F(D))}{C('UhrEN',UhrEN,F(E_))}{C('UhrES',UhrES,F(S))}{C('UhrPT',UhrPT,F(P))}</>;
registerRoot(R);
