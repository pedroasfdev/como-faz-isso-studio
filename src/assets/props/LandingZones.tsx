import React from 'react';

/**
 * Guia visual de zonas de pouso sem paraquedas: ❌ Água (vira concreto) vs ✅ Neve / Árvores / Pântano.
 */
export function LandingZones({
  x = 540,
  y = 745,
  scale = 1,
  phase = 1,
}: {
  x?: number;
  y?: number;
  scale?: number;
  phase?: number;
}) {
  return (
    <g transform={`translate(${x} ${y + (1 - phase) * 24}) scale(${scale})`} opacity={phase}>
      {/* Top danger row: WATER */}
      <rect x={-390} y={-200} width={780} height={162} rx={24} fill="#310c15" stroke="#ef4444" strokeWidth={5} />
      <g transform="translate(-310 -119)">
        <circle cx={0} cy={0} r={34} fill="#7f1d1d" stroke="#ef4444" strokeWidth={3.5} />
        <path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="#fecaca" strokeWidth={6} strokeLinecap="round" />
      </g>
      <text x={-250} y={-130} fill="#f87171" fontSize={38} fontFamily="StudioTitle, sans-serif" fontWeight="800">
        NUNCA MIRE NA ÁGUA!
      </text>
      <text x={-250} y={-90} fill="#fecaca" fontSize={23} fontFamily="StudioBody, sans-serif" fontWeight="700">
        A 200 km/h a tensão superficial vira concreto puro.
      </text>

      {/* Bottom safe targets row: SNOW / TREES / SWAMP */}
      <rect x={-390} y={-10} width={780} height={210} rx={24} fill="#0a291a" stroke="#4ade80" strokeWidth={5} />
      <text x={0} y={36} fill="#86efac" fontSize={32} fontFamily="StudioTitle, sans-serif" fontWeight="800" textAnchor="middle">
        ✓ ALVOS QUE AMORTECEM O IMPACTO
      </text>

      {/* Three target pills */}
      {[
        {cx: -245, title: 'NEVE', sub: 'Encosta íngreme', color: '#bae6fd'},
        {cx: 0, title: 'ÁRVORES', sub: 'Galhos freiam', color: '#86efac'},
        {cx: 245, title: 'PÂNTANO', sub: 'Lama profunda', color: '#fde047'},
      ].map((z) => (
        <g key={z.title} transform={`translate(${z.cx} 118)`}>
          <rect x={-110} y={-54} width={220} height={108} rx={18} fill="#0f2f1e" stroke={z.color} strokeWidth={3} />
          <text x={0} y={-6} fill={z.color} fontSize={30} fontFamily="StudioTitle, sans-serif" fontWeight="800" textAnchor="middle">
            {z.title}
          </text>
          <text x={0} y={30} fill="#e2e8f0" fontSize={20} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
            {z.sub}
          </text>
        </g>
      ))}
    </g>
  );
}
