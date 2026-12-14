import React from 'react';

/**
 * Comparativo técnico: ❌ Para-brisa (laminado) vs ✅ Vidro lateral na QUINA (temperado).
 */
export function WindowBreakDiagram({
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
  const pulse = 0.55 + 0.45 * Math.sin(time * 9);

  return (
    <g transform={`translate(${x} ${y + (1 - phase) * 24}) scale(${scale})`} opacity={phase}>
      {/* Left card: WRONG windshield */}
      <g transform="translate(-205 0)">
        <rect x={-190} y={-205} width={380} height={410} rx={26} fill="#310c15" stroke="#ef4444" strokeWidth={5} />
        <rect x={-150} y={-176} width={300} height={46} rx={12} fill="#7f1d1d" />
        <text x={0} y={-144} fill="#fecaca" fontSize={26} fontFamily="StudioTitle, sans-serif" fontWeight="800" textAnchor="middle">
          ✕ PARA-BRISA FRONTAL
        </text>

        {/* Laminated windshield trapezoid */}
        <polygon points="-115,-85 115,-85 140,65 -140,65" fill="#1e293b" stroke="#94a3b8" strokeWidth={5} />
        {/* Layered film lines */}
        <line x1={-95} y1={-40} x2={95} y2={-40} stroke="#64748b" strokeWidth={3} strokeDasharray="10 8" />
        <line x1={-105} y1={15} x2={105} y2={15} stroke="#64748b" strokeWidth={3} strokeDasharray="10 8" />
        {/* Big red X */}
        <path d="M-38 -42 L38 34 M38 -42 L-38 34" stroke="#ef4444" strokeWidth={11} strokeLinecap="round" />

        <text x={0} y={128} fill="#fecaca" fontSize={23} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
          Vidro laminado
        </text>
        <text x={0} y={162} fill="#fca5a5" fontSize={20} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
          Não estilhaça no impacto
        </text>
      </g>

      {/* Right card: CORRECT side window corner */}
      <g transform="translate(205 0)">
        <rect x={-190} y={-205} width={380} height={410} rx={26} fill="#0a291a" stroke="#4ade80" strokeWidth={5} />
        <rect x={-150} y={-176} width={300} height={46} rx={12} fill="#14532d" />
        <text x={0} y={-144} fill="#dcfce7" fontSize={26} fontFamily="StudioTitle, sans-serif" fontWeight="800" textAnchor="middle">
          ✓ VIDRO LATERAL (QUINA)
        </text>

        {/* Side car window polygon */}
        <polygon points="-115,65 -115,-70 35,-70 125,65" fill="#0f293a" stroke="#38bdf8" strokeWidth={5} />
        {/* Shatter crack lines radiating from bottom-left corner */}
        <g stroke="#bae6fd" strokeWidth={3} strokeLinecap="round">
          <line x1={-96} y1={46} x2={-30} y2={-48} />
          <line x1={-96} y1={46} x2={25} y2={-22} />
          <line x1={-96} y1={46} x2={68} y2={24} />
          <line x1={-96} y1={46} x2={-62} y2={-58} />
        </g>
        {/* Pulsing green target bullseye on the corner */}
        <circle cx={-96} cy={46} r={24 + pulse * 6} fill="none" stroke="#4ade80" strokeWidth={4} opacity={pulse} />
        <circle cx={-96} cy={46} r={10} fill="#4ade80" />

        <text x={0} y={128} fill="#dcfce7" fontSize={23} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
          Vidro temperado
        </text>
        <text x={0} y={162} fill="#86efac" fontSize={20} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
          Bata na quina para quebrar
        </text>
      </g>
    </g>
  );
}
