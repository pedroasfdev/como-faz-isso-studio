import React from 'react';
import type {ExpressionId} from '../../types';

const INK = '#141824';

export function FaceExpression({expression, time}: {expression: ExpressionId; time: number}) {
  // Subtle natural eye blink every ~3.4s (skipped for closed-eye expressions)
  const blinkPhase = (time * 1.0) % 3.4;
  const blinking =
    blinkPhase > 3.25 &&
    !['happy', 'proud', 'fainted', 'dizzy', 'shocked'].includes(expression);

  const eyeScaleY = blinking ? 0.12 : 1;

  if (expression === 'fainted') {
    return (
      <g stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none">
        {/* X eyes */}
        <path d="M-24 -10 L-10 4 M-10 -10 L-24 4" />
        <path d="M10 -10 L24 4 M24 -10 L10 4" />
        {/* Open slack mouth + tongue */}
        <path d="M-12 22 Q0 16 12 22" />
        <path d="M2 20 Q8 34 15 24" fill="#ff7a8a" strokeWidth={3} />
      </g>
    );
  }

  if (expression === 'shocked') {
    return (
      <g>
        <g stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M-28 -24 Q-16 -32 -6 -24" />
          <path d="M6 -24 Q16 -32 28 -24" />
        </g>
        <circle cx={-16} cy={-4} r={10} fill="#ffffff" stroke={INK} strokeWidth={3.5} />
        <circle cx={16} cy={-4} r={10} fill="#ffffff" stroke={INK} strokeWidth={3.5} />
        <circle cx={-16} cy={-4} r={3.5} fill={INK} />
        <circle cx={16} cy={-4} r={3.5} fill={INK} />
        <ellipse cx={0} cy={22} rx={12} ry={15} fill="#2a1628" stroke={INK} strokeWidth={3.5} />
        <ellipse cx={0} cy={30} rx={7} ry={5} fill="#ff7a8a" />
      </g>
    );
  }

  if (expression === 'worried' || expression === 'sweating') {
    const dropY = (time * 36) % 24;
    return (
      <g>
        <g stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M-28 -18 L-8 -25" />
          <path d="M28 -18 L8 -25" />
        </g>
        <g transform={`scale(1 ${eyeScaleY})`}>
          <circle cx={-16} cy={-5} r={6.5} fill={INK} />
          <circle cx={16} cy={-5} r={6.5} fill={INK} />
          <circle cx={-18} cy={-7} r={2} fill="#fff" />
          <circle cx={14} cy={-7} r={2} fill="#fff" />
        </g>
        <path d="M-14 23 Q0 14 14 23" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        {expression === 'sweating' && (
          <path
            d={`M36 ${-26 + dropY} C30 ${-16 + dropY} 30 ${-8 + dropY} 36 ${-8 + dropY} C42 ${-8 + dropY} 42 ${-16 + dropY} 36 ${-26 + dropY} Z`}
            fill="#66d9ff"
            stroke={INK}
            strokeWidth={2.5}
          />
        )}
      </g>
    );
  }

  if (expression === 'determined') {
    return (
      <g>
        <g stroke={INK} strokeWidth={4.5} strokeLinecap="round" fill="none">
          <path d="M-28 -22 L-6 -14" />
          <path d="M28 -22 L6 -14" />
        </g>
        <g transform={`scale(1 ${eyeScaleY})`}>
          <ellipse cx={-16} cy={-4} rx={6.5} ry={5.5} fill={INK} />
          <ellipse cx={16} cy={-4} rx={6.5} ry={5.5} fill={INK} />
          <circle cx={-14} cy={-6} r={2} fill="#fff" />
          <circle cx={18} cy={-6} r={2} fill="#fff" />
        </g>
        <path d="M-12 20 Q0 24 14 18" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  }

  if (expression === 'happy' || expression === 'proud') {
    return (
      <g>
        <g stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M-26 -4 Q-16 -16 -6 -4" />
          <path d="M6 -4 Q16 -16 26 -4" />
        </g>
        <ellipse cx={-26} cy={10} rx={7} ry={4} fill="#ff8fa3" opacity={0.55} />
        <ellipse cx={26} cy={10} rx={7} ry={4} fill="#ff8fa3" opacity={0.55} />
        {expression === 'happy' ? (
          <path d="M-16 14 Q0 34 16 14 Z" fill="#2a1628" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        ) : (
          <path d="M-15 16 Q0 28 15 16" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        )}
      </g>
    );
  }

  if (expression === 'curious' || expression === 'thinking') {
    return (
      <g>
        <g stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M-26 -18 L-8 -20" />
          <path d="M6 -24 Q16 -30 26 -22" />
        </g>
        <g transform={`scale(1 ${eyeScaleY})`}>
          <circle cx={-16} cy={-5} r={6} fill={INK} />
          <circle cx={16} cy={-7} r={7} fill={INK} />
          <circle cx={-14} cy={-7} r={2} fill="#fff" />
          <circle cx={18} cy={-9} r={2.2} fill="#fff" />
        </g>
        {expression === 'thinking' ? (
          <path d="M-10 21 Q2 17 12 21" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        ) : (
          <circle cx={4} cy={22} r={6.5} fill="#2a1628" stroke={INK} strokeWidth={3.5} />
        )}
      </g>
    );
  }

  if (expression === 'skeptical' || expression === 'smug') {
    return (
      <g>
        <g stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M-27 -16 L-7 -18" />
          <path d="M7 -24 Q17 -30 27 -20" />
        </g>
        <g transform={`scale(1 ${eyeScaleY})`}>
          <ellipse cx={-16} cy={-5} rx={6.5} ry={4.5} fill={INK} />
          <ellipse cx={16} cy={-5} rx={6.5} ry={5.5} fill={INK} />
        </g>
        <path
          d={expression === 'smug' ? 'M-14 19 Q4 28 18 14' : 'M-14 20 L14 17'}
          fill="none"
          stroke={INK}
          strokeWidth={4}
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (expression === 'dizzy') {
    const spin = time * 240;
    return (
      <g stroke={INK} strokeWidth={3.5} strokeLinecap="round" fill="none">
        <g transform={`translate(-16 -5) rotate(${spin})`}>
          <path d="M0 0 m-8 0 a8 8 0 1 0 16 0 a6 6 0 1 0 -12 0 a3 3 0 1 0 6 0" />
        </g>
        <g transform={`translate(16 -5) rotate(${-spin})`}>
          <path d="M0 0 m-8 0 a8 8 0 1 0 16 0 a6 6 0 1 0 -12 0 a3 3 0 1 0 6 0" />
        </g>
        <path d="M-14 22 Q-7 15 0 22 T14 22" />
      </g>
    );
  }

  // neutral default
  return (
    <g>
      <g stroke={INK} strokeWidth={3.5} strokeLinecap="round" fill="none">
        <path d="M-25 -18 Q-16 -22 -7 -18" />
        <path d="M7 -18 Q16 -22 25 -18" />
      </g>
      <g transform={`scale(1 ${eyeScaleY})`}>
        <circle cx={-16} cy={-5} r={6} fill={INK} />
        <circle cx={16} cy={-5} r={6} fill={INK} />
        <circle cx={-14} cy={-7} r={2} fill="#fff" />
        <circle cx={18} cy={-7} r={2} fill="#fff" />
      </g>
      <path d="M-12 19 Q0 25 12 19" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}
