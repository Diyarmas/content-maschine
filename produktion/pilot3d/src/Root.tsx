import React from 'react';
import {Composition} from 'remotion';
import {Doors3D} from './Doors3D';
export const Root: React.FC = () => <Composition id="Doors3D" component={Doors3D} durationInFrames={150} fps={30} width={1080} height={1920}/>;
