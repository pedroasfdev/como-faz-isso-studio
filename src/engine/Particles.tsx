import React from 'react';
import type {ParticleKind} from '../types';

export function CharacterParticles({
  particles,
  x,
  y,
  scale = 1,
  time,
}: {
  particles: ParticleKind[];
  x: number;
  y: number;
  scale?: number;
  time: number;
}) {
  const floatY = Math.sin(time * 6) * 8;
  const headTopY = y - 135 * scale;
  const overheadKinds: ParticleKind[] = particles.filter(
    (k) => k === 'exclamation' || k === 'question' || k === 'check',
  );

  return (
    <g>
      {particles.map((kind, idx) => {
        const overheadIdx = overheadKinds.indexOf(kind);
        const offsetX =
          overheadIdx >= 0 ? (overheadIdx - (overheadKinds.length - 1) / 2) * 62 : 0;

        if (kind === 'exclamation') {
          return (
            <text
              key={idx}
              x={x + offsetX}
              y={headTopY - 12 + floatY}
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
              x={x + offsetX}
              y={headTopY - 12 + floatY}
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
            <g
              key={idx}
              transform={`translate(${x + 78 * scale} ${y - 54 * scale})`}
              stroke="#38bdf8"
              strokeWidth={4.5}
              fill="none"
              strokeLinecap="round"
            >
              <path d="M0 -18 Q18 0 0 18" opacity={0.9 - wave * 0.5} />
              <path d="M16 -30 Q42 0 16 30" opacity={0.7 - wave * 0.4} />
              <path d="M34 -42 Q68 0 34 42" opacity={0.5 - wave * 0.3} />
            </g>
          );
        }
        if (kind === 'check') {
          return (
            <g key={idx} transform={`translate(${x + offsetX} ${headTopY - 26 + floatY})`}>
              <circle cx={0} cy={0} r={28} fill="#22c55e" stroke="#141824" strokeWidth={4} />
              <path d="M-12 0 L-3 10 L14 -10" fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        }
        if (kind === 'sweat') {
          const sx = x + 70 * scale;
          const sy = y - 82 * scale + floatY;
          return (
            <path
              key={idx}
              d={`M${sx} ${sy} C${sx - 10} ${sy + 14} ${sx - 10} ${sy + 24} ${sx} ${sy + 24} C${sx + 10} ${sy + 24} ${sx + 10} ${sy + 14} ${sx} ${sy} Z`}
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
