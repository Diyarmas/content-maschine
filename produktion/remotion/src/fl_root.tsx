import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {BanderasES} from './Banderas';
import S from './w_fl_es.json';
const R:React.FC=()=><><Composition id="BanderasES" component={BanderasES} durationInFrames={Math.ceil((S.duration+1.2)*30)} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
