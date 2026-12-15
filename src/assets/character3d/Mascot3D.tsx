import React from 'react';

export type Mascot3DPose = 'idle' | 'panic' | 'punching' | 'running' | 'celebrating' | 'thinking';

/**
 * Mascote 3D low-poly estilizado em Three.js (@remotion/three + @react-three/fiber),
 * inspirado no visual viral de @youhadmeatllm e @v0ceanimal — 0 créditos de vídeo IA!
 */
export function Mascot3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  pose = 'idle',
  time = 0,
  shirtColor = '#2f7cf6',
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  pose?: Mascot3DPose;
  time?: number;
  shirtColor?: string;
}) {
  const breathe = Math.sin(time * 4) * 0.04;
  const run = pose === 'running' ? Math.sin(time * 14) : 0;
  const punch = pose === 'punching' ? Math.max(0, Math.sin(time * 12)) : 0;
  const panic = pose === 'panic' ? Math.sin(time * 20) * 0.14 : 0;

  const leftArmRotZ =
    pose === 'panic' || pose === 'celebrating' ? 2.5 + panic : pose === 'running' ? 0.4 + run * 0.8 : 0.3;
  const rightArmRotZ =
    pose === 'panic' || pose === 'celebrating'
      ? -2.5 - panic
      : pose === 'punching'
        ? -1.45
        : pose === 'running'
          ? -0.4 - run * 0.8
          : -0.3;
  const rightArmRotX = pose === 'punching' ? -1.1 - punch * 0.4 : 0;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group position={[0, breathe + Math.abs(run) * 0.12, 0]}>
        {/* Low-poly capsule torso */}
        <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.38, 0.42, 0.92, 8]} />
          <meshStandardMaterial color={shirtColor} flatShading roughness={0.55} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 1.38, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.16, 0.2, 7]} />
          <meshStandardMaterial color="#f8fafc" flatShading roughness={0.5} />
        </mesh>

        {/* Low-poly head (icosahedron for iconic crisp flat-shaded facets!) */}
        <group position={[0, 1.88, 0]} rotation={[0, Math.sin(time * 2.2) * 0.12, panic * 0.5]}>
          <mesh castShadow receiveShadow>
            <icosahedronGeometry args={[0.52, 1]} />
            <meshStandardMaterial color="#ffffff" flatShading roughness={0.45} />
          </mesh>

          {/* Signature low-poly swooped brown hair tuft */}
          <mesh position={[0.02, 0.34, -0.02]} rotation={[0.1, 0, -0.18]} scale={[1.08, 0.62, 1.05]} castShadow>
            <dodecahedronGeometry args={[0.48, 0]} />
            <meshStandardMaterial color="#3b261d" flatShading roughness={0.75} />
          </mesh>
          <mesh position={[0.32, 0.46, 0.08]} rotation={[0, 0, -0.55]} castShadow>
            <coneGeometry args={[0.18, 0.36, 5]} />
            <meshStandardMaterial color="#3b261d" flatShading roughness={0.75} />
          </mesh>

          {/* Expressive 3D eyes */}
          <mesh position={[-0.18, 0.04, 0.46]}>
            <icosahedronGeometry args={[pose === 'panic' ? 0.095 : 0.075, 0]} />
            <meshStandardMaterial color="#111827" flatShading />
          </mesh>
          <mesh position={[0.18, 0.04, 0.46]}>
            <icosahedronGeometry args={[pose === 'panic' ? 0.095 : 0.075, 0]} />
            <meshStandardMaterial color="#111827" flatShading />
          </mesh>

          {/* Eyebrows */}
          <mesh position={[-0.18, 0.19, 0.45]} rotation={[0, 0, pose === 'panic' ? 0.35 : -0.15]}>
            <boxGeometry args={[0.18, 0.045, 0.05]} />
            <meshStandardMaterial color="#111827" flatShading />
          </mesh>
          <mesh position={[0.18, 0.19, 0.45]} rotation={[0, 0, pose === 'panic' ? -0.35 : 0.15]}>
            <boxGeometry args={[0.18, 0.045, 0.05]} />
            <meshStandardMaterial color="#111827" flatShading />
          </mesh>

          {/* Mouth */}
          <mesh position={[0, -0.18, 0.46]} scale={pose === 'panic' ? [1.2, 1.6, 1] : [1.1, 0.55, 1]}>
            <sphereGeometry args={[0.1, 6, 6]} />
            <meshStandardMaterial color="#2b0f1b" flatShading />
          </mesh>
        </group>

        {/* Left arm */}
        <group position={[-0.44, 1.18, 0]} rotation={[0, 0, leftArmRotZ]}>
          <mesh position={[0, -0.34, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.08, 0.68, 6]} />
            <meshStandardMaterial color="#1e293b" flatShading />
          </mesh>
          <mesh position={[0, -0.72, 0]} castShadow>
            <icosahedronGeometry args={[0.12, 0]} />
            <meshStandardMaterial color="#ffffff" flatShading />
          </mesh>
        </group>

        {/* Right arm */}
        <group position={[0.44, 1.18, 0]} rotation={[rightArmRotX, 0, rightArmRotZ]}>
          <mesh position={[0, -0.34, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.08, 0.68, 6]} />
            <meshStandardMaterial color="#1e293b" flatShading />
          </mesh>
          <mesh position={[0, -0.72, 0]} castShadow>
            <icosahedronGeometry args={[0.12, 0]} />
            <meshStandardMaterial color="#ffffff" flatShading />
          </mesh>
        </group>

        {/* Left leg */}
        <group position={[-0.18, 0.42, 0]} rotation={[run * 0.75, 0, 0]}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.09, 0.62, 6]} />
            <meshStandardMaterial color="#1e293b" flatShading />
          </mesh>
          <mesh position={[0, -0.62, 0.08]} castShadow>
            <boxGeometry args={[0.2, 0.12, 0.34]} />
            <meshStandardMaterial color="#0f172a" flatShading />
          </mesh>
        </group>

        {/* Right leg */}
        <group position={[0.18, 0.42, 0]} rotation={[-run * 0.75, 0, 0]}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.09, 0.62, 6]} />
            <meshStandardMaterial color="#1e293b" flatShading />
          </mesh>
          <mesh position={[0, -0.62, 0.08]} castShadow>
            <boxGeometry args={[0.2, 0.12, 0.34]} />
            <meshStandardMaterial color="#0f172a" flatShading />
          </mesh>
        </group>
      </group>
    </group>
  );
}
