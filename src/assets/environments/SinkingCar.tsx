import React from 'react';

export function SinkingCar({
  time,
  sceneTime,
  stormIntensity = 1,
}: {
  time: number;
  sceneTime: number;
  stormIntensity?: number;
}) {
  // Rising water level outside the windshield (progresses smoothly across scene)
  const rise = Math.min(1, sceneTime / 5.5);
  const waterY = 820 - rise * 360 * stormIntensity;
  const waveShift = time * 140;

  // Deterministic rising bubbles outside the car windows
  const bubbles = Array.from({length: 34}, (_, i) => {
    const seed = (i * 157 + 29) % 1000;
    const speed = 170 + (seed % 190);
    const x = 90 + ((i * 89 + 37) % 900);
    const y = 1120 - ((time * speed + seed * 3.7) % 860);
    const r = 4 + (seed % 11);
    return {x, y, r, alpha: 0.25 + (seed % 45) / 100};
  });

  return (
    <g>
      <defs>
        <linearGradient id="waterSurfaceSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#071a2b" />
          <stop offset="50%" stopColor="#0b2e47" />
          <stop offset="100%" stopColor="#072236" />
        </linearGradient>
        <linearGradient id="deepWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.42} />
          <stop offset="45%" stopColor="#0369a1" stopOpacity={0.78} />
          <stop offset="100%" stopColor="#082f49" stopOpacity={0.95} />
        </linearGradient>
        <linearGradient id="carRoof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#171e2b" />
          <stop offset="100%" stopColor="#0d121b" />
        </linearGradient>
      </defs>

      {/* Dark dusk sky / underwater background */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#waterSurfaceSky)" />

      {/* Rising water mass outside windshield */}
      <path
        d={`M0 ${waterY} Q270 ${waterY - 22 + Math.sin(waveShift * 0.04) * 14} 540 ${waterY} T1080 ${waterY} V1920 H0 Z`}
        fill="url(#deepWater)"
      />
      <path
        d={`M0 ${waterY} Q270 ${waterY - 22 + Math.sin(waveShift * 0.04) * 14} 540 ${waterY} T1080 ${waterY}`}
        fill="none"
        stroke="#7dd3fc"
        strokeWidth={5}
        opacity={0.75}
      />

      {/* Rising underwater air bubbles */}
      <g>
        {bubbles.map((b, i) =>
          b.y > waterY ? (
            <circle
              key={i}
              cx={b.x + Math.sin(time * 3 + i) * 10}
              cy={b.y}
              r={b.r}
              fill="none"
              stroke="#bae6fd"
              strokeWidth={2.2}
              opacity={b.alpha}
            />
          ) : null,
        )}
      </g>

      {/* Car interior roof & A-pillars framing the windshield */}
      <path d="M0 0 H1080 V185 L940 235 H140 L0 185 Z" fill="url(#carRoof)" stroke="#334155" strokeWidth={3} />
      <polygon points="0,175 115,225 75,1020 0,1020" fill="#0f172a" stroke="#283548" strokeWidth={3} />
      <polygon points="1080,175 965,225 1005,1020 1080,1020" fill="#0f172a" stroke="#283548" strokeWidth={3} />
    </g>
  );
}

export function SinkingCarForeground({
  time,
  sceneTime,
  stormIntensity = 1,
}: {
  time: number;
  sceneTime: number;
  stormIntensity?: number;
}) {
  const hazardBlink = Math.sin(time * 8) > 0 ? 1 : 0.25;
  const secondsLeft = Math.max(8, 60 - Math.floor(sceneTime * 7));
  const innerWaterY = 1090 - Math.min(1, sceneTime / 6) * 95 * stormIntensity;

  return (
    <g>
      <defs>
        <linearGradient id="carDash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2736" />
          <stop offset="100%" stopColor="#0b1019" />
        </linearGradient>
      </defs>

      {/* Subtle rising water film inside cabin bottom */}
      <rect x={0} y={innerWaterY} width={1080} height={1920 - innerWaterY} fill="#0284c7" opacity={0.18} />

      {/* Car dashboard foreground (characters sit behind steering wheel & dash) */}
      <path d="M0 975 Q540 930 1080 975 V1920 H0 Z" fill="url(#carDash)" stroke="#334155" strokeWidth={4} />

      {/* Steering wheel on left side */}
      <g transform="translate(295 1095)">
        <circle cx={0} cy={0} r={126} fill="none" stroke="#0f172a" strokeWidth={24} />
        <circle cx={0} cy={0} r={126} fill="none" stroke="#475569" strokeWidth={4} />
        <line x1={-110} y1={8} x2={110} y2={8} stroke="#1f2937" strokeWidth={20} strokeLinecap="round" />
        <line x1={0} y1={12} x2={0} y2={116} stroke="#1f2937" strokeWidth={22} strokeLinecap="round" />
        <circle cx={0} cy={0} r={38} fill="#111827" stroke="#475569" strokeWidth={4} />
      </g>

      {/* Center console screen & blinking hazard triangle */}
      <g transform="translate(505 1015)">
        <rect x={0} y={0} width={290} height={175} rx={20} fill="#090f1a" stroke="#475569" strokeWidth={4} />
        <text x={145} y={42} fill="#38bdf8" fontSize={20} fontFamily="monospace" fontWeight="700" textAnchor="middle">
          JANELA ELÉTRICA
        </text>
        <text x={145} y={96} fill="#facc15" fontSize={46} fontFamily="monospace" fontWeight="900" textAnchor="middle">
          00:{String(secondsLeft).padStart(2, '0')}
        </text>
        <rect x={36} y={118} width={218} height={38} rx={10} fill="#450a0a" stroke="#ef4444" strokeWidth={2.5} opacity={hazardBlink} />
        <text x={145} y={143} fill="#fecaca" fontSize={18} fontFamily="monospace" fontWeight="800" textAnchor="middle">
          ▲ ALERTA DE ÁGUA
        </text>
      </g>

      {/* Blue underwater light vignette tint */}
      <rect x={0} y={0} width={1080} height={1920} fill="#0284c7" opacity={0.07 * stormIntensity} />
    </g>
  );
}
