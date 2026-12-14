import React from 'react';

/**
 * Diagrama técnico do sistema de segurança Otis (cabos múltiplos + freio centrífugo nos trilhos).
 */
export function ElevatorBrakeDiagram({
  x = 540,
  y = 760,
  scale = 1,
  phase = 1,
  time = 0,
}: {
  x?: number;
  y?: number;
  scale?: number;
  phase?: number;
  time?: number;
}) {
  const lockProgress = Math.min(1, Math.max(0, (phase - 0.15) / 0.55));
  const locked = lockProgress > 0.75;
  const clampOffset = (1 - lockProgress) * 26;
  const wheelSpin = locked ? 0 : time * 360;
  const pulse = 0.55 + 0.45 * Math.sin(time * 8);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Technical card container */}
      <rect x={-390} y={-235} width={780} height={470} rx={28} fill="#0a162c" stroke="#38bdf8" strokeWidth={4} />
      <text x={-350} y={-190} fill="#7dd3fc" fontSize={23} fontFamily="monospace" fontWeight="700">
        SISTEMA DE FREIO CENTRÍFUGO · OTIS
      </text>

      {/* Vertical guide rails (left & right) */}
      <rect x={-215} y={-155} width={22} height={350} rx={4} fill="#334155" stroke="#64748b" strokeWidth={2.5} />
      <rect x={193} y={-155} width={22} height={350} rx={4} fill="#334155" stroke="#64748b" strokeWidth={2.5} />

      {/* Multiple independent steel cables above cabin */}
      {[-36, -12, 12, 36].map((cx, i) => (
        <line
          key={i}
          x1={cx}
          y1={-155}
          x2={cx}
          y2={-48}
          stroke={i === 0 ? '#ef4444' : '#94a3b8'}
          strokeWidth={i === 0 ? 3 : 4}
          strokeDasharray={i === 0 ? '8 8' : undefined}
        />
      ))}
      <text x={242} y={-116} fill="#cbd5e1" fontSize={18} fontFamily="monospace" fontWeight="700">
        4–8 CABOS
      </text>
      <text x={242} y={-92} fill="#cbd5e1" fontSize={18} fontFamily="monospace" fontWeight="700">
        DE AÇO
      </text>

      {/* Speed governor pulley (top left) */}
      <g transform="translate(-295 -95)">
        <circle cx={0} cy={0} r={42} fill="#111c33" stroke="#facc15" strokeWidth={4} />
        <g transform={`rotate(${wheelSpin})`}>
          <line x1={-30} y1={0} x2={30} y2={0} stroke="#facc15" strokeWidth={4} />
          <line x1={0} y1={-30} x2={0} y2={30} stroke="#facc15" strokeWidth={4} />
        </g>
        <circle cx={0} cy={0} r={10} fill="#facc15" />
        <text x={0} y={66} fill="#fde047" fontSize={16} fontFamily="monospace" fontWeight="700" textAnchor="middle">
          SENSOR
        </text>
        <text x={0} y={85} fill="#fde047" fontSize={16} fontFamily="monospace" fontWeight="700" textAnchor="middle">
          VELOCIDADE
        </text>
      </g>

      {/* Cabin body between guide rails */}
      <rect x={-148} y={-48} width={296} height={190} rx={18} fill="#15223b" stroke="#60a5fa" strokeWidth={4} />
      <text x={0} y={24} fill="#ffffff" fontSize={28} fontFamily="StudioTitle, sans-serif" fontWeight="800" textAnchor="middle">
        CABINE
      </text>
      <rect
        x={-126}
        y={52}
        width={252}
        height={46}
        rx={10}
        fill={locked ? '#0f2e1d' : '#3f1118'}
        stroke={locked ? '#4ade80' : '#ef4444'}
        strokeWidth={3}
        opacity={locked ? 1 : pulse}
      />
      <text
        x={0}
        y={82}
        fill={locked ? '#86efac' : '#fca5a5'}
        fontSize={18}
        fontFamily="monospace"
        fontWeight="800"
        textAnchor="middle"
      >
        {locked ? 'TRAVADA NOS TRILHOS' : 'EXCESSO VELOCIDADE'}
      </text>

      {/* Left & right mechanical steel clamp wedges biting into guide rails */}
      <g transform={`translate(${-193 + clampOffset} 126)`}>
        <polygon points="0,-18 46,-30 46,30 0,18" fill={locked ? '#4ade80' : '#facc15'} stroke="#141824" strokeWidth={3.5} />
      </g>
      <g transform={`translate(${193 - clampOffset} 126)`}>
        <polygon points="0,-18 -46,-30 -46,30 0,18" fill={locked ? '#4ade80' : '#facc15'} stroke="#141824" strokeWidth={3.5} />
      </g>

      {/* Spark glow at clamp contact points once locked */}
      {locked && (
        <g stroke="#4ade80" strokeWidth={4} strokeLinecap="round" opacity={0.85}>
          <line x1={-224} y1={105} x2={-242} y2={92} />
          <line x1={-224} y1={146} x2={-242} y2={158} />
          <line x1={224} y1={105} x2={242} y2={92} />
          <line x1={224} y1={146} x2={242} y2={158} />
        </g>
      )}

      <text x={0} y={206} fill="#86efac" fontSize={21} fontFamily="monospace" fontWeight="700" textAnchor="middle">
        FREIO MECÂNICO SEM ELETRICIDADE
      </text>
    </g>
  );
}
