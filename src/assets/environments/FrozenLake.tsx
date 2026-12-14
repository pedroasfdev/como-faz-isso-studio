import React from 'react';

export function FrozenLake({
  time,
  sceneTime,
  stormIntensity = 1,
}: {
  time: number;
  sceneTime: number;
  stormIntensity?: number;
}) {
  // Cracks progressively expand outward from center of ice surface
  const crackGrow = Math.min(1, 0.25 + sceneTime * 0.22);

  // Deterministic falling snow flakes
  const flakes = Array.from({length: 44}, (_, i) => {
    const seed = (i * 181 + 37) % 1000;
    const speed = 130 + (seed % 160);
    const x = ((i * 83 + 47) % 1120) - 20 + Math.sin(time * 2.2 + i) * 28;
    const y = ((time * speed + seed * 3.9) % 1980) - 40;
    const r = 2.5 + (seed % 5);
    return {x, y, r, alpha: 0.32 + (seed % 50) / 100};
  });

  return (
    <g>
      <defs>
        <linearGradient id="winterSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#071226" />
          <stop offset="55%" stopColor="#122b4d" />
          <stop offset="100%" stopColor="#1e4976" />
        </linearGradient>
        <linearGradient id="iceSurface" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.35} />
          <stop offset="28%" stopColor="#0e4a73" />
          <stop offset="100%" stopColor="#062238" />
        </linearGradient>
      </defs>

      {/* Cold twilight sky */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#winterSky)" />

      {/* Distant snowy mountains on horizon */}
      <polygon points="0,1115 190,930 395,1115" fill="#132c4a" />
      <polygon points="190,930 142,977 190,992 238,977" fill="#bae6fd" opacity={0.45} />
      <polygon points="290,1115 540,895 795,1115" fill="#0f2540" />
      <polygon points="540,895 480,952 540,972 602,952" fill="#e0f2fe" opacity={0.5} />
      <polygon points="680,1115 910,925 1080,1075 1080,1115" fill="#143254" />
      <polygon points="910,925 862,966 910,982 956,966" fill="#bae6fd" opacity={0.45} />

      {/* Frozen lake ice plane */}
      <rect x={0} y={1115} width={1080} height={805} fill="url(#iceSurface)" />
      <line x1={0} y1={1115} x2={1080} y2={1115} stroke="#bae6fd" strokeWidth={4} opacity={0.65} />

      {/* Subtle ice sheen reflections */}
      <polygon points="110,1115 260,1115 80,1920 -40,1920" fill="#e0f2fe" opacity={0.07} />
      <polygon points="730,1115 870,1115 1040,1920 880,1920" fill="#e0f2fe" opacity={0.06} />

      {/* Animated jagged white ice cracks radiating from under mascot's feet (540, 1345) */}
      <g
        transform={`translate(540 1345) scale(${crackGrow})`}
        stroke="#e0f2fe"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* Soft cyan glow under cracks */}
        <g stroke="#38bdf8" strokeWidth={11} opacity={0.35}>
          <path d="M0 0 L-120 -35 L-240 -10 L-390 -65" />
          <path d="M0 0 L135 -42 L270 -12 L420 -55" />
          <path d="M0 0 L-95 72 L-225 125 L-340 215" />
          <path d="M0 0 L110 80 L235 135 L360 225" />
          <path d="M0 0 L-18 115 L32 230 L-15 360" />
        </g>
        {/* Crisp sharp fracture lines */}
        <g stroke="#ffffff" strokeWidth={4}>
          <path d="M0 0 L-120 -35 L-240 -10 L-390 -65" />
          <path d="M-120 -35 L-175 -95" />
          <path d="M0 0 L135 -42 L270 -12 L420 -55" />
          <path d="M135 -42 L195 -98" />
          <path d="M0 0 L-95 72 L-225 125 L-340 215" />
          <path d="M-95 72 L-195 62" />
          <path d="M0 0 L110 80 L235 135 L360 225" />
          <path d="M110 80 L215 64" />
          <path d="M0 0 L-18 115 L32 230 L-15 360" />
        </g>
      </g>

      {/* Falling winter snow */}
      {stormIntensity > 0.05 && (
        <g fill="#ffffff" opacity={stormIntensity}>
          {flakes.map((f, i) => (
            <circle key={i} cx={f.x} cy={f.y} r={f.r} opacity={f.alpha} />
          ))}
        </g>
      )}
    </g>
  );
}
