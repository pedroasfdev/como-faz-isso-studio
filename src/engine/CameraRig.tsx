import React from 'react';
import type {CameraPlan} from '../types';

const mix = (a: number, b: number, p: number) => a + (b - a) * p;

export function CameraRig({
  camera,
  progress,
  time,
  children,
}: {
  camera?: CameraPlan;
  progress: number;
  time: number;
  children: React.ReactNode;
}) {
  const scale = mix(camera?.fromScale ?? 1, camera?.toScale ?? 1, progress);
  const tx = mix(camera?.fromX ?? 0, camera?.toX ?? 0, progress);
  const ty = mix(camera?.fromY ?? 0, camera?.toY ?? 0, progress);
  const shakeAmp = camera?.shake ?? 0;
  const sx = shakeAmp ? Math.sin(time * 38) * shakeAmp + Math.cos(time * 23) * (shakeAmp * 0.5) : 0;
  const sy = shakeAmp ? Math.cos(time * 43) * shakeAmp + Math.sin(time * 19) * (shakeAmp * 0.5) : 0;

  return (
    <g
      transform={`translate(${540 + tx + sx} ${960 + ty + sy}) scale(${scale}) translate(-540 -960)`}
    >
      {children}
    </g>
  );
}
