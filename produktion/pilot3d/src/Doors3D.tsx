import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

// Phase-2-Pilot: 2D-Figur (Karte) in einer 3D-Toon-Welt mit Tusche-Kanten.
const toon = (hex: string) => {
  const g = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat);
  g.needsUpdate = true; g.minFilter = g.magFilter = THREE.NearestFilter;
  return new THREE.MeshToonMaterial({color: hex, gradientMap: g});
};
const Inked: React.FC<{geo: THREE.BufferGeometry; color: string; pos: [number, number, number]; rot?: [number, number, number]}> = ({geo, color, pos, rot}) => {
  const edges = useMemo(() => new THREE.EdgesGeometry(geo, 30), [geo]);
  const mat = useMemo(() => toon(color), [color]);
  return <group position={pos} rotation={rot ?? [0, 0, 0]}>
    <mesh geometry={geo} material={mat} castShadow receiveShadow/>
    <lineSegments geometry={edges}><lineBasicMaterial color="#141018"/></lineSegments>
  </group>;
};
const figureTexture = () => {
  const c = document.createElement('canvas'); c.width = 300; c.height = 500; const x = c.getContext('2d')!;
  x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#241726'; x.lineWidth = 9;
  x.fillStyle = '#3c5a99'; x.beginPath(); x.moveTo(110, 200); x.lineTo(190, 200); x.lineTo(200, 360); x.lineTo(100, 360); x.closePath(); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(125, 360); x.lineTo(120, 480); x.moveTo(175, 360); x.lineTo(180, 480); x.moveTo(110, 220); x.lineTo(70, 320); x.moveTo(190, 220); x.lineTo(230, 300); x.stroke();
  x.fillStyle = '#f1c7a3'; x.beginPath(); x.ellipse(150, 130, 62, 70, 0, 0, Math.PI * 2); x.fill(); x.stroke();
  x.fillStyle = '#241726'; x.beginPath(); x.arc(128, 125, 8, 0, 7); x.arc(172, 125, 8, 0, 7); x.fill();
  x.beginPath(); x.ellipse(150, 165, 18, 10, 0, 0, Math.PI * 2); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const door = useMemo(() => new THREE.BoxGeometry(1.4, 2.6, 0.25), []);
  const frame = useMemo(() => new THREE.BoxGeometry(1.8, 3.0, 0.2), []);
  const ground = useMemo(() => new THREE.BoxGeometry(14, 0.2, 14), []);
  const wall = useMemo(() => new THREE.BoxGeometry(9, 4.5, 0.3), []);
  const tex = useMemo(figureTexture, []);
  // Kamera: Gleitfahrt + Creep (smootherstep), leichte Rolle
  const z = interpolate(f, [0, 2.5 * fps, 5 * fps], [9.5, 7.2, 6.6], {extrapolateRight: 'clamp', easing: Easing.bezier(0.45, 0, 0.2, 1)});
  const camX = interpolate(f, [0, 5 * fps], [-1.2, 0.4], {extrapolateRight: 'clamp', easing: Easing.bezier(0.45, 0, 0.2, 1)});
  const bob = Math.sin(f / 6) * 0.03;
  return <>
    <color attach="background" args={['#7fb3e8']}/>
    <fog attach="fog" args={['#bcd6f0', 8, 30]}/>
    <hemisphereLight args={['#dfeeff', '#6a5a8a', 0.9]}/>
    <directionalLight position={[4, 8, 6]} intensity={2.2} color="#ffe2b8" castShadow shadow-mapSize={[1024, 1024]}/>
    <perspectiveCamera position={[camX, 1.6, z]}/>
    <CamRig x={camX} z={z}/>
    <Inked geo={ground} color="#8fbf6a" pos={[0, -0.1, 0]}/>
    <Inked geo={wall} color="#e7c9a0" pos={[0, 2.25, -1.5]}/>
    {[-2.6, 0, 2.6].map((x, i) => <group key={i}>
      <Inked geo={frame} color="#7a4a2c" pos={[x, 1.5, -1.3]}/>
      <Inked geo={door} color={['#e4572e', '#2a9d8f', '#ffc93c'][i]} pos={[x, 1.3, -1.15]}/>
    </group>)}
    <mesh position={[0.2, 1.05 + bob, 1.2]}>
      <planeGeometry args={[1.2, 2.0]}/>
      <meshBasicMaterial map={tex} transparent alphaTest={0.5}/>
    </mesh>
    <mesh position={[0.2, 0.01, 1.25]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.45, 24]}/><meshBasicMaterial color="#000" transparent opacity={0.22}/>
    </mesh>
  </>;
};
import {useThree} from '@react-three/fiber';
const CamRig: React.FC<{x: number; z: number}> = ({x, z}) => {
  const {camera} = useThree();
  camera.position.set(x, 1.7, z); camera.lookAt(0, 1.3, -1); (camera as THREE.PerspectiveCamera).fov = 50; camera.updateProjectionMatrix();
  return null;
};
export const Doors3D: React.FC = () => {
  const {width, height} = useVideoConfig();
  return <ThreeCanvas width={width} height={height} shadows camera={{fov: 50, position: [0, 1.7, 9]}}><Scene/></ThreeCanvas>;
};
