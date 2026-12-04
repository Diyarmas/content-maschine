import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {ParkHQDE,ParkHQEN,ParkHQES,ParkHQPT} from './ParkplatzHQ';
import {QuizHQ2DE,QuizHQ2EN,QuizHQ2ES,QuizHQ2PT} from './QuizHQ';
import {EiHQDE,EiHQEN,EiHQES,EiHQPT} from './EiHQ';
import {Zahnrad3HQDE,Zahnrad3HQEN,Zahnrad3HQES,Zahnrad3HQPT} from './Zahnrad3HQ';
const C=(id:string,c:any,n:number)=><Composition id={id} component={c} durationInFrames={n} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{C('Zahnrad3HQDE',Zahnrad3HQDE,1857)}{C('Zahnrad3HQEN',Zahnrad3HQEN,1538)}{C('Zahnrad3HQES',Zahnrad3HQES,1412)}{C('Zahnrad3HQPT',Zahnrad3HQPT,1445)}{C('ParkHQDE',ParkHQDE,1295)}{C('ParkHQEN',ParkHQEN,1031)}{C('ParkHQES',ParkHQES,1138)}{C('ParkHQPT',ParkHQPT,1061)}{C('QuizHQ2DE',QuizHQ2DE,1514)}{C('QuizHQ2EN',QuizHQ2EN,1473)}{C('QuizHQ2ES',QuizHQ2ES,1424)}{C('QuizHQ2PT',QuizHQ2PT,1186)}{C('EiHQES',EiHQES,1270)}{C('EiHQPT',EiHQPT,1213)}{C('EiHQDE',EiHQDE,1571)}{C('EiHQEN',EiHQEN,1217)}</>;
registerRoot(R);
