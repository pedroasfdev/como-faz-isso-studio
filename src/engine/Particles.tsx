import React from 'react';
import type {ParticleKind} from '../types';

export function CharacterParticles({
  particles,
  x,
  y,
  time,
}: {
  particles: ParticleKind[];
  x: number;
  y: number;
  time: number;
}) {
  const floatY = Math.sin(time * 6) * 8;

  return (
    <g transform={`translate(${x} ${y - 135})`}>
      {particles.map((kind, idx) => {
        const offsetX = (idx - (particles.length - 1) / 2) * 58;
        if (kind === 'exclamation') {
          return (
            <text
              key={idx}
              x={offsetX}
              y={floatY}
              fill="#ef4444"
              stroke="#141824"
              strokeWidth={4}
              paintOrder="stroke"
              fontSize={74}
              fontFamily="StudioTitle, sans-serif"
              fontWeight="900"
              textAnchor="middle"
            >
              !
            </text>
          );
        }
        if (kind === 'question') {
          return (
            <text
              key={idx}
              x={offsetX}
              y={floatY}
              fill="#facc15"
              stroke="#141824"
              strokeWidth={4}
              paintOrder="stroke"
              fontSize={74}
              fontFamily="StudioTitle, sans-serif"
              fontWeight="900"
              textAnchor="middle"
            >
              ?
            </text>
          );
        }
        if (kind === 'radio-waves') {
          const wave = (time * 3) % 1;
          return (
            <g key={idx} transform={`translate(${offsetX + 55} 40)`} stroke="#38bdf8" strokeWidth={4.5} fill="none" strokeLinecap="round">
              <path d="M0 -18 Q18 0 0 18" opacity={0.9 - wave * 0.5} />
              <path d="M16 -30 Q42 0 16 30" opacity={0.7 - wave * 0.4} />
              <path d="M34 -42 Q68 0 34 42" opacity={0.5 - wave * 0.3} />
            </g>
          );
        }
        if (kind === 'check') {
          return (
            <g key={idx} transform={`translate(${offsetX} ${floatY - 12})`}>
              <circle cx={0} cy={0} r={28} fill="#22c55e" stroke="#141824" strokeWidth={4} />
              <path d="M-12 0 L-3 10 L14 -10" fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        }
        if (kind === 'sweat') {
          return (
            <path
              key={idx}
              d={`M${offsetX + 58} ${24 + floatY} C${offsetX + 48} ${38 + floatY} ${offsetX + 48} ${48 + floatY} ${offsetX + 58} ${48 + floatY} C${offsetX + 68} ${48 + floatY} ${offsetX + 68} ${38 + floatY} ${offsetX + 58} ${24 + floatY} Z`}
              fill="#60d5ff"
              stroke="#141824"
              strokeWidth={3}
            />
          );
        }
        return null;
      })}
    </g>
  );
}
