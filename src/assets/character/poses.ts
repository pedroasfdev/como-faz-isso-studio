import type {PoseId} from '../../types';

export type LimbState = {
  bodyY: number;
  bodyTilt: number;
  headTilt: number;
  leftArm: [number, number, number, number]; // elbowX, elbowY, handX, handY (shoulder at -30, 12)
  rightArm: [number, number, number, number]; // shoulder at 30, 12
  leftLeg: [number, number]; // footX, footY (hip at -16, 98)
  rightLeg: [number, number]; // hip at 16, 98
};

export function getPose(pose: PoseId, time: number): LimbState {
  const breathe = Math.sin(time * 3.4) * 3;
  const sway = Math.sin(time * 2.2) * 2.5;

  switch (pose) {
    case 'pointing_right':
      return {
        bodyY: breathe,
        bodyTilt: 4,
        headTilt: 3,
        leftArm: [-52, 46, -42, 74],
        rightArm: [72, -4, 118, -22 + Math.sin(time * 7) * 5],
        leftLeg: [-28, 178],
        rightLeg: [30, 178],
      };
    case 'pointing_left':
      return {
        bodyY: breathe,
        bodyTilt: -4,
        headTilt: -3,
        leftArm: [-72, -4, -118, -22 + Math.sin(time * 7) * 5],
        rightArm: [52, 46, 42, 74],
        leftLeg: [-30, 178],
        rightLeg: [28, 178],
      };
    case 'shrug':
      return {
        bodyY: breathe,
        bodyTilt: sway * 0.5,
        headTilt: 7,
        leftArm: [-68, 34, -84, 6 + Math.sin(time * 5) * 4],
        rightArm: [68, 34, 84, 6 + Math.sin(time * 5) * 4],
        leftLeg: [-26, 178],
        rightLeg: [26, 178],
      };
    case 'hands_up_panic': {
      const jitter = Math.sin(time * 22) * 5;
      return {
        bodyY: Math.abs(Math.sin(time * 10)) * -8,
        bodyTilt: Math.sin(time * 14) * 4,
        headTilt: Math.sin(time * 16) * 5,
        leftArm: [-68, -14 + jitter, -88, -68 - jitter],
        rightArm: [68, -14 - jitter, 88, -68 + jitter],
        leftLeg: [-36, 178],
        rightLeg: [36, 178],
      };
    }
    case 'holding_radio':
      return {
        bodyY: breathe * 0.8,
        bodyTilt: 3,
        headTilt: -4,
        leftArm: [-52, 48, -36, 72],
        rightArm: [64, 22, 44, -22 + Math.sin(time * 5) * 3],
        leftLeg: [-24, 178],
        rightLeg: [26, 178],
      };
    case 'pressing_button':
      return {
        bodyY: breathe * 0.6,
        bodyTilt: 8,
        headTilt: 5,
        leftArm: [-46, 52, -32, 82],
        rightArm: [72, 16, 114, 10 + Math.sin(time * 8) * 6],
        leftLeg: [-28, 178],
        rightLeg: [32, 178],
      };
    case 'eureka':
      return {
        bodyY: Math.sin(time * 6) * -5,
        bodyTilt: -2,
        headTilt: -5,
        leftArm: [-54, 46, -42, 74],
        rightArm: [62, -16, 68, -82 + Math.sin(time * 8) * 4],
        leftLeg: [-24, 178],
        rightLeg: [24, 178],
      };
    case 'walking': {
      const step = Math.sin(time * 8.5);
      return {
        bodyY: Math.abs(step) * -8,
        bodyTilt: 5,
        headTilt: 2,
        leftArm: [-42 + step * 26, 48, -34 + step * 44, 80],
        rightArm: [42 - step * 26, 48, 34 - step * 44, 80],
        leftLeg: [-18 - step * 32, 178 - Math.max(0, step) * 14],
        rightLeg: [18 + step * 32, 178 - Math.max(0, -step) * 14],
      };
    }
    case 'running': {
      const step = Math.sin(time * 14);
      return {
        bodyY: Math.abs(step) * -14,
        bodyTilt: 14,
        headTilt: 4,
        leftArm: [-52 + step * 38, 36, -24 + step * 58, 56],
        rightArm: [52 - step * 38, 36, 24 - step * 58, 56],
        leftLeg: [-24 - step * 46, 176 - Math.max(0, step) * 24],
        rightLeg: [24 + step * 46, 176 - Math.max(0, -step) * 24],
      };
    }
    case 'seated_pilot':
      return {
        bodyY: breathe * 0.5,
        bodyTilt: 0,
        headTilt: sway * 0.5,
        leftArm: [-58, 42, -46, 68],
        rightArm: [58, 42, 46, 68],
        leftLeg: [-26, 134],
        rightLeg: [26, 134],
      };
    case 'fainted_pilot':
      return {
        bodyY: 22,
        bodyTilt: -26,
        headTilt: -28,
        leftArm: [-68, 62, -74, 112],
        rightArm: [24, 68, 42, 110],
        leftLeg: [-26, 136],
        rightLeg: [26, 136],
      };
    case 'swimming': {
      const kick = Math.sin(time * 16);
      const stroke = Math.sin(time * 8);
      return {
        bodyY: Math.sin(time * 6) * 5,
        bodyTilt: 6 + stroke * 4,
        headTilt: -8,
        leftArm: [-60 + stroke * 25, -18, -78 + stroke * 35, -56],
        rightArm: [60 - stroke * 25, -18, 78 - stroke * 35, -56],
        leftLeg: [-18 + kick * 24, 174 + kick * 12],
        rightLeg: [18 - kick * 24, 174 - kick * 12],
      };
    }
    case 'falling': {
      const flail = Math.sin(time * 18);
      return {
        bodyY: Math.sin(time * 8) * 10,
        bodyTilt: flail * 12,
        headTilt: -flail * 10,
        leftArm: [-72, -24 + flail * 24, -104, -64 - flail * 28],
        rightArm: [72, -24 - flail * 24, 104, -64 + flail * 28],
        leftLeg: [-48 + flail * 18, 152 - flail * 16],
        rightLeg: [48 - flail * 18, 152 + flail * 16],
      };
    }
    case 'lying_flat':
      return {
        bodyY: 0,
        bodyTilt: 0,
        headTilt: 0,
        leftArm: [-64, -18, -96, -54],
        rightArm: [64, -18, 96, -54],
        leftLeg: [-42, 176],
        rightLeg: [42, 176],
      };
    case 'crawling': {
      const pull = Math.sin(time * 9);
      return {
        bodyY: Math.abs(pull) * -4,
        bodyTilt: 10,
        headTilt: -10,
        leftArm: [-52, -20 + pull * 28, -44, -66 + pull * 34],
        rightArm: [52, -20 - pull * 28, 44, -66 - pull * 34],
        leftLeg: [-24, 168 + pull * 16],
        rightLeg: [24, 168 - pull * 16],
      };
    }
    case 'punching': {
      const jab = Math.max(0, Math.sin(time * 12));
      return {
        bodyY: -jab * 6,
        bodyTilt: 10 + jab * 10,
        headTilt: -4,
        leftArm: [-52, 34, -22, 48],
        rightArm: [56 + jab * 36, 12, 74 + jab * 68, 4 - jab * 12],
        leftLeg: [-36, 178],
        rightLeg: [38, 178],
      };
    }
    case 'ducking':
      return {
        bodyY: 28,
        bodyTilt: 16,
        headTilt: 14,
        leftArm: [-54, -22, -24, -62],
        rightArm: [54, -22, 24, -62],
        leftLeg: [-34, 156],
        rightLeg: [34, 156],
      };
    case 'celebrating': {
      const jump = Math.abs(Math.sin(time * 9));
      return {
        bodyY: -jump * 24,
        bodyTilt: Math.sin(time * 9) * 5,
        headTilt: -4,
        leftArm: [-66, -24, -84, -84 - jump * 10],
        rightArm: [66, -24, 84, -84 - jump * 10],
        leftLeg: [-34, 172 - jump * 14],
        rightLeg: [34, 172 - jump * 14],
      };
    }
    case 'facepalm':
      return {
        bodyY: breathe,
        bodyTilt: -4,
        headTilt: 8,
        leftArm: [-48, 48, -36, 80],
        rightArm: [58, 4, 12, -48],
        leftLeg: [-24, 178],
        rightLeg: [24, 178],
      };
    case 'idle':
    default:
      return {
        bodyY: breathe,
        bodyTilt: sway * 0.3,
        headTilt: sway * 0.6,
        leftArm: [-52, 46, -46, 82],
        rightArm: [52, 46, 46, 82],
        leftLeg: [-22, 178],
        rightLeg: [22, 178],
      };
  }
}
