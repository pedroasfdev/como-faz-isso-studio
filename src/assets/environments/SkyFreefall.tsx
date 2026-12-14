import React from 'react';

export function SkyFreefall({
  time,
  sceneTime,
  stormIntensity = 1,
}: {
  time: number;
  sceneTime: number;
  stormIntensity?: number;
}) {
  const altitude = Math.max(400, 4000 - Math.floor(sceneTime * 420));

  // Rushing vertical wind streaks moving rapidly UPWARD to sell freefall velocity
  const streaks = Array.from({length: 42}, (_, i) => {
    const seed = (i * 191 + 53) % 1000;
    const speed = 1550 + (seed % 700);
    const x = ((i * 71 + 19) % 1040) + 20;
    const y = 1960 - ((time * speed + seed * 4.1) % 2100);
    const len = 55 + (seed % 70);
    return {x, y, len, alpha: 0.22 + (seed % 38) / 100};
  });

  // Fluffy clouds rushing upward past the skydiver
  const clouds = [
    {x: 180, speed: 520, scale: 1.15, offset: 200},
    {x: 860, speed: 640, scale: 0.95, offset: 850},
    {x: 520, speed: 430, scale: 1.35, offset: 1450},
    {x: 240, speed: 710, scale: 0.8, offset: 1750},
  ];

  return (
    <g>
      <defs>
        <linearGradient id="highAltSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#09152b" />
          <stop offset="48%" stopColor="#0f2c59" />
          <stop offset="82%" stopColor="#1d5fa3" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {/* Deep high-altitude sky gradient */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#highAltSky)" />

      {/* Distant curved Earth horizon at bottom */}
      <ellipse cx={540} cy={2050} rx={920} ry={340} fill="#14532d" opacity={0.55} />
      <ellipse cx={540} cy={2080} rx={860} ry={310} fill="#166534" opacity={0.45} />

      {/* Clouds rushing upward */}
      <g opacity={0.62}>
        {clouds.map((c, idx) => {
          const cy = 2050 - ((time * c.speed + c.offset) % 2350);
          return (
            <g key={idx} transform={`translate(${c.x} ${cy}) scale(${c.scale})`}>
              <ellipse cx={0} cy={0} rx={140} ry={52} fill="#e0f2fe" opacity={0.45} />
              <ellipse cx={-60} cy={14} rx={95} ry={38} fill="#bae6fd" opacity={0.38} />
              <ellipse cx={72} cy={16} rx={105} ry={40} fill="#ffffff" opacity={0.35} />
            </g>
          );
        })}
      </g>

      {/* High-speed vertical wind streaks */}
      <g stroke="#e0f2fe" strokeLinecap="round" opacity={stormIntensity}>
        {streaks.map((s, i) => (
          <line
            key={i}
            x1={s.x}
            y1={s.y}
            x2={s.x}
            y2={s.y - s.len}
            strokeWidth={2.5}
            opacity={s.alpha}
          />
        ))}
      </g>

      {/* Wrist/HUD digital altimeter widget (top right below headline) */}
      <g transform="translate(760 540)">
        <rect x={0} y={0} width={225} height={116} rx={18} fill="#090f1d" stroke="#ef4444" strokeWidth={4} />
        <text x={112} y={32} fill="#fca5a5" fontSize={18} fontFamily="monospace" fontWeight="700" textAnchor="middle">
          ALTÍMETRO
        </text>
        <text x={112} y={88} fill="#facc15" fontSize={44} fontFamily="monospace" fontWeight="900" textAnchor="middle">
          {altitude}m
        </text>
      </g>
    </g>
  );
}
