import React from 'react';

/**
 * Comparativo físico de gelo fino: ❌ Em pé (pressão concentrada quebra o gelo) vs ✅ Deitado aberto (pressão espalhada).
 */
export function IcePressureDiagram({
  x = 540,
  y = 755,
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
  const pulse = Math.sin(time * 7) * 5;

  return (
    <g transform={`translate(${x} ${y + (1 - phase) * 24}) scale(${scale})`} opacity={phase}>
      {/* Left card: WRONG standing/running */}
      <g transform="translate(-205 0)">
        <rect x={-190} y={-205} width={380} height={410} rx={26} fill="#310c15" stroke="#ef4444" strokeWidth={5} />
        <rect x={-150} y={-176} width={300} height={46} rx={12} fill="#7f1d1d" />
        <text x={0} y={-144} fill="#fecaca" fontSize={26} fontFamily="StudioTitle, sans-serif" fontWeight="800" textAnchor="middle">
          ✕ EM PÉ OU CORRENDO
        </text>

        {/* Standing figure */}
        <g transform="translate(0 -22)" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" fill="none">
          <line x1={-32} y1={-16} x2={32} y2={-16} />
          <line x1={-10} y1={32} x2={-18} y2={82} />
          <line x1={10} y1={32} x2={18} y2={82} />
          <rect x={-18} y={-32} width={36} height={66} rx={16} fill="#ef4444" stroke="#141824" strokeWidth={4} />
          <circle cx={0} cy={-60} r={22} fill="#ffffff" stroke="#141824" strokeWidth={4} />
        </g>

        {/* Breaking thin ice slab */}
        <polygon points="-145,68 -6,68 -18,92 -145,92" fill="#38bdf8" opacity={0.55} stroke="#bae6fd" strokeWidth={3} />
        <polygon points="8,68 145,68 145,92 18,92" fill="#38bdf8" opacity={0.55} stroke="#bae6fd" strokeWidth={3} />
        <path d="M-2 68 L-10 82 L4 94 L-6 112" stroke="#ffffff" strokeWidth={4} fill="none" />

        {/* Downward red pressure arrows */}
        <g stroke="#ef4444" strokeWidth={5} fill="none" strokeLinecap="round" transform={`translate(0 ${pulse})`}>
          <path d="M-20 96 L-20 126 M-30 116 L-20 126 L-10 116" />
          <path d="M20 96 L20 126 M10 116 L20 126 L30 116" />
        </g>

        <text x={0} y={168} fill="#fca5a5" fontSize={21} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
          Todo peso em 2 pontos
        </text>
      </g>

      {/* Right card: CORRECT lying flat spread out */}
      <g transform="translate(205 0)">
        <rect x={-190} y={-205} width={380} height={410} rx={26} fill="#0a291a" stroke="#4ade80" strokeWidth={5} />
        <rect x={-150} y={-176} width={300} height={46} rx={12} fill="#14532d" />
        <text x={0} y={-144} fill="#dcfce7" fontSize={26} fontFamily="StudioTitle, sans-serif" fontWeight="800" textAnchor="middle">
          ✓ DEITADO E ABERTO
        </text>

        {/* Lying flat on belly sliding */}
        <g transform="translate(0 32)">
          <circle cx={-95} cy={-14} r={20} fill="#ffffff" stroke="#141824" strokeWidth={4} />
          <path d="M-66 -4 L-126 -24" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" />
          <rect x={-68} y={-16} width={104} height={34} rx={15} fill="#2f7cf6" stroke="#141824" strokeWidth={4} />
          <line x1={34} y1={2} x2={122} y2={2} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" />
        </g>

        {/* Solid unbroken ice slab */}
        <rect x={-145} y={68} width={290} height={24} rx={6} fill="#38bdf8" opacity={0.55} stroke="#bae6fd" strokeWidth={3} />

        {/* Evenly distributed gentle green arrows */}
        <g stroke="#4ade80" strokeWidth={4} fill="none" strokeLinecap="round" transform={`translate(0 ${pulse * 0.5})`}>
          {[-104, -52, 0, 52, 104].map((ax) => (
            <path key={ax} d={`M${ax} 100 L${ax} 126 M${ax - 7} 118 L${ax} 126 L${ax + 7} 118`} />
          ))}
        </g>

        <text x={0} y={168} fill="#86efac" fontSize={21} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
          Pressão espalhada · deslize!
        </text>
      </g>
    </g>
  );
}
