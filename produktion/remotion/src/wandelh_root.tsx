import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {WK} from './Wandel';
import HDE from './w_wandel_h_de.json';import HEN from './w_wandel_h_en.json';import HES from './w_wandel_h_es.json';import HPT from './w_wandel_h_pt.json';import HFR from './w_wandel_h_fr.json';
const D=(j:any)=>Math.ceil((j.duration+0.8)*30);
const R:React.FC=()=><>
<Composition id="WHDE" component={()=> <WK lang="hde"/>} durationInFrames={D(HDE)} fps={30} width={1080} height={1920}/>
<Composition id="WHEN" component={()=> <WK lang="hen"/>} durationInFrames={D(HEN)} fps={30} width={1080} height={1920}/>
<Composition id="WHES" component={()=> <WK lang="hes"/>} durationInFrames={D(HES)} fps={30} width={1080} height={1920}/>
<Composition id="WHPT" component={()=> <WK lang="hpt"/>} durationInFrames={D(HPT)} fps={30} width={1080} height={1920}/>
<Composition id="WHFR" component={()=> <WK lang="hfr"/>} durationInFrames={D(HFR)} fps={30} width={1080} height={1920}/>
</>;
registerRoot(R);
