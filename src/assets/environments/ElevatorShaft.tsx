import React from 'react';

export function computeFlicker(time: number, intensity = 1): number {
  const pulse = 0.55 + 0.45 * Math.sin(time * 9.5);
  const glitch = Math.sin(time * 37.3) * Math.sin(time * 19.1) > 0.72 ? 0.15 : 1;
  return Math.max(0.15, Math.min(1, pulse * glitch * intensity));
}

export function ElevatorShaft({
  time,
  sceneTime,
  stormIntensity = 1,
}: {
  time: number;
  sceneTime: number;
  stormIntensity?: number;
}) {
  const flicker = computeFlicker(time, stormIntensity);
  const shaftOffset = (time * 1450) % 240;
  const floorNum = Math.max(1, 38 - Math.floor(sceneTime * 5.2));
  const floorLabel = String(floorNum).padStart(2, '0');

  // Flying orange-yellow sparks outside the elevator glass/grille
  const sparks = Array.from({length: 28}, (_, i) => {
    const seed = (i * 173 + 31) % 1000;
    const speed = 1300 + (seed % 600);
    const x = 140 + ((i * 79 + 41) % 800);
    const y = 1320 - ((time * speed + seed * 4.3) % 1080);
    const len = 28 + (seed % 38);
    return {x, y, len, hot: i % 3 === 0};
  });

  return (
    <g>
      <defs>
        <linearGradient id="shaftBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090b10" />
          <stop offset="50%" stopColor="#141923" />
          <stop offset="100%" stopColor="#090c12" />
        </linearGradient>
        <linearGradient id="steelWall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1e2633" />
          <stop offset="50%" stopColor="#2c374a" />
          <stop offset="100%" stopColor="#171e29" />
        </linearGradient>
        <radialGradient id="emergGlow" cx="50%" cy="18%" r="65%">
          <stop offset="0%" stopColor="#ef4444" stopOpacity={0.34 * flicker} />
          <stop offset="55%" stopColor="#dc2626" stopOpacity={0.1 * flicker} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Dark concrete shaft rushing upward behind glass window */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#shaftBg)" />

      {/* Rushing shaft floor slabs & guide rails */}
      <g opacity={0.55}>
        <rect x={170} y={0} width={22} height={1920} fill="#334155" />
        <rect x={888} y={0} width={22} height={1920} fill="#334155" />
        {Array.from({length: 10}, (_, i) => {
          const y = 1800 - ((i * 240 + shaftOffset) % 2160) + 120;
          return (
            <g key={i}>
              <rect x={130} y={y} width={820} height={18} fill="#1e293b" opacity={0.7} />
              <line x1={130} y1={y + 18} x2={950} y2={y + 18} stroke="#475569" strokeWidth={2} opacity={0.45} />
            </g>
          );
        })}
      </g>

      {/* High-speed vertical motion lines & metal sparks rushing UP as cabin falls DOWN */}
      <g strokeLinecap="round" opacity={stormIntensity}>
        {sparks.map((s, i) => (
          <line
            key={i}
            x1={s.x}
            y1={s.y}
            x2={s.x + (i % 2 === 0 ? 4 : -4)}
            y2={s.y - s.len}
            stroke={s.hot ? '#fde047' : '#f97316'}
            strokeWidth={s.hot ? 3.5 : 2.2}
            opacity={0.75}
          />
        ))}
      </g>

      {/* Elevator cabin outer steel walls & ceiling */}
      <rect x={0} y={0} width={120} height={1920} fill="url(#steelWall)" stroke="#334155" strokeWidth={3} />
      <rect x={960} y={0} width={120} height={1920} fill="url(#steelWall)" stroke="#334155" strokeWidth={3} />
      <rect x={0} y={0} width={1080} height={195} fill="#141a24" stroke="#334155" strokeWidth={3} />

      {/* Twin flickering emergency beacons on upper cabin corners (clear of StepTracker & headline) */}
      <g>
        <rect x={148} y={222} width={86} height={24} rx={12} fill="#450a0a" stroke="#7f1d1d" strokeWidth={3} />
        <rect x={156} y={228} width={70} height={12} rx={6} fill="#f87171" opacity={flicker} />
        <rect x={846} y={222} width={86} height={24} rx={12} fill="#450a0a" stroke="#7f1d1d" strokeWidth={3} />
        <rect x={854} y={228} width={70} height={12} rx={6} fill="#f87171" opacity={flicker} />
      </g>

      {/* Glass safety window frame & vertical bars */}
      <rect x={120} y={195} width={840} height={1110} fill="none" stroke="#475569" strokeWidth={8} />
      <line x1={390} y1={195} x2={390} y2={1305} stroke="#1f2937" strokeWidth={8} opacity={0.75} />
      <line x1={690} y1={195} x2={690} y2={1305} stroke="#1f2937" strokeWidth={8} opacity={0.75} />

      {/* Digital plummeting floor display (top-right inside cabin) */}
      <g transform="translate(745 555)">
        <rect x={0} y={0} width={185} height={120} rx={18} fill="#090d14" stroke="#475569" strokeWidth={4} />
        <text x={92} y={32} fill="#94a3b8" fontSize={18} fontFamily="monospace" fontWeight="700" textAnchor="middle">
          ANDAR
        </text>
        {/* Down arrow + rapid red floor counter */}
        <polygon points="36,64 56,64 46,88" fill="#ef4444" opacity={flicker} />
        <text x={118} y={96} fill="#ef4444" fontSize={62} fontFamily="monospace" fontWeight="900" textAnchor="middle">
          {floorLabel}
        </text>
      </g>

      {/* Compact side elevator button panel (left wall) */}
      <g transform="translate(148 545)">
        <rect x={0} y={0} width={96} height={212} rx={16} fill="#111827" stroke="#475569" strokeWidth={4} />
        {[0, 1, 2].map((row) => (
          <g key={row}>
            <circle cx={32} cy={38 + row * 40} r={11} fill="#1e293b" stroke="#64748b" strokeWidth={2.5} />
            <circle cx={66} cy={38 + row * 40} r={11} fill="#1e293b" stroke="#64748b" strokeWidth={2.5} />
          </g>
        ))}
        {/* Flashing red ALARM button */}
        <rect x={18} y={154} width={60} height={40} rx={10} fill="#7f1d1d" stroke="#ef4444" strokeWidth={3} opacity={0.5 + flicker * 0.5} />
        <text x={48} y={180} fill="#fecaca" fontSize={14} fontFamily="monospace" fontWeight="800" textAnchor="middle">
          SOS
        </text>
      </g>

      {/* Cabin metal floor (perspective trapezoid) */}
      <polygon points="120,1305 960,1305 1080,1920 0,1920" fill="#18202d" stroke="#334155" strokeWidth={4} />
      <line x1={120} y1={1305} x2={960} y2={1305} stroke="#64748b" strokeWidth={5} />
      {/* Floor tile grid */}
      <g stroke="#334155" strokeWidth={2} opacity={0.5}>
        <line x1={330} y1={1305} x2={210} y2={1920} />
        <line x1={540} y1={1305} x2={540} y2={1920} />
        <line x1={750} y1={1305} x2={870} y2={1920} />
        <line x1={82} y1={1470} x2={998} y2={1470} />
        <line x1={48} y1={1660} x2={1032} y2={1660} />
      </g>

      {/* Emergency red ceiling light wash */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#emergGlow)" />
    </g>
  );
}

export function ElevatorShaftForeground({
  time,
  stormIntensity = 1,
}: {
  time: number;
  stormIntensity?: number;
}) {
  const flicker = computeFlicker(time, stormIntensity);
  return (
    <g>
      {/* Subtle overhead red emergency flash across characters */}
      <rect x={0} y={0} width={1080} height={1920} fill="#ef4444" opacity={0.07 * flicker} />
    </g>
  );
}
