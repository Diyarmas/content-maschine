import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {QuizHQ5DE,QuizHQ5EN,QuizHQ5ES,QuizHQ5PT,QuizHQ5FR} from './QuizHQ';
const C=(id:string,c:any,d:number)=><Composition key={id} id={id} component={c} durationInFrames={d} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('QuizHQ5DE',QuizHQ5DE,2038)}{C('QuizHQ5EN',QuizHQ5EN,1536)}{C('QuizHQ5ES',QuizHQ5ES,1533)}{C('QuizHQ5PT',QuizHQ5PT,1461)}{C('QuizHQ5FR',QuizHQ5FR,1204)}</>;
registerRoot(R);
