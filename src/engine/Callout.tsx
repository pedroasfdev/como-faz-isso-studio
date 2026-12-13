import React from 'react';
import type {CalloutSpec} from '../types';

const COLORS = {
  yellow: '#facc15',
  red: '#ef4444',
  cyan: '#38bdf8',
  lime: '#4ade80',
};

export function Callout({spec, phase, time}: {spec: CalloutSpec; phase: number; time: number}) {
  const color = COLORS[spec.tone ?? 'yellow'];
  const pulse = 1 + 0.14 * Math.sin(time * 8);

  return (
    <g opacity={phase}>
      {/* Animated guide line */}
      <line
        x1={spec.targetX}
        y1={spec.targetY}
        x2={spec.x}
        y2={spec.y}
        stroke={color}
        strokeWidth={4}
        strokeDasharray="10 8"
      />
      {/* Target focus ring */}
      <circle cx={spec.targetX} cy={spec.targetY} r={22 * pulse} fill="none" stroke={color} strokeWidth={4} opacity={0.85} />
      <circle cx={spec.targetX} cy={spec.targetY} r={7} fill={color} />

      {/* Label pill */}
      <g transform={`translate(${spec.x} ${spec.y})`}>
        <rect x={-145} y={-34} width={290} height={spec.sublabel ? 76 : 56} rx={14} fill="#0b1220f0" stroke={color} strokeWidth={3.5} />
        <text x={0} y={-2} fill={color} fontSize={27} fontFamily="StudioTitle, sans-serif" fontWeight="800" textAnchor="middle">
          {spec.label}
        </text>
        {spec.sublabel && (
          <text x={0} y={26} fill="#e2e8f0" fontSize={20} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
            {spec.sublabel}
          </text>
        )}
      </g>
    </g>
  );
}
