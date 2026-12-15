export type ExpressionId =
  | 'neutral'
  | 'curious'
  | 'shocked'
  | 'thinking'
  | 'happy'
  | 'proud'
  | 'worried'
  | 'sweating'
  | 'determined'
  | 'skeptical'
  | 'dizzy'
  | 'smug'
  | 'fainted';

export type PoseId =
  | 'idle'
  | 'pointing_left'
  | 'pointing_right'
  | 'shrug'
  | 'walking'
  | 'running'
  | 'holding_radio'
  | 'hands_up_panic'
  | 'pressing_button'
  | 'eureka'
  | 'seated_pilot'
  | 'fainted_pilot'
  | 'swimming'
  | 'falling'
  | 'lying_flat'
  | 'crawling'
  | 'punching'
  | 'ducking'
  | 'celebrating'
  | 'facepalm';

export type AccessoryId = 'headset' | 'pilot_cap' | 'helmet' | 'glasses' | 'lifejacket';

export type EnvironmentId = 'storm-cockpit' | 'blueprint-grid' | 'sky-runway' | 'elevator-shaft' | 'sinking-car' | 'sky-freefall' | 'frozen-lake';

export type PropId =
  | 'radio-ptt'
  | 'autopilot-panel'
  | 'runway-approach'
  | 'elevator-brake'
  | 'survival-posture'
  | 'window-break'
  | 'water-pressure'
  | 'freefall-posture'
  | 'landing-zones'
  | 'ice-pressure'
  | 'warning-banner'
  | 'step-card';

export type ParticleKind = 'question' | 'exclamation' | 'sweat' | 'radio-waves' | 'sparks' | 'check';

export type Cue = {word: string; fallback: number};

export type CameraPlan = {
  fromScale?: number;
  toScale?: number;
  fromX?: number;
  toX?: number;
  fromY?: number;
  toY?: number;
  shake?: number;
  cue?: Cue;
};

export type CharacterPlacement = {
  expression: ExpressionId;
  pose: PoseId;
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  shirtColor?: string;
  accessories?: AccessoryId[];
  particles?: ParticleKind[];
  cueExpression?: {word: string; fallback: number; to: ExpressionId};
  cuePose?: {word: string; fallback: number; to: PoseId};
};

export type PropPlacement = {
  kind: PropId;
  x?: number;
  y?: number;
  scale?: number;
  cue?: Cue;
  data?: Record<string, unknown>;
};

export type CalloutSpec = {
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  tone?: 'yellow' | 'red' | 'cyan' | 'lime';
  cue?: Cue;
};

export type SceneSpec = {
  id: string;
  stepIndex?: number; // Highlights step icon in top StepTracker
  environment: EnvironmentId;
  envOptions?: {
    stormIntensity?: number; // 0..1
    lightningFrames?: number[]; // relative seconds within scene for lightning flashes
    weatherState?: 'storm' | 'clearing' | 'runway';
    horizonTilt?: number;
  };
  badge?: string; // e.g. "EMERGÊNCIA", "SLOW MOTION", "PASSO 1"
  badgeTone?: 'red' | 'yellow' | 'cyan' | 'lime';
  headline?: [string, string];
  accent?: 'yellow' | 'red' | 'cyan' | 'lime';
  camera?: CameraPlan;
  characters?: CharacterPlacement[];
  props?: PropPlacement[];
  callouts?: CalloutSpec[];
  sfx?: {atWord?: string; fallback?: number; kind: 'thunder' | 'radio' | 'click' | 'check' | 'whoosh' | 'alarm' | 'touchdown' | 'roar' | 'pow'}[];
  review?: boolean;
  cue?: string;
};

export type StepIconSpec = {
  id: string;
  icon: 'alert' | 'radio' | 'radar' | 'autopilot' | 'landing' | 'shield' | 'brake' | 'floor' | 'cable' | 'water' | 'window' | 'parachute' | 'ice';
  label: string;
};

export type EpisodeConfig = {
  slug?: string;
  channelName: string;
  seriesTag: string;
  steps?: StepIconSpec[];
  closingTitle?: string;
  closingSubtitle?: string;
  closingQuestion?: string;
};

export type TimingData = {
  duration: number;
  fps: number;
  scenes: {id: string; start: number; end: number; text: string}[];
  words: {w: string; s: number; e: number; scene: string}[];
  captions: {text: string; start: number; end: number; words: {w: string; s: number; e: number}[]}[];
  provisional?: boolean;
};

export type EpisodeProps = {
  timing: TimingData;
  scenes: SceneSpec[];
  episode: EpisodeConfig;
  silent?: boolean;
};
