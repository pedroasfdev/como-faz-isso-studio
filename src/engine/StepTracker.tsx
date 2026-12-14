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
  if (icon === 'shield') {
    return (
      <g stroke={color} strokeWidth={3.2} fill="none" strokeLinejoin="round">
        <path d="M0 -16 L14 -10 V2 C14 10 7 15 0 18 C-7 15 -14 10 -14 2 V-10 Z" />
      </g>
    );
  }
  if (icon === 'brake') {
    return (
      <g stroke={color} strokeWidth={3.2} fill="none" strokeLinecap="round">
        <line x1={-15} y1={-15} x2={-15} y2={15} />
        <line x1={15} y1={-15} x2={15} y2={15} />
        <path d="M-9 -6 L-2 0 L-9 6 M9 -6 L2 0 L9 6" />
      </g>
    );
  }
  if (icon === 'floor') {
    return (
      <g stroke={color} strokeWidth={3.2} fill="none" strokeLinecap="round">
        <circle cx={-10} cy={-4} r={4.5} />
        <line x1={-3} y1={-2} x2={14} y2={-2} />
        <line x1={-16} y1={10} x2={16} y2={10} />
      </g>
    );
  }
  if (icon === 'cable') {
    return (
      <g stroke={color} strokeWidth={3.2} fill="none" strokeLinecap="round">
        <line x1={-6} y1={-16} x2={-6} y2={16} />
        <line x1={6} y1={-16} x2={6} y2={-2} />
        <path d="M3 3 L9 9 M9 3 L3 9" />
      </g>
    );
  }
  if (icon === 'water') {
    return (
      <g stroke={color} strokeWidth={3.2} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 -15 C9 -4 13 3 13 8 C13 14 7 18 0 18 C-7 18 -13 14 -13 8 C-13 3 -9 -4 0 -15 Z" />
      </g>
    );
  }
  if (icon === 'window') {
    return (
      <g stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x={-14} y={-12} width={28} height={24} rx={4} />
        <path d="M-12 10 L-2 0 L6 4 L12 -8" />
      </g>
    );
  }
  if (icon === 'parachute') {
    return (
      <g stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-16 0 A16 14 0 0 1 16 0 Z" />
        <line x1={-12} y1={0} x2={0} y2={14} />
        <line x1={12} y1={0} x2={0} y2={14} />
        <line x1={0} y1={0} x2={0} y2={14} />
      </g>
    );
  }
  if (icon === 'ice') {
    return (
      <g stroke={color} strokeWidth={3} fill="none" strokeLinecap="round">
        <line x1={0} y1={-15} x2={0} y2={15} />
        <line x1={-13} y1={-8} x2={13} y2={8} />
        <line x1={-13} y1={8} x2={13} y2={-8} />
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
