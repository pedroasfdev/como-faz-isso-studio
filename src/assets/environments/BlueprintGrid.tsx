import React from 'react';

/**
 * Cenário blueprint 2.5D em perspectiva (estilo We Explain Stuff)
 * Ideal para zooms "por dentro", diagramas técnicos e explicações passo a passo.
 */
export function BlueprintGrid({time}: {time: number}) {
  const scrollY = (time * 90) % 72;

  return (
    <g>
      <defs>
        <linearGradient id="bpBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070e29" />
          <stop offset="55%" stopColor="#0d225c" />
          <stop offset="100%" stopColor="#08143b" />
        </linearGradient>
        <radialGradient id="bpGlow" cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#2563eb" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#070e29" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={0} y={0} width={1080} height={1920} fill="url(#bpBg)" />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#bpGlow)" />

      {/* Subtle top vertical grid */}
      <g stroke="#3b82f6" strokeWidth={1.5} opacity={0.14}>
        {Array.from({length: 13}, (_, i) => (
          <line key={`v-${i}`} x1={i * 90} y1={0} x2={i * 90} y2={1120} />
        ))}
        {Array.from({length: 13}, (_, i) => (
          <line key={`h-${i}`} x1={0} y1={i * 90} x2={1080} y2={i * 90} />
        ))}
      </g>

      {/* Horizon glow line */}
      <line x1={0} y1={1120} x2={1080} y2={1120} stroke="#60a5fa" strokeWidth={4} opacity={0.65} />

      {/* Perspective floor grid */}
      <g stroke="#38bdf8" strokeWidth={2} opacity={0.32}>
        {Array.from({length: 11}, (_, i) => {
          const offset = (i - 5) * 140;
          return <line key={`p-${i}`} x1={540 + offset * 0.4} y1={1120} x2={540 + offset * 2.5} y2={1920} />;
        })}
        {Array.from({length: 12}, (_, i) => {
          const t = (i * 72 + scrollY) / 864;
          const y = 1120 + t * t * 800;
          return <line key={`f-${i}`} x1={0} y1={y} x2={1080} y2={y} opacity={0.18 + t * 0.45} />;
        })}
      </g>
    </g>
  );
}
