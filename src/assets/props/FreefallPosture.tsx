import React from 'react';

/**
 * Comparativo aerodinâmico de queda livre: ❌ Vertical (~290 km/h) vs ✅ Posição X / Estrela (~190 km/h).
 */
export function FreefallPosture({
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
  const windUp = Math.sin(time * 9) * 6;

  return (
    <g transform={`translate(${x} ${y + (1 - phase) * 24}) scale(${scale})`} opacity={phase}>
      {/* Left card: WRONG vertical dive */}
      <g transform="translate(-205 0)">
        <rect x={-190} y={-205} width={380} height={410} rx={26} fill="#310c15" stroke="#ef4444" strokeWidth={5} />
        <rect x={-150} y={-176} width={300} height={46} rx={12} fill="#7f1d1d" />
        <text x={0} y={-144} fill="#fecaca" fontSize={26} fontFamily="StudioTitle, sans-serif" fontWeight="800" textAnchor="middle">
          ✕ ENCOLHIDO / VERTICAL
        </text>

        {/* Narrow diving figure */}
        <g transform="translate(0 -15)" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" fill="none">
          <line x1={-16} y1={-15} x2={-22} y2={42} />
          <line x1={16} y1={-15} x2={22} y2={42} />
          <line x1={-8} y1={36} x2={-10} y2={88} />
          <line x1={8} y1={36} x2={10} y2={88} />
          <rect x={-18} y={-32} width={36} height={68} rx={16} fill="#ef4444" stroke="#141824" strokeWidth={4} />
          <circle cx={0} cy={-62} r={22} fill="#ffffff" stroke="#141824" strokeWidth={4} />
        </g>

        <text x={0} y={132} fill="#f87171" fontSize={32} fontFamily="monospace" fontWeight="900" textAnchor="middle">
          ~290 KM/H
        </text>
        <text x={0} y={168} fill="#fca5a5" fontSize={20} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
          Pouca resistência do ar
        </text>
      </g>

      {/* Right card: CORRECT star/X arch */}
      <g transform="translate(205 0)">
        <rect x={-190} y={-205} width={380} height={410} rx={26} fill="#0a291a" stroke="#4ade80" strokeWidth={5} />
        <rect x={-150} y={-176} width={300} height={46} rx={12} fill="#14532d" />
        <text x={0} y={-144} fill="#dcfce7" fontSize={26} fontFamily="StudioTitle, sans-serif" fontWeight="800" textAnchor="middle">
          ✓ POSIÇÃO ESTRELA (X)
        </text>

        {/* Spread-eagle star figure */}
        <g transform="translate(0 -20)" stroke="#ffffff" strokeWidth={8} strokeLinecap="round" fill="none">
          <line x1={-22} y1={-18} x2={-95} y2={-62} />
          <line x1={22} y1={-18} x2={95} y2={-62} />
          <line x1={-16} y1={28} x2={-88} y2={78} />
          <line x1={16} y1={28} x2={88} y2={78} />
          <rect x={-26} y={-30} width={52} height={64} rx={20} fill="#2f7cf6" stroke="#141824" strokeWidth={4} />
          <circle cx={0} cy={-58} r={22} fill="#ffffff" stroke="#141824" strokeWidth={4} />
        </g>

        {/* Upward green air-drag arrows */}
        <g stroke="#4ade80" strokeWidth={4} fill="none" strokeLinecap="round" transform={`translate(0 ${windUp})`}>
          {[-90, -30, 30, 90].map((ax) => (
            <path key={ax} d={`M${ax} 102 L${ax} 74 M${ax - 8} 84 L${ax} 74 L${ax + 8} 84`} />
          ))}
        </g>

        <text x={0} y={138} fill="#4ade80" fontSize={32} fontFamily="monospace" fontWeight="900" textAnchor="middle">
          ~190 KM/H
        </text>
        <text x={0} y={172} fill="#86efac" fontSize={20} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
          Máximo arrasto + controle
        </text>
      </g>
    </g>
  );
}
