import React from 'react';
import type {AccessoryId, ExpressionId, PoseId} from '../../types';
import {FaceExpression} from './expressions';
import {getPose} from './poses';
import {HeadAccessory, TorsoAccessory} from './accessories';

const INK = '#141824';

export type MascotProps = {
  expression: ExpressionId;
  pose: PoseId;
  time: number;
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  hideShadow?: boolean;
  flipX?: boolean;
  shirtColor?: string;
  accessories?: AccessoryId[];
};

/**
 * Mascote 2D modular estilo Roms Animation evoluído.
 * Todos os episódios reutilizam este rig — basta trocar expression, pose, rotation e accessories.
 */
export function Mascot({
  expression,
  pose,
  time,
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
  hideShadow = false,
  flipX = false,
  shirtColor = '#2f7cf6',
  accessories = [],
}: MascotProps) {
  const limb = getPose(pose, time);
  const seated = pose === 'seated_pilot' || pose === 'fainted_pilot' || pose === 'swimming' || pose === 'falling' || pose === 'lying_flat';
  const dir = flipX ? -1 : 1;

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale * dir} ${scale})`}>
      {/* Ground shadow (only when standing and not hidden) */}
      {!seated && !hideShadow && <ellipse cx={0} cy={184} rx={52} ry={11} fill="#000000" opacity={0.28} />}

      <g transform={`translate(0 ${limb.bodyY}) rotate(${limb.bodyTilt} 0 80)`}>
        {/* Legs */}
        <g stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none">
          <path d={`M-16 92 L${limb.leftLeg[0]} ${limb.leftLeg[1]}`} />
          <path d={`M16 92 L${limb.rightLeg[0]} ${limb.rightLeg[1]}`} />
        </g>
        {!seated && (
          <g fill="#1f2937" stroke={INK} strokeWidth={3}>
            <ellipse cx={limb.leftLeg[0] - 4} cy={limb.leftLeg[1] + 2} rx={16} ry={7} />
            <ellipse cx={limb.rightLeg[0] + 4} cy={limb.rightLeg[1] + 2} rx={16} ry={7} />
          </g>
        )}

        {/* Back arm (left) */}
        <path
          d={`M-28 16 Q${limb.leftArm[0]} ${limb.leftArm[1]} ${limb.leftArm[2]} ${limb.leftArm[3]}`}
          fill="none"
          stroke={INK}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <circle cx={limb.leftArm[2]} cy={limb.leftArm[3]} r={8.5} fill="#ffffff" stroke={INK} strokeWidth={3.5} />

        {/* Capsule torso */}
        <rect
          x={-34}
          y={0}
          width={68}
          height={102}
          rx={30}
          fill={shirtColor}
          stroke={INK}
          strokeWidth={5}
        />
        {/* Subtle shirt highlight */}
        <path d="M-20 16 Q-20 56 -16 84" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.22} fill="none" />

        {/* Pilot uniform tie when wearing pilot_cap */}
        {accessories.includes('pilot_cap') && (
          <g>
            <polygon points="-14,4 0,20 14,4" fill="#ffffff" stroke={INK} strokeWidth={2.5} />
            <polygon points="-5,14 5,14 7,62 0,72 -7,62" fill="#0f172a" stroke={INK} strokeWidth={2} />
            <rect x={-32} y={4} width={18} height={10} rx={3} fill="#0f172a" />
            <rect x={14} y={4} width={18} height={10} rx={3} fill="#0f172a" />
            <path d="M-30 9 L-16 9 M16 9 L30 9" stroke="#facc15" strokeWidth={2.5} />
          </g>
        )}

        {accessories.map((acc) => (
          <TorsoAccessory key={`torso-${acc}`} id={acc} />
        ))}

        {/* Front arm (right) */}
        <path
          d={`M28 16 Q${limb.rightArm[0]} ${limb.rightArm[1]} ${limb.rightArm[2]} ${limb.rightArm[3]}`}
          fill="none"
          stroke={INK}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <circle cx={limb.rightArm[2]} cy={limb.rightArm[3]} r={8.5} fill="#ffffff" stroke={INK} strokeWidth={3.5} />

        {/* Head group */}
        <g transform={`translate(0 -52) rotate(${limb.headTilt} 0 42)`}>
          {/* Oval head */}
          <ellipse cx={0} cy={0} rx={52} ry={58} fill="#ffffff" stroke={INK} strokeWidth={5} />
          {/* Soft cheek shading */}
          <path d="M32 -36 C48 -14 48 26 24 46" fill="none" stroke="#dbe6f5" strokeWidth={8} strokeLinecap="round" opacity={0.55} />
          {/* Signature hair tuft (hidden if pilot_cap or helmet covers top) */}
          {!accessories.includes('pilot_cap') && !accessories.includes('helmet') && (
            <path
              d="M-50 -24 C-52 -66 12 -74 44 -48 C54 -40 54 -26 42 -26 C22 -30 -16 -34 -50 -24 Z"
              fill="#3b261d"
              stroke={INK}
              strokeWidth={4.5}
              strokeLinejoin="round"
            />
          )}
          <FaceExpression expression={expression} time={time} />
          {accessories.map((acc) => (
            <HeadAccessory key={`head-${acc}`} id={acc} />
          ))}
        </g>
      </g>
    </g>
  );
}
