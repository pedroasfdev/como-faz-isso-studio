import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Mascot3D} from './Mascot3D';

function LowPolyPine({position, scale = 1}: {position: [number, number, number]; scale?: number}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.22, 1, 6]} />
        <meshStandardMaterial color="#4e342e" flatShading />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow>
        <coneGeometry args={[0.95, 1.8, 6]} />
        <meshStandardMaterial color="#14532d" flatShading />
      </mesh>
      <mesh position={[0, 2.4, 0]} castShadow>
        <coneGeometry args={[0.72, 1.4, 6]} />
        <meshStandardMaterial color="#166534" flatShading />
      </mesh>
    </group>
  );
}

/**
 * Cena de validação 3D low-poly (@remotion/three + Three.js) no estúdio Como Faz Isso.
 */
export function Studio3DPreview() {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const camX = Math.sin(t * 0.9) * 1.1;

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0b1c36 0%, #1d4e78 60%, #38bdf8 100%)'}}>
      <ThreeCanvas
        width={1080}
        height={1920}
        camera={{position: [camX, 1.35, 8.8], fov: 38}}
        shadows
      >
        <ambientLight intensity={0.65} color="#dbeafe" />
        <directionalLight position={[4, 7, 5]} intensity={1.85} color="#fff7ed" castShadow />
        <directionalLight position={[-4, 3, -3]} intensity={0.75} color="#38bdf8" />

        {/* Low-poly ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.55, 0]} receiveShadow>
          <planeGeometry args={[28, 28, 12, 12]} />
          <meshStandardMaterial color="#1f6f4a" flatShading roughness={0.85} />
        </mesh>

        {/* Background low-poly pine trees */}
        <LowPolyPine position={[-2.2, -0.55, -2.8]} scale={1.15} />
        <LowPolyPine position={[-0.9, -0.55, -4.4]} scale={1.45} />
        <LowPolyPine position={[2.0, -0.55, -3.1]} scale={1.25} />
        <LowPolyPine position={[3.0, -0.55, -4.8]} scale={1.55} />

        {/* Our signature mascot in flat-shaded 3D low-poly! */}
        <Mascot3D position={[0, -0.35, 0.2]} rotation={[0, Math.sin(t * 1.4) * 0.25, 0]} scale={1.05} pose="celebrating" time={t} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
}
