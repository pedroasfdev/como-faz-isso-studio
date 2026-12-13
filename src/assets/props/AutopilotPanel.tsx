import React from 'react';

export function AutopilotPanel({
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
  const squawk = String(data.squawk ?? '7700');
  const activeMode = String(data.mode ?? 'AUTOLAND');
  const pulse = 0.5 + 0.5 * Math.sin(time * 8);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * (0.85 + 0.15 * phase)})`} opacity={phase}>
      {/* MCP / FCU Panel */}
      <rect x={-340} y={-150} width={680} height={300} rx={28} fill="#111827" stroke="#475569" strokeWidth={5} />

      {/* Top row: Transponder 7700 + Autopilot displays */}
      <g transform="translate(-295 -110)">
        <rect x={0} y={0} width={185} height={88} rx={12} fill="#050b14" stroke="#ef4444" strokeWidth={3} />
        <text x={92} y={28} fill="#fca5a5" fontSize={18} fontFamily="monospace" fontWeight="700" textAnchor="middle">
          SQUAWK
        </text>
        <text x={92} y={72} fill="#ef4444" fontSize={44} fontFamily="monospace" fontWeight="800" textAnchor="middle">
          {squawk}
        </text>
      </g>

      <g transform="translate(-85 -110)">
        <rect x={0} y={0} width={170} height={88} rx={12} fill="#050b14" stroke="#38bdf8" strokeWidth={2.5} />
        <text x={85} y={28} fill="#93c5fd" fontSize={18} fontFamily="monospace" fontWeight="700" textAnchor="middle">
          SPEED
        </text>
        <text x={85} y={70} fill="#facc15" fontSize={40} fontFamily="monospace" fontWeight="800" textAnchor="middle">
          145
        </text>
      </g>

      <g transform="translate(110 -110)">
        <rect x={0} y={0} width={185} height={88} rx={12} fill="#050b14" stroke="#38bdf8" strokeWidth={2.5} />
        <text x={92} y={28} fill="#93c5fd" fontSize={18} fontFamily="monospace" fontWeight="700" textAnchor="middle">
          ALTITUDE
        </text>
        <text x={92} y={70} fill="#4ade80" fontSize={38} fontFamily="monospace" fontWeight="800" textAnchor="middle">
          03000
        </text>
      </g>

      {/* Bottom buttons: AP1, AP2, APP / AUTOLAND */}
      {[
        {label: 'AP 1', x: -215, on: true, tone: '#22c55e'},
        {label: 'AP 2', x: -45, on: true, tone: '#22c55e'},
        {label: activeMode, x: 165, on: true, tone: '#facc15', wide: true},
      ].map((btn) => (
        <g key={btn.label} transform={`translate(${btn.x} 60)`}>
          {btn.wide && <rect x={-118} y={-46} width={236} height={92} rx={18} fill={btn.tone} opacity={0.18 * pulse} />}
          <rect
            x={btn.wide ? -108 : -68}
            y={-36}
            width={btn.wide ? 216 : 136}
            height={72}
            rx={14}
            fill="#1e293b"
            stroke={btn.tone}
            strokeWidth={4}
          />
          <rect x={btn.wide ? -42 : -28} y={-24} width={btn.wide ? 84 : 56} height={8} rx={4} fill={btn.tone} />
          <text x={0} y={18} fill="#ffffff" fontSize={26} fontFamily="monospace" fontWeight="800" textAnchor="middle">
            {btn.label}
          </text>
        </g>
      ))}
    </g>
  );
}
