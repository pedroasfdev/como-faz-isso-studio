import React from 'react';

/**
 * Diagrama técnico da pressão externa da água travando a porta do carro (> 300 kg).
 */
export function WaterPressureDiagram({
  x = 540,
  y = 740,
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
  const push = Math.sin(time * 7) * 7;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-390} y={-215} width={780} height={430} rx={28} fill="#0a162c" stroke="#38bdf8" strokeWidth={4} />
      <text x={-350} y={-172} fill="#7dd3fc" fontSize={23} fontFamily="monospace" fontWeight="700">
        PRESSÃO HIDROSTÁTICA NA PORTA
      </text>

      {/* Water zone on right pushing left against car door */}
      <rect x={15} y={-135} width={335} height={275} rx={16} fill="#0369a1" opacity={0.45} />
      <text x={182} y={-95} fill="#bae6fd" fontSize={22} fontFamily="monospace" fontWeight="800" textAnchor="middle">
        ÁGUA EXTERNA
      </text>

      {/* Car cabin side on left */}
      <rect x={-350} y={-135} width={335} height={275} rx={16} fill="#111c33" stroke="#334155" strokeWidth={3} />
      <text x={-182} y={-95} fill="#cbd5e1" fontSize={22} fontFamily="monospace" fontWeight="800" textAnchor="middle">
        INTERIOR DO CARRO
      </text>

      {/* Solid steel door divider in center */}
      <rect x={-15} y={-135} width={30} height={275} rx={6} fill="#475569" stroke="#cbd5e1" strokeWidth={3} />
      <text x={0} y={175} fill="#facc15" fontSize={22} fontFamily="monospace" fontWeight="800" textAnchor="middle">
        PORTA TRAVADA · +300 KG DE FORÇA
      </text>

      {/* Big blue/red arrows pushing from water into door */}
      <g stroke="#ef4444" strokeWidth={7} fill="none" strokeLinecap="round" transform={`translate(${push} 0)`}>
        {[-35, 25, 85].map((ay) => (
          <g key={ay}>
            <line x1={270} y1={ay} x2={42} y2={ay} />
            <polyline points={`66,${ay - 16} 42,${ay} 66,${ay + 16}`} />
          </g>
        ))}
      </g>

      {/* Small weak push arrow from inside */}
      <g stroke="#94a3b8" strokeWidth={5} fill="none" strokeLinecap="round">
        <line x1={-190} y1={25} x2={-42} y2={25} />
        <polyline points="-64,12 -42,25 -64,38" />
      </g>
      <text x={-182} y={96} fill="#fca5a5" fontSize={20} fontFamily="StudioBody, sans-serif" fontWeight="700" textAnchor="middle">
        Impossível empurrar
      </text>
    </g>
  );
}
