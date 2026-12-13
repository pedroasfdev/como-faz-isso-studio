import React from 'react';

const TONES = {
  red: {bg: '#3f0d16', border: '#ef4444', text: '#fecaca', accent: '#f87171'},
  yellow: {bg: '#2b2108', border: '#facc15', text: '#fef9c3', accent: '#fde047'},
  cyan: {bg: '#08253b', border: '#38bdf8', text: '#e0f2fe', accent: '#7dd3fc'},
  lime: {bg: '#0c2918', border: '#4ade80', text: '#dcfce7', accent: '#86efac'},
};

export function InfoBadge({
  kind,
  x = 540,
  y = 560,
  scale = 1,
  phase = 1,
  data = {},
}: {
  kind: 'warning-banner' | 'step-card';
  x?: number;
  y?: number;
  scale?: number;
  phase?: number;
  data?: Record<string, unknown>;
}) {
  const toneKey = (data.tone as keyof typeof TONES) ?? (kind === 'warning-banner' ? 'red' : 'cyan');
  const tone = TONES[toneKey] ?? TONES.cyan;
  const title = String(data.title ?? '');
  const subtitle = String(data.subtitle ?? '');

  return (
    <g
      transform={`translate(${x} ${y + (1 - phase) * 32}) scale(${scale * (0.9 + 0.1 * phase)})`}
      opacity={phase}
    >
      <rect x={-420} y={-78} width={840} height={156} rx={24} fill={tone.bg} stroke={tone.border} strokeWidth={5} />
      {kind === 'warning-banner' && (
        <g transform="translate(-355 0)">
          <polygon points="0,-32 30,24 -30,24" fill={tone.border} />
          <text x={0} y={14} fill="#141824" fontSize={34} fontWeight="900" textAnchor="middle">!</text>
        </g>
      )}
      <text
        x={kind === 'warning-banner' ? -295 : 0}
        y={subtitle ? -10 : 12}
        fill={tone.accent}
        fontSize={44}
        fontFamily="StudioTitle, sans-serif"
        fontWeight="800"
        textAnchor={kind === 'warning-banner' ? 'start' : 'middle'}
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={kind === 'warning-banner' ? -295 : 0}
          y={40}
          fill={tone.text}
          fontSize={23}
          fontFamily="StudioBody, sans-serif"
          fontWeight="700"
          textAnchor={kind === 'warning-banner' ? 'start' : 'middle'}
        >
          {subtitle}
        </text>
      )}
    </g>
  );
}
