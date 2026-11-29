"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

const WALL = [[0,-1.25],[0.5,-1.25],[0.58,-1.23],[0.62,-1.18],[0.64,-1.1],[0.72,-0.3],[0.79,0.6],[0.83,1.15]]
  .map(([x, y]) => new THREE.Vector2(x, y));

function Drink({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.5;
  });
  // [bottom radius, top radius, height, centre y, colour]
  const layers: [number, number, number, number, string][] = [
    [0.6, 0.68, 0.9, -0.67, "#4a2413"],
    [0.68, 0.74, 0.8, 0.18, color],
    [0.74, 0.76, 0.25, 0.7, "#f8ead2"],
  ];
  return (
    <group ref={ref}>
      {layers.map(([bottom, top, h, y, c]) => (
        <mesh key={y} position-y={y}>
          <cylinderGeometry args={[top, bottom, h, 64]} /><meshStandardMaterial color={c} roughness={0.35} />
        </mesh>
      ))}
      <mesh position-y={0.82} scale={[0.76, 0.2, 0.76]}>
        <sphereGeometry args={[1, 64, 32]} /><meshStandardMaterial color="#fff3df" roughness={0.7} />
      </mesh>
      <mesh position={[0.25, 0.8, 0]} rotation-z={-0.25}>
        <cylinderGeometry args={[0.07, 0.07, 1.9, 24]} /><meshStandardMaterial color="#f6ead9" roughness={0.4} />
      </mesh>
      <mesh renderOrder={2}>
        <latheGeometry args={[WALL, 96]} />
        <meshPhysicalMaterial color="white" transparent opacity={0.18} roughness={0.02} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position-y={1.15} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.83, 0.025, 16, 96]} /><meshPhysicalMaterial color="white" transparent opacity={0.7} roughness={0.05} />
      </mesh>
    </group>
  );
}

export default function Glass({ color }: { color: string }) {
  return (
    <Canvas camera={{ position: [0, 1.4, 6], fov: 34 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={1.8} />
      <Drink color={color} />
      <Environment resolution={64}>
        <Lightformer position={[-4, 1, 3]} scale={[1, 6, 1]} intensity={3} />
        <Lightformer position={[4, 1, 2]} scale={[0.5, 6, 1]} intensity={2} />
      </Environment>
    </Canvas>
  );
}