import React from 'react';

export function computeLightning(sceneTime: number, flashes: number[] = [0.6, 3.2, 5.8]): number {
  let intensity = 0;
  for (const hit of flashes) {
    const dt = sceneTime - hit;
    if (dt >= 0 && dt < 0.45) {
      // Realistic double-flicker lightning envelope
      const primary = Math.exp(-dt * 18);
      const secondary = dt > 0.12 && dt < 0.36 ? Math.exp(-(dt - 0.14) * 20) * 0.85 : 0;
      intensity = Math.max(intensity, Math.min(1, primary + secondary));
    }
  }
  return intensity;
}

export function StormCockpit({
  time,
  sceneTime,
  stormIntensity = 1,
  lightningFrames = [0.55, 3.1, 5.7],
  horizonTilt = 0,
}: {
  time: number;
  sceneTime: number;
  stormIntensity?: number;
  lightningFrames?: number[];
  horizonTilt?: number;
}) {
  const flash = computeLightning(sceneTime, lightningFrames) * stormIntensity;
  const cloudShift = (time * 38) % 1080;
  const wiperAngle = Math.sin(time * 5.2) * 34;

  // Deterministic heavy rain streaks (64 drops)
  const drops = Array.from({length: 64}, (_, i) => {
    const seed = (i * 197 + 43) % 1000;
    const speed = 1100 + (seed % 450);
    const x0 = ((i * 83 + 29) % 1200) - 60;
    const y0 = ((time * speed + seed * 3.1) % 1050) - 80;
    const len = 42 + (seed % 34);
    return {x: x0 - y0 * 0.24, y: y0, len, alpha: 0.28 + (seed % 40) / 100};
  });

  return (
    <g>
      <defs>
        <linearGradient id="stormSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={flash > 0.35 ? '#4e6f9e' : '#090f1d'} />
          <stop offset="55%" stopColor={flash > 0.35 ? '#7ea6d8' : '#16233a'} />
          <stop offset="100%" stopColor={flash > 0.35 ? '#355075' : '#0e1729'} />
        </linearGradient>
        <linearGradient id="cockpitMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2736" />
          <stop offset="100%" stopColor="#0e131d" />
        </linearGradient>
      </defs>

      {/* Storm sky outside windshield */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#stormSky)" />

      {/* Rolling storm clouds */}
      <g opacity={0.85}>
        {[0, 1].map((loop) => (
          <g key={loop} transform={`translate(${-cloudShift + loop * 1080} 0)`}>
            <ellipse cx={220} cy={290} rx={290} ry={125} fill={flash > 0.3 ? '#466185' : '#121c30'} />
            <ellipse cx={640} cy={220} rx={340} ry={145} fill={flash > 0.3 ? '#3b5274' : '#0e1728'} />
            <ellipse cx={960} cy={340} rx={270} ry={120} fill={flash > 0.3 ? '#4d6a90' : '#16233b'} />
            <ellipse cx={420} cy={430} rx={360} ry={130} fill={flash > 0.3 ? '#334866' : '#0b1220'} opacity={0.8} />
          </g>
        ))}
      </g>

      {/* Jagged lightning bolt when flashing */}
      {flash > 0.18 && (
        <g opacity={flash}>
          <path
            d="M740 80 L680 260 L750 285 L645 520 L690 535 L590 770"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth={22}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.35}
          />
          <path
            d="M740 80 L680 260 L750 285 L645 520 L690 535 L590 770"
            fill="none"
            stroke="#ffffff"
            strokeWidth={7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M680 260 L615 355 L640 370 L585 450"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Heavy diagonal rain streaks outside glass */}
      {stormIntensity > 0.05 && (
        <g stroke="#bae6fd" strokeLinecap="round" opacity={stormIntensity}>
          {drops.map((d, i) => (
            <line
              key={i}
              x1={d.x}
              y1={d.y}
              x2={d.x - d.len * 0.25}
              y2={d.y + d.len}
              strokeWidth={2.4}
              opacity={d.alpha + flash * 0.3}
            />
          ))}
        </g>
      )}

      {/* Windshield glass reflection & wiper */}
      <g transform="translate(540 940)">
        <line
          x1={-220}
          y1={0}
          x2={-220 + Math.sin((wiperAngle * Math.PI) / 180) * 320}
          y2={-Math.cos((wiperAngle * Math.PI) / 180) * 320}
          stroke="#0f172a"
          strokeWidth={10}
          strokeLinecap="round"
        />
      </g>

      {/* Cockpit windshield frame & pillars */}
      <path
        d="M0 0 H1080 V180 L940 240 H140 L0 180 Z"
        fill="url(#cockpitMetal)"
        stroke="#334155"
        strokeWidth={3}
      />
      {/* Left, center, right pillars */}
      <polygon points="0,170 95,220 65,980 0,980" fill="#111827" stroke="#283548" strokeWidth={3} />
      <polygon points="1080,170 985,220 1015,980 1080,980" fill="#111827" stroke="#283548" strokeWidth={3} />
      <rect x={522} y={220} width={36} height={740} fill="#111827" stroke="#283548" strokeWidth={3} />
    </g>
  );
}

export function StormCockpitForeground({
  time,
  sceneTime,
  stormIntensity = 1,
  lightningFrames = [0.55, 3.1, 5.7],
  horizonTilt = 0,
}: {
  time: number;
  sceneTime: number;
  stormIntensity?: number;
  lightningFrames?: number[];
  horizonTilt?: number;
}) {
  const flash = computeLightning(sceneTime, lightningFrames) * stormIntensity;
  const warningPulse = 0.45 + 0.55 * Math.abs(Math.sin(time * 7.5));

  return (
    <g>
      <defs>
        <linearGradient id="cockpitMetalFg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2736" />
          <stop offset="100%" stopColor="#0e131d" />
        </linearGradient>
        <linearGradient id="flashGlowFg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity={flash * 0.48} />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity={flash * 0.14} />
        </linearGradient>
      </defs>

      {/* Glareshield / Lower cockpit dashboard */}
      <path
        d="M0 950 L1080 950 L1080 1920 L0 1920 Z"
        fill="url(#cockpitMetalFg)"
        stroke="#334155"
        strokeWidth={4}
      />
      <rect x={40} y={962} width={1000} height={36} rx={12} fill="#0b101b" stroke="#334155" strokeWidth={2} />

      {/* Master warning & autopilot status LEDs on glareshield */}
      <rect x={88} y={970} width={66} height={20} rx={5} fill="#ef4444" opacity={warningPulse} />
      <rect x={168} y={970} width={66} height={20} rx={5} fill="#f59e0b" opacity={0.5 + warningPulse * 0.4} />
      <rect x={450} y={970} width={180} height={20} rx={5} fill="#0f291e" stroke="#22c55e" strokeWidth={2} />
      <text x={540} y={985} fill="#4ade80" fontSize={14} fontFamily="monospace" fontWeight="700" textAnchor="middle">
        A/P ENGAGED
      </text>

      {/* Primary Flight Display (Artificial Horizon) */}
      <g transform="translate(110 1030)">
        <rect x={0} y={0} width={250} height={210} rx={16} fill="#090d16" stroke="#475569" strokeWidth={4} />
        <clipPath id="pfdClip">
          <rect x={12} y={12} width={226} height={186} rx={10} />
        </clipPath>
        <g clipPath="url(#pfdClip)">
          <g transform={`translate(125 105) rotate(${horizonTilt + Math.sin(time * 2.4) * 2.2})`}>
            <rect x={-200} y={-200} width={400} height={200} fill="#1d6fa5" />
            <rect x={-200} y={0} width={400} height={200} fill="#6b4423" />
            <line x1={-200} y1={0} x2={200} y2={0} stroke="#ffffff" strokeWidth={3} />
          </g>
          <path d="M85 105 H112 M138 105 H165" stroke="#facc15" strokeWidth={5} strokeLinecap="round" />
          <rect x={120} y={100} width={10} height={10} fill="#facc15" />
        </g>
      </g>

      {/* Center Navigation Radar Display */}
      <g transform="translate(415 1030)">
        <rect x={0} y={0} width={250} height={210} rx={16} fill="#070c14" stroke="#475569" strokeWidth={4} />
        <path d="M125 180 L45 45 A145 145 0 0 1 205 45 Z" fill="#0f293a" opacity={0.55} />
        {/* Storm weather cells on radar */}
        <ellipse cx={108} cy={88} rx={36} ry={22} fill="#ef4444" opacity={0.65} />
        <ellipse cx={114} cy={92} rx={22} ry={14} fill="#facc15" opacity={0.75} />
        <ellipse cx={162} cy={112} rx={28} ry={16} fill="#22c55e" opacity={0.55} />
        <line x1={125} y1={180} x2={125} y2={35} stroke="#38bdf8" strokeWidth={2} strokeDasharray="6 6" />
        <polygon points="125,165 117,185 133,185" fill="#ffffff" />
      </g>

      {/* Right Engine / Warning Display */}
      <g transform="translate(720 1030)">
        <rect x={0} y={0} width={250} height={210} rx={16} fill="#090d16" stroke="#475569" strokeWidth={4} />
        <text x={22} y={44} fill="#38bdf8" fontSize={20} fontFamily="monospace" fontWeight="700">ALT 32,000 FT</text>
        <text x={22} y={78} fill="#4ade80" fontSize={20} fontFamily="monospace" fontWeight="700">SPD 280 KTS</text>
        <text x={22} y={118} fill="#facc15" fontSize={19} fontFamily="monospace" fontWeight="700">VHF 121.500</text>
        <rect x={20} y={142} width={210} height={44} rx={8} fill="#450a0a" stroke="#ef4444" strokeWidth={2.5} opacity={0.6 + warningPulse * 0.4} />
        <text x={125} y={171} fill="#fca5a5" fontSize={20} fontFamily="monospace" fontWeight="700" textAnchor="middle">
          WEATHER ALERT
        </text>
      </g>

      {/* Dynamic lightning ambient wash across entire cockpit & characters */}
      {flash > 0.02 && <rect x={0} y={0} width={1080} height={1920} fill="url(#flashGlowFg)" />}
    </g>
  );
}
