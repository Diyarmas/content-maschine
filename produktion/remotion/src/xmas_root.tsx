import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {QuizHQ3DE,QuizHQ3EN,QuizHQ3ES,QuizHQ3PT} from './QuizHQ';
const C=(id:string,c:any,d:number)=><Composition key={id} id={id} component={c} durationInFrames={d} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('QuizHQ3DE',QuizHQ3DE,1699)}{C('QuizHQ3EN',QuizHQ3EN,1648)}{C('QuizHQ3ES',QuizHQ3ES,1493)}{C('QuizHQ3PT',QuizHQ3PT,1566)}</>;
registerRoot(R);
