import React from 'react';

/**
 * Comparativo visual claro de sobrevivência: ❌ Pular/Em pé vs ✅ Deitado reto de costas no chão.
 */
export function SurvivalPosture({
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
  const arrowBounce = Math.sin(time * 7) * 5;

  return (
    <g
      transform={`translate(${x} ${y + (1 - phase) * 28}) scale(${scale * (0.94 + 0.06 * phase)})`}
      opacity={phase}
    >
      {/* Left card: WRONG (standing / jumping) */}
      <g transform="translate(-205 0)">
        <rect x={-190} y={-205} width={380} height={410} rx={26} fill="#310c15" stroke="#ef4444" strokeWidth={5} />
        <rect x={-145} y={-176} width={290} height={46} rx={12} fill="#7f1d1d" />
        <text x={0} y={-144} fill="#fecaca" fontSize={26} fontFamily="StudioTitle, sans-serif" fontWeight="800" textAnchor="middle">
          ✕ EM PÉ OU PULANDO
        </text>

        {/* Standing mascot silhouette */}
        <g transform="translate(0 -12)" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" fill="none">
          <line x1={-36} y1={-22} x2={36} y2={-22} />
          <line x1={-12} y1={32} x2={-24} y2={88} />
          <line x1={12} y1={32} x2={24} y2={88} />
          <rect x={-20} y={-36} width={40} height={70} rx={18} fill="#ef4444" stroke="#141824" strokeWidth={4} />
          <circle cx={0} cy={-66} r={24} fill="#ffffff" stroke="#141824" strokeWidth={4} />
        </g>

        {/* Floor line + concentrated red impact shockwaves */}
        <line x1={-140} y1={95} x2={140} y2={95} stroke="#94a3b8" strokeWidth={5} strokeLinecap="round" />
        <g stroke="#ef4444" strokeWidth={5} fill="none" strokeLinecap="round" transform={`translate(0 ${arrowBounce})`}>
          <path d="M-24 134 L-24 104 M-34 115 L-24 104 L-14 115" />
          <path d="M24 134 L24 104 M14 115 L24 104 L34 115" />
        </g>
        <text x={0} y={172} fill="#fca5a5" fontSize={21} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
          100% nas pernas e coluna
        </text>
      </g>

      {/* Right card: CORRECT (lying flat on back covering head) */}
      <g transform="translate(205 0)">
        <rect x={-190} y={-205} width={380} height={410} rx={26} fill="#0a291a" stroke="#4ade80" strokeWidth={5} />
        <rect x={-145} y={-176} width={290} height={46} rx={12} fill="#14532d" />
        <text x={0} y={-144} fill="#dcfce7" fontSize={26} fontFamily="StudioTitle, sans-serif" fontWeight="800" textAnchor="middle">
          ✓ DEITADO DE COSTAS
        </text>

        {/* Lying flat stick silhouette protecting head & face */}
        <g transform="translate(0 58)">
          {/* Head */}
          <circle cx={-95} cy={-18} r={22} fill="#ffffff" stroke="#141824" strokeWidth={4} />
          {/* Arms protecting neck & face */}
          <path d="M-64 -10 Q-84 -46 -112 -24" fill="none" stroke="#86efac" strokeWidth={7} strokeLinecap="round" />
          <path d="M-62 -6 Q-76 6 -108 -6" fill="none" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" />
          {/* Flat torso capsule */}
          <rect x={-68} y={-22} width={104} height={36} rx={16} fill="#2f7cf6" stroke="#141824" strokeWidth={4} />
          {/* Flat legs */}
          <line x1={34} y1={-4} x2={122} y2={-4} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" />
          <line x1={122} y1={-4} x2={122} y2={-20} stroke="#ffffff" strokeWidth={7} strokeLinecap="round" />
        </g>

        {/* Floor line + evenly distributed green force arrows */}
        <line x1={-145} y1={95} x2={145} y2={95} stroke="#94a3b8" strokeWidth={5} strokeLinecap="round" />
        <g stroke="#4ade80" strokeWidth={4.5} fill="none" strokeLinecap="round" transform={`translate(0 ${-arrowBounce * 0.6})`}>
          {[-105, -52, 0, 52, 105].map((ax) => (
            <path key={ax} d={`M${ax} 134 L${ax} 106 M${ax - 8} 116 L${ax} 106 L${ax + 8} 116`} />
          ))}
        </g>
        <text x={0} y={172} fill="#86efac" fontSize={21} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
          Impacto espalhado no corpo
        </text>
      </g>
    </g>
  );
}
