import React from 'react';
import {computeLightning} from './StormCockpit';

/**
 * Cenário de aproximação e pouso em pista de aeroporto na chuva/noite.
 */
export function SkyRunway({
  time,
  sceneTime,
  stormIntensity = 0.65,
  lightningFrames = [1.2, 4.4],
}: {
  time: number;
  sceneTime: number;
  stormIntensity?: number;
  lightningFrames?: number[];
}) {
  const flash = computeLightning(sceneTime, lightningFrames) * stormIntensity;
  const dashOffset = (time * 360) % 120;

  const drops = Array.from({length: 44}, (_, i) => {
    const seed = (i * 173 + 19) % 1000;
    const x = ((i * 97 + 40) % 1180) - 50;
    const y = ((time * (1000 + (seed % 350)) + seed * 4) % 1920) - 50;
    return {x: x - y * 0.16, y, len: 36 + (seed % 26)};
  });

  return (
    <g>
      <defs>
        <linearGradient id="runwaySky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={flash > 0.3 ? '#3b567e' : '#060c1a'} />
          <stop offset="56%" stopColor={flash > 0.3 ? '#6284b5' : '#132038'} />
          <stop offset="100%" stopColor="#09101d" />
        </linearGradient>
      </defs>

      <rect x={0} y={0} width={1080} height={1920} fill="url(#runwaySky)" />

      {/* Ground horizon */}
      <rect x={0} y={1080} width={1080} height={840} fill="#0c1522" />

      {/* Runway trapezoid in perspective */}
      <polygon points="480,1080 600,1080 960,1920 120,1920" fill="#1e293b" stroke="#334155" strokeWidth={4} />

      {/* Moving runway centerline */}
      <line
        x1={540}
        y1={1095}
        x2={540}
        y2={1920}
        stroke="#f8fafc"
        strokeWidth={10}
        strokeDasharray="55 65"
        strokeDashoffset={-dashOffset}
      />

      {/* Glowing runway edge lights */}
      {Array.from({length: 8}, (_, i) => {
        const p = (i + 0.5) / 8;
        const y = 1100 + p * p * 790;
        const leftX = 480 - p * p * 355;
        const rightX = 600 + p * p * 355;
        const r = 4 + p * 8;
        return (
          <g key={i}>
            <circle cx={leftX} cy={y} r={r * 2.2} fill="#facc15" opacity={0.22} />
            <circle cx={leftX} cy={y} r={r} fill="#fef08a" />
            <circle cx={rightX} cy={y} r={r * 2.2} fill="#facc15" opacity={0.22} />
            <circle cx={rightX} cy={y} r={r} fill="#fef08a" />
          </g>
        );
      })}

      {/* PAPI approach lights on left of runway */}
      <g transform="translate(275 1110)">
        <circle cx={0} cy={0} r={8} fill="#ffffff" />
        <circle cx={26} cy={0} r={8} fill="#ffffff" />
        <circle cx={52} cy={0} r={8} fill="#ef4444" />
        <circle cx={78} cy={0} r={8} fill="#ef4444" />
      </g>

      {/* Rain overlay */}
      {stormIntensity > 0.05 && (
        <g stroke="#bae6fd" strokeWidth={2} strokeLinecap="round" opacity={0.35 * stormIntensity}>
          {drops.map((d, i) => (
            <line key={i} x1={d.x} y1={d.y} x2={d.x - d.len * 0.18} y2={d.y + d.len} />
          ))}
        </g>
      )}

      {flash > 0.05 && <rect x={0} y={0} width={1080} height={1920} fill="#e0f2fe" opacity={flash * 0.25} />}
    </g>
  );
}
