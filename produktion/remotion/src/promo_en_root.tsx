import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {BP} from './BookPromo';
import W from './w_promo_en.json';
const R:React.FC=()=><><Composition id="PromoEN" component={BP as any} defaultProps={{lang:'en'}} durationInFrames={Math.ceil(((W as any).duration+1.2)*30)} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
