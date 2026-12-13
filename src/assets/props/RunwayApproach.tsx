import React from 'react';

export function RunwayApproach({
  x = 540,
  y = 760,
  scale = 1,
  phase = 1,
  time,
}: {
  x?: number;
  y?: number;
  scale?: number;
  phase?: number;
  time: number;
}) {
  // Smooth continuous descent along ILS glideslope
  const glide = Math.min(1, phase);
  const planeX = -270 + glide * 430;
  const planeY = -125 + glide * 195;
  const pitch = glide > 0.85 ? -4 : 8;
  const brakeGlow = glide > 0.88 ? 0.5 + 0.5 * Math.sin(time * 16) : 0;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-370} y={-195} width={740} height={390} rx={28} fill="#081226" stroke="#38bdf8" strokeWidth={4} />
      <text x={-330} y={-148} fill="#93c5fd" fontSize={24} fontFamily="monospace" fontWeight="700">
        SISTEMA ILS · AUTOLAND
      </text>

      {/* ILS radio glideslope cone from runway */}
      <polygon points="180,95 -320,-150 -320,-45" fill="#22c55e" opacity={0.14} />
      <line x1={-320} y1={-98} x2={180} y2={95} stroke="#4ade80" strokeWidth={4} strokeDasharray="12 10" />

      {/* Runway strip */}
      <rect x={110} y={96} width={230} height={18} rx={4} fill="#475569" />
      <line x1={125} y1={105} x2={325} y2={105} stroke="#f8fafc" strokeWidth={3} strokeDasharray="16 12" />
      <text x={225} y={146} fill="#e2e8f0" fontSize={22} fontFamily="monospace" fontWeight="700" textAnchor="middle">
        PISTA · AUTOBRAKE
      </text>

      {/* Descending commercial airliner silhouette */}
      <g transform={`translate(${planeX} ${planeY}) rotate(${pitch})`}>
        {/* Fuselage */}
        <path d="M-58 0 C-58 -14 38 -14 58 0 C40 12 -38 12 -58 0 Z" fill="#f8fafc" stroke="#141824" strokeWidth={3} />
        {/* Tail fin */}
        <polygon points="-50,-4 -66,-36 -38,-36 -24,-6" fill="#2f7cf6" stroke="#141824" strokeWidth={3} />
        {/* Wing */}
        <polygon points="-12,4 22,4 -4,20" fill="#cbd5e1" stroke="#141824" strokeWidth={2.5} />
        {/* Landing gear deployed */}
        <line x1={-16} y1={10} x2={-16} y2={26} stroke="#94a3b8" strokeWidth={4} />
        <circle cx={-16} cy={28} r={5} fill="#0f172a" stroke="#f8fafc" strokeWidth={2} />
        <line x1={34} y1={8} x2={34} y2={24} stroke="#94a3b8" strokeWidth={4} />
        <circle cx={34} cy={26} r={4.5} fill="#0f172a" stroke="#f8fafc" strokeWidth={2} />
      </g>

      {/* Touchdown sparks / autobrake highlight */}
      {brakeGlow > 0 && (
        <g opacity={brakeGlow}>
          <circle cx={165} cy={95} r={22} fill="#facc15" opacity={0.35} />
          <text x={165} y={42} fill="#4ade80" fontSize={24} fontFamily="monospace" fontWeight="800" textAnchor="middle">
            POUSO AUTOMÁTICO ✓
          </text>
        </g>
      )}
    </g>
  );
}
