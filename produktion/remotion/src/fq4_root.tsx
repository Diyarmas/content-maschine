import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {QuizHQ4DE,QuizHQ4EN,QuizHQ4ES,QuizHQ4PT,QuizHQ4FR} from './QuizHQ';
const C=(id:string,c:any,d:number)=><Composition key={id} id={id} component={c} durationInFrames={d} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('QuizHQ4DE',QuizHQ4DE,1300+21)}{C('QuizHQ4EN',QuizHQ4EN,1220+21)}{C('QuizHQ4ES',QuizHQ4ES,1467+21)}{C('QuizHQ4PT',QuizHQ4PT,1327+21)}{C('QuizHQ4FR',QuizHQ4FR,1038+21)}</>;
registerRoot(R);
