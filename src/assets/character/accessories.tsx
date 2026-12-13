import React from 'react';
import type {AccessoryId} from '../../types';

const INK = '#141824';

export function HeadAccessory({id}: {id: AccessoryId}) {
  if (id === 'headset') {
    return (
      <g>
        {/* Headband */}
        <path d="M-54 -4 C-56 -64 56 -64 54 -4" fill="none" stroke="#2d3748" strokeWidth={8} strokeLinecap="round" />
        {/* Ear cups */}
        <rect x={-64} y={-18} width={18} height={34} rx={8} fill="#1f2937" stroke={INK} strokeWidth={3.5} />
        <rect x={46} y={-18} width={18} height={34} rx={8} fill="#1f2937" stroke={INK} strokeWidth={3.5} />
        {/* Boom mic */}
        <path d="M52 10 Q42 32 10 26" fill="none" stroke="#475569" strokeWidth={5} strokeLinecap="round" />
        <ellipse cx={8} cy={26} rx={7} ry={5} fill="#111827" stroke={INK} strokeWidth={2.5} />
      </g>
    );
  }
  if (id === 'pilot_cap') {
    return (
      <g transform="translate(0 -48)">
        <path d="M-54 12 L-44 -20 L44 -20 L54 12 Z" fill="#1e293b" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M-56 12 Q0 24 56 12 L48 22 Q0 30 -48 22 Z" fill="#0f172a" stroke={INK} strokeWidth={3.5} />
        <rect x={-48} y={4} width={96} height={8} fill="#facc15" />
        <polygon points="0,-13 4,-3 14,-3 6,3 9,12 0,6 -9,12 -6,3 -14,-3 -4,-3" fill="#facc15" stroke={INK} strokeWidth={1.8} />
      </g>
    );
  }
  if (id === 'helmet') {
    return (
      <g transform="translate(0 -44)">
        <path d="M-54 14 C-54 -34 54 -34 54 14 Z" fill="#facc15" stroke={INK} strokeWidth={4} />
        <rect x={-60} y={10} width={120} height={10} rx={5} fill="#eab308" stroke={INK} strokeWidth={3.5} />
        <path d="M-12 -20 L-12 10 M12 -20 L12 10" stroke="#ca8a04" strokeWidth={3.5} />
      </g>
    );
  }
  if (id === 'glasses') {
    return (
      <g stroke={INK} strokeWidth={3.5} fill="#93c5fd33">
        <rect x={-32} y={-16} width={28} height={22} rx={6} />
        <rect x={4} y={-16} width={28} height={22} rx={6} />
        <path d="M-4 -6 L4 -6" fill="none" />
      </g>
    );
  }
  return null;
}

export function TorsoAccessory({id}: {id: AccessoryId}) {
  if (id === 'lifejacket') {
    return (
      <g>
        <path d="M-32 4 L-10 4 L-10 92 L-34 86 Z" fill="#fb923c" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M10 4 L32 4 L34 86 L10 92 Z" fill="#fb923c" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        <rect x={-26} y={44} width={52} height={12} rx={4} fill="#1f2937" stroke={INK} strokeWidth={2.5} />
      </g>
    );
  }
  return null;
}
