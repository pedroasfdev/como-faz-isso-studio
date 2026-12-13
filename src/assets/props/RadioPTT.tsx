import React from 'react';

export function RadioPTT({
  x = 540,
  y = 760,
  scale = 1,
  phase = 1,
  time,
  data = {},
}: {
  x?: number;
  y?: number;
  scale?: number;
  phase?: number;
  time: number;
  data?: Record<string, unknown>;
}) {
  const freq = String(data.frequency ?? '121.5 MHz');
  const label = String(data.label ?? 'EMERGÊNCIA INTERNACIONAL');
  const pulse = 0.5 + 0.5 * Math.sin(time * 9);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * (0.85 + 0.15 * phase)})`} opacity={phase}>
      {/* Radio unit housing */}
      <rect x={-260} y={-130} width={520} height={260} rx={28} fill="#111827" stroke="#475569" strokeWidth={5} />
      <rect x={-230} y={-95} width={300} height={110} rx={14} fill="#06121e" stroke="#38bdf8" strokeWidth={3} />

      <text x={-80} y={-52} fill="#38bdf8" fontSize={22} fontFamily="monospace" fontWeight="700" textAnchor="middle">
        VHF GUARD
      </text>
      <text x={-80} y={-4} fill="#facc15" fontSize={50} fontFamily="monospace" fontWeight="800" textAnchor="middle">
        {freq}
      </text>

      {/* Pulsing Push-To-Talk button */}
      <g transform="translate(155 -40)">
        <circle cx={0} cy={0} r={54 + pulse * 14} fill="#ef4444" opacity={0.22 * (1 - pulse * 0.4)} />
        <circle cx={0} cy={0} r={46} fill="#dc2626" stroke="#fecaca" strokeWidth={4} />
        <text x={0} y={9} fill="#ffffff" fontSize={28} fontFamily="monospace" fontWeight="800" textAnchor="middle">
          PTT
        </text>
      </g>

      {/* Bottom status bar */}
      <rect x={-230} y={40} width={460} height={58} rx={12} fill="#1e293b" stroke="#334155" strokeWidth={2} />
      <circle cx={-196} cy={69} r={10} fill="#22c55e" opacity={0.5 + pulse * 0.5} />
      <text x={-172} y={77} fill="#e2e8f0" fontSize={23} fontFamily="monospace" fontWeight="700">
        {label}
      </text>
    </g>
  );
}
