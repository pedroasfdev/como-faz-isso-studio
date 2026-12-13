import React from 'react';
import type {StepIconSpec} from '../types';

function MiniIcon({icon, color}: {icon: StepIconSpec['icon']; color: string}) {
  if (icon === 'alert') {
    return (
      <g>
        <polygon points="0,-16 17,13 -17,13" fill="none" stroke={color} strokeWidth={3.5} strokeLinejoin="round" />
        <line x1={0} y1={-6} x2={0} y2={4} stroke={color} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={0} cy={9} r={2} fill={color} />
      </g>
    );
  }
  if (icon === 'radio') {
    return (
      <g stroke={color} strokeWidth={3.2} fill="none" strokeLinecap="round">
        <rect x={-11} y={-4} width={22} height={18} rx={4} />
        <line x1={-6} y1={-4} x2={-6} y2={-16} />
        <path d="M4 -12 Q12 -12 12 -4" />
      </g>
    );
  }
  if (icon === 'radar') {
    return (
      <g stroke={color} strokeWidth={3} fill="none">
        <circle cx={0} cy={0} r={15} />
        <circle cx={0} cy={0} r={7} opacity={0.6} />
        <line x1={0} y1={0} x2={11} y2={-10} strokeLinecap="round" />
      </g>
    );
  }
  if (icon === 'autopilot') {
    return (
      <g stroke={color} strokeWidth={3} fill="none" strokeLinecap="round">
        <rect x={-15} y={-11} width={30} height={22} rx={5} />
        <circle cx={-6} cy={0} r={3.5} fill={color} />
        <line x1={3} y1={-4} x2={10} y2={-4} />
        <line x1={3} y1={4} x2={10} y2={4} />
      </g>
    );
  }
  // landing
  return (
    <g stroke={color} strokeWidth={3.2} fill="none" strokeLinecap="round">
      <path d="M-15 -10 L10 4 M-2 -3 L-10 -14 M-15 14 L15 14" />
    </g>
  );
}

/**
 * Barra gamificada no topo (estilo Roms Animation) que acende cada etapa com check verde.
 */
export function StepTracker({steps, activeIndex}: {steps: StepIconSpec[]; activeIndex: number}) {
  if (!steps.length) return null;
  const gap = 112;
  const startX = 540 - ((steps.length - 1) * gap) / 2;

  return (
    <g transform="translate(0 132)">
      {/* Connector line */}
      <line
        x1={startX}
        y1={0}
        x2={startX + (steps.length - 1) * gap}
        y2={0}
        stroke="#475569"
        strokeWidth={4}
        strokeDasharray="8 8"
      />
      {steps.map((step, idx) => {
        const x = startX + idx * gap;
        const done = idx < activeIndex;
        const active = idx === activeIndex;
        const border = done ? '#4ade80' : active ? '#facc15' : '#475569';
        const fill = done ? '#0d2b1a' : active ? '#2b2208' : '#0f172a';
        const iconColor = done ? '#86efac' : active ? '#fde047' : '#64748b';
        return (
          <g key={step.id} transform={`translate(${x} 0)`}>
            {active && <circle cx={0} cy={0} r={42} fill="#facc15" opacity={0.18} />}
            <circle cx={0} cy={0} r={34} fill={fill} stroke={border} strokeWidth={4} />
            <MiniIcon icon={step.icon} color={iconColor} />
            {done && (
              <g transform="translate(22 20)">
                <circle cx={0} cy={0} r={13} fill="#22c55e" stroke="#0b1220" strokeWidth={3} />
                <path d="M-5 0 L-1 4 L6 -4" fill="none" stroke="#ffffff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}
