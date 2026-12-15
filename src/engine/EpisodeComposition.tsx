import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';
import type {Cue, EpisodeProps, PropPlacement} from '../types';
import {Mascot} from '../assets/character/Mascot';
import {StormCockpit, StormCockpitForeground} from '../assets/environments/StormCockpit';
import {ElevatorShaft, ElevatorShaftForeground} from '../assets/environments/ElevatorShaft';
import {SinkingCar, SinkingCarForeground} from '../assets/environments/SinkingCar';
import {SkyFreefall} from '../assets/environments/SkyFreefall';
import {FrozenLake} from '../assets/environments/FrozenLake';
import {BlueprintGrid} from '../assets/environments/BlueprintGrid';
import {SkyRunway} from '../assets/environments/SkyRunway';
import {RadioPTT} from '../assets/props/RadioPTT';
import {AutopilotPanel} from '../assets/props/AutopilotPanel';
import {RunwayApproach} from '../assets/props/RunwayApproach';
import {ElevatorBrakeDiagram} from '../assets/props/ElevatorBrakeDiagram';
import {SurvivalPosture} from '../assets/props/SurvivalPosture';
import {WindowBreakDiagram} from '../assets/props/WindowBreakDiagram';
import {WaterPressureDiagram} from '../assets/props/WaterPressureDiagram';
import {FreefallPosture} from '../assets/props/FreefallPosture';
import {LandingZones} from '../assets/props/LandingZones';
import {IcePressureDiagram} from '../assets/props/IcePressureDiagram';
import {InfoBadge} from '../assets/props/InfoBadge';
import {CameraRig} from './CameraRig';
import {StepTracker} from './StepTracker';
import {Callout} from './Callout';
import {CharacterParticles} from './Particles';
import {ViralCaptions} from './ViralCaptions';
import {CUSTOM_STORIES} from '../episodes/registry';
import './episode.css';

const ACCENT_HEX = {
  yellow: '#facc15',
  red: '#f87171',
  cyan: '#38bdf8',
  lime: '#4ade80',
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const easeOut = {...clamp, easing: Easing.out(Easing.cubic)};
const clean = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const motion = (now: number, onset: number, dur = 0.42) => interpolate(now, [onset, onset + dur], [0, 1], easeOut);

function RenderProp({prop, phase, time}: {prop: PropPlacement; phase: number; time: number}) {
  if (prop.kind === 'radio-ptt') {
    return <RadioPTT x={prop.x} y={prop.y} scale={prop.scale} phase={phase} time={time} data={prop.data} />;
  }
  if (prop.kind === 'autopilot-panel') {
    return <AutopilotPanel x={prop.x} y={prop.y} scale={prop.scale} phase={phase} time={time} data={prop.data} />;
  }
  if (prop.kind === 'runway-approach') {
    return <RunwayApproach x={prop.x} y={prop.y} scale={prop.scale} phase={phase} time={time} />;
  }
  if (prop.kind === 'elevator-brake') {
    return <ElevatorBrakeDiagram x={prop.x} y={prop.y} scale={prop.scale} phase={phase} time={time} />;
  }
  if (prop.kind === 'survival-posture') {
    return <SurvivalPosture x={prop.x} y={prop.y} scale={prop.scale} phase={phase} time={time} />;
  }
  if (prop.kind === 'window-break') {
    return <WindowBreakDiagram x={prop.x} y={prop.y} scale={prop.scale} phase={phase} time={time} />;
  }
  if (prop.kind === 'water-pressure') {
    return <WaterPressureDiagram x={prop.x} y={prop.y} scale={prop.scale} phase={phase} time={time} />;
  }
  if (prop.kind === 'freefall-posture') {
    return <FreefallPosture x={prop.x} y={prop.y} scale={prop.scale} phase={phase} time={time} />;
  }
  if (prop.kind === 'landing-zones') {
    return <LandingZones x={prop.x} y={prop.y} scale={prop.scale} phase={phase} />;
  }
  if (prop.kind === 'ice-pressure') {
    return <IcePressureDiagram x={prop.x} y={prop.y} scale={prop.scale} phase={phase} time={time} />;
  }
  return <InfoBadge kind={prop.kind} x={prop.x} y={prop.y} scale={prop.scale} phase={phase} data={prop.data} />;
}

export function EpisodeComposition({timing, scenes, episode, silent}: EpisodeProps) {
  const frame = useCurrentFrame();
  const t = frame / timing.fps;
  const chapterIndex = Math.max(0, timing.scenes.filter((s) => s.start <= t).length - 1);
  const chapter = timing.scenes[chapterIndex];
  if (!chapter) return null;

  const isClosing = chapter.id === 'encerramento';
  const scene = scenes.find((s) => s.id === chapter.id);
  const CustomStory = episode.slug ? CUSTOM_STORIES[episode.slug] : undefined;

  const sceneTime = Math.max(0, t - chapter.start);
  const sceneDur = Math.max(0.1, chapter.end - chapter.start);
  const accent = ACCENT_HEX[scene?.accent ?? 'yellow'];

  const caption = timing.captions.find((c) => c.start <= t && t < c.end);
  const spoken = caption ? caption.words.filter((w) => w.s <= t).length - 1 : -1;

  if (CustomStory) {
    return (
      <AbsoluteFill className="cfi-root" style={{'--accent': accent} as React.CSSProperties}>
        <style>{`
          @font-face {font-family: StudioTitle; src: url(${staticFile('BarlowCondensed-ExtraBold.woff2')}); font-display: block}
          @font-face {font-family: StudioBody; src: url(${staticFile('NotoSans-Regular.woff2')}); font-display: block}
          @font-face {font-family: StudioBody; src: url(${staticFile('NotoSans-Bold.woff2')}); font-weight: 700; font-display: block}
        `}</style>
        <CustomStory
          timing={timing}
          episode={episode}
          time={t}
          frame={frame}
          chapterId={chapter.id}
          sceneTime={sceneTime}
          sceneDuration={sceneDur}
        />
        {caption && <ViralCaptions words={caption.words} spokenIndex={spoken} accentColor={accent} />}
        {!silent && <Audio src={staticFile('mix.mp3')} />}
      </AbsoluteFill>
    );
  }

  if (!isClosing && !scene) throw new Error(`Cena visual ausente: ${chapter.id}`);

  const timed = (cue?: Cue, dur = 0.42) => {
    if (!cue) return 1;
    const hit = timing.words.find((w) => w.scene === chapter.id && clean(w.w) === clean(cue.word));
    return motion(t, hit?.s ?? mix(chapter.start, chapter.end, cue.fallback), dur);
  };

  const cameraProgress = scene?.camera?.cue
    ? timed(scene.camera.cue, Math.max(0.6, sceneDur * 0.5))
    : interpolate(sceneTime, [0, sceneDur], [0, 1], easeOut);

  return (
    <AbsoluteFill className="cfi-root" style={{'--accent': accent} as React.CSSProperties}>
      <style>{`
        @font-face {font-family: StudioTitle; src: url(${staticFile('BarlowCondensed-ExtraBold.woff2')}); font-display: block}
        @font-face {font-family: StudioBody; src: url(${staticFile('NotoSans-Regular.woff2')}); font-display: block}
        @font-face {font-family: StudioBody; src: url(${staticFile('NotoSans-Bold.woff2')}); font-weight: 700; font-display: block}
      `}</style>

      <svg className="cfi-stage" viewBox="0 0 1080 1920">
        {isClosing ? (
          <BlueprintGrid time={t} />
        ) : (
          <CameraRig camera={scene?.camera} progress={cameraProgress} time={t}>
            {scene?.environment === 'storm-cockpit' && (
              <StormCockpit
                time={t}
                sceneTime={sceneTime}
                stormIntensity={scene.envOptions?.stormIntensity ?? 1}
                lightningFrames={scene.envOptions?.lightningFrames}
                horizonTilt={scene.envOptions?.horizonTilt ?? 0}
              />
            )}
            {scene?.environment === 'blueprint-grid' && <BlueprintGrid time={t} />}
            {scene?.environment === 'sky-runway' && (
              <SkyRunway
                time={t}
                sceneTime={sceneTime}
                stormIntensity={scene.envOptions?.stormIntensity ?? 0.65}
                lightningFrames={scene.envOptions?.lightningFrames}
              />
            )}
            {scene?.environment === 'elevator-shaft' && (
              <ElevatorShaft
                time={t}
                sceneTime={sceneTime}
                stormIntensity={scene.envOptions?.stormIntensity ?? 1}
              />
            )}
            {scene?.environment === 'sinking-car' && (
              <SinkingCar
                time={t}
                sceneTime={sceneTime}
                stormIntensity={scene.envOptions?.stormIntensity ?? 1}
              />
            )}
            {scene?.environment === 'sky-freefall' && (
              <SkyFreefall
                time={t}
                sceneTime={sceneTime}
                stormIntensity={scene.envOptions?.stormIntensity ?? 1}
              />
            )}
            {scene?.environment === 'frozen-lake' && (
              <FrozenLake
                time={t}
                sceneTime={sceneTime}
                stormIntensity={scene.envOptions?.stormIntensity ?? 1}
              />
            )}

            {/* Non-console Props layer (behind characters) */}
            {scene?.environment !== 'storm-cockpit' &&
              scene?.environment !== 'sinking-car' &&
              scene?.props?.map((prop, idx) => (
                <RenderProp
                  key={`${prop.kind}-${idx}`}
                  prop={prop}
                  phase={
                    prop.kind === 'runway-approach' || prop.kind === 'elevator-brake'
                      ? interpolate(sceneTime, [0.15, Math.max(1.4, sceneDur - 0.8)], [0, 1], clamp)
                      : timed(prop.cue)
                  }
                  time={t}
                />
              ))}

            {/* Modular Characters layer */}
            {scene?.characters?.map((ch, idx) => {
              const exprSwitch = ch.cueExpression
                ? timed({word: ch.cueExpression.word, fallback: ch.cueExpression.fallback}, 0.05) >= 0.5
                : false;
              const poseSwitch = ch.cuePose
                ? timed({word: ch.cuePose.word, fallback: ch.cuePose.fallback}, 0.05) >= 0.5
                : false;
              const charScale = ch.scale ?? 1;
              return (
                <React.Fragment key={idx}>
                  <Mascot
                    expression={exprSwitch && ch.cueExpression ? ch.cueExpression.to : ch.expression}
                    pose={poseSwitch && ch.cuePose ? ch.cuePose.to : ch.pose}
                    time={t}
                    x={ch.x}
                    y={ch.y}
                    scale={charScale}
                    flipX={ch.flipX}
                    shirtColor={ch.shirtColor}
                    accessories={ch.accessories}
                  />
                  {ch.particles && ch.particles.length > 0 && (
                    <CharacterParticles particles={ch.particles} x={ch.x} y={ch.y} scale={charScale} time={t} />
                  )}
                </React.Fragment>
              );
            })}

            {/* Storm cockpit dashboard foreground (characters sit behind console) */}
            {scene?.environment === 'storm-cockpit' && (
              <StormCockpitForeground
                time={t}
                sceneTime={sceneTime}
                stormIntensity={scene.envOptions?.stormIntensity ?? 1}
                lightningFrames={scene.envOptions?.lightningFrames}
                horizonTilt={scene.envOptions?.horizonTilt ?? 0}
              />
            )}

            {/* Sinking car dashboard foreground (characters sit behind steering wheel & dash) */}
            {scene?.environment === 'sinking-car' && (
              <SinkingCarForeground
                time={t}
                sceneTime={sceneTime}
                stormIntensity={scene.envOptions?.stormIntensity ?? 1}
              />
            )}

            {/* Elevator emergency red light wash over characters */}
            {scene?.environment === 'elevator-shaft' && (
              <ElevatorShaftForeground
                time={t}
                stormIntensity={scene.envOptions?.stormIntensity ?? 1}
              />
            )}

            {/* Foreground Console Props layer (rendered cleanly on top of cockpit/car console) */}
            {(scene?.environment === 'storm-cockpit' || scene?.environment === 'sinking-car') &&
              scene?.props?.map((prop, idx) => (
                <RenderProp
                  key={`fg-${prop.kind}-${idx}`}
                  prop={prop}
                  phase={timed(prop.cue)}
                  time={t}
                />
              ))}

            {/* Technical Callouts */}
            {scene?.callouts?.map((c, idx) => (
              <Callout key={idx} spec={c} phase={timed(c.cue)} time={t} />
            ))}
          </CameraRig>
        )}

        {/* Top Gamified Step Tracker (fixed HUD, does not zoom with camera) */}
        {episode.steps && !isClosing && (
          <StepTracker steps={episode.steps} activeIndex={scene?.stepIndex ?? 0} />
        )}
      </svg>

      {/* Top headline & badge HUD */}
      {!isClosing && scene && (
        <div className="cfi-hud">
          {scene.badge && (
            <div className={`cfi-badge cfi-badge-${scene.badgeTone ?? 'yellow'}`}>{scene.badge}</div>
          )}
          {scene.headline && (
            <div className="cfi-headline">
              {scene.headline[0]}
              <br />
              <em style={{color: accent}}>{scene.headline[1]}</em>
            </div>
          )}
        </div>
      )}

      {/* Closing CTA Card (comment-bait curiosity format) */}
      {isClosing && (
        <div className="cfi-closing">
          <div className="cfi-closing-card">
            <div className="cfi-closing-tag">{episode.seriesTag}</div>
            <div className="cfi-closing-title">{episode.closingTitle ?? 'Como faz isso?'}</div>
            <div className="cfi-closing-sub">
              {episode.closingSubtitle ?? 'Comenta qual situação extrema você quer ver no próximo vídeo!'}
            </div>
            <div className="cfi-closing-qcards">
              <span>?</span>
              <span>?</span>
              <span>?</span>
            </div>
            <div className="cfi-closing-brand">{episode.channelName}</div>
          </div>
        </div>
      )}

      {/* High-contrast Viral Captions */}
      {caption && <ViralCaptions words={caption.words} spokenIndex={spoken} accentColor={accent} />}

      {!silent && <Audio src={staticFile('mix.mp3')} />}
    </AbsoluteFill>
  );
}
