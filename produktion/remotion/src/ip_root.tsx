import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {IP as PR} from './ImgProblem';
import D1 from './w_pr_de.json';import D2 from './w_pr_en.json';import D3 from './w_pr_es.json';import D4 from './w_pr_pt.json';import D5 from './w_pr_fr.json';
const D=(j:any)=>Math.ceil((j.duration+1.0)*30);
const Cm=(id:string,lang:string,j:any)=><Composition id={id} component={PR as any} defaultProps={{lang}} durationInFrames={D(j)} fps={30} width={1080} height={1920}/>;
const R:React.FC=()=><>{Cm('PRDE','de',D1)}{Cm('PREN','en',D2)}{Cm('PRES','es',D3)}{Cm('PRPT','pt',D4)}{Cm('PRFR','fr',D5)}</>;
registerRoot(R);
