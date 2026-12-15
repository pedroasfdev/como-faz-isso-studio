import React from 'react';
import {Easing, interpolate, spring} from 'remotion';
import {Mascot} from '../../assets/character/Mascot';
import type {CustomStoryProps} from '../registry';

const INK = '#141824';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const easeOut = {...clamp, easing: Easing.out(Easing.cubic)};

type BearSpecies = 'brown' | 'black' | 'polar';
type BearMode = 'roaring' | 'running' | 'sniffing' | 'dizzy' | 'hungry' | 'peek';

const BEAR_PALETTE: Record<BearSpecies, {body: string; belly: string; snout: string; ear: string; glow: string}> = {
  brown: {body: '#6b3e26', belly: '#8d5538', snout: '#d4a373', ear: '#4a2918', glow: '#f59e0b'},
  black: {body: '#1e2430', belly: '#2d3647', snout: '#c99b6d', ear: '#111620', glow: '#f97316'},
  polar: {body: '#f1f5f9', belly: '#dbeafe', snout: '#e2e8f0', ear: '#cbd5e1', glow: '#38bdf8'},
};

/**
 * Urso 2D articulado sob medida (pardo, negro e polar) com o mesmo traço cartoon do Mascot.
 */
function BearCharacter({
  species,
  mode,
  time,
  x,
  y,
  scale = 1,
  flipX = false,
}: {
  species: BearSpecies;
  mode: BearMode;
  time: number;
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
}) {
  const pal = BEAR_PALETTE[species];
  const dir = flipX ? -1 : 1;
  const runCycle = mode === 'running' ? Math.sin(time * 15) : 0;
  const breathe = Math.sin(time * 4.5) * 4;
  const headDip = mode === 'sniffing' ? 42 + Math.sin(time * 8) * 6 : mode === 'roaring' ? -14 : 0;
  const headRot = mode === 'sniffing' ? 18 : mode === 'dizzy' ? Math.sin(time * 10) * 14 : mode === 'roaring' ? -8 : 0;
  const mouthOpen = mode === 'roaring' ? 28 + Math.sin(time * 24) * 5 : mode === 'hungry' ? 16 : 0;
  const isGrizzly = species === 'brown';

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * dir} ${scale})`}>
      {/* Ground shadow */}
      {mode !== 'peek' && <ellipse cx={0} cy={132} rx={125} ry={22} fill="#000000" opacity={0.32} />}

      <g transform={`translate(0 ${breathe - Math.abs(runCycle) * 14})`}>
        {/* Back legs */}
        <path
          d={`M-74 42 L${-88 - runCycle * 28} 122`}
          stroke={pal.ear}
          strokeWidth={34}
          strokeLinecap="round"
        />
        <path
          d={`M-74 42 L${-88 - runCycle * 28} 122`}
          stroke={INK}
          strokeWidth={5}
          fill="none"
        />
        <path
          d={`M62 42 L${78 + runCycle * 28} 122`}
          stroke={pal.ear}
          strokeWidth={34}
          strokeLinecap="round"
        />

        {/* Grizzly shoulder hump */}
        {isGrizzly && (
          <ellipse cx={-34} cy={-56} rx={68} ry={46} fill={pal.body} stroke={INK} strokeWidth={5.5} />
        )}

        {/* Massive rounded bear torso */}
        <ellipse cx={0} cy={0} rx={126} ry={84} fill={pal.body} stroke={INK} strokeWidth={6} />
        <ellipse cx={-6} cy={22} rx={78} ry={46} fill={pal.belly} opacity={0.45} />

        {/* Cute tail */}
        <circle cx={124} cy={-16} r={18} fill={pal.body} stroke={INK} strokeWidth={5} />

        {/* Front legs with sharp claws */}
        <g transform={`translate(${-64 + runCycle * 24} 58)`}>
          <rect x={-20} y={-8} width={40} height={74} rx={18} fill={pal.body} stroke={INK} strokeWidth={5.5} />
          <path d="M-14 66 L-18 76 M0 68 L-2 78 M12 66 L10 76" stroke="#e2e8f0" strokeWidth={4} strokeLinecap="round" />
        </g>
        <g transform={`translate(${54 - runCycle * 24} 58)`}>
          <rect x={-20} y={-8} width={40} height={74} rx={18} fill={pal.body} stroke={INK} strokeWidth={5.5} />
          <path d="M-14 66 L-18 76 M0 68 L-2 78 M12 66 L10 76" stroke="#e2e8f0" strokeWidth={4} strokeLinecap="round" />
        </g>

        {/* Expressive Bear Head (faces LEFT by default) */}
        <g transform={`translate(-108 ${-34 + headDip}) rotate(${headRot})`}>
          {/* Ears */}
          <circle cx={-12} cy={-58} r={22} fill={pal.body} stroke={INK} strokeWidth={5} />
          <circle cx={-12} cy={-58} r={10} fill={pal.snout} opacity={0.55} />
          <circle cx={38} cy={-54} r={22} fill={pal.body} stroke={INK} strokeWidth={5} />
          <circle cx={38} cy={-54} r={10} fill={pal.snout} opacity={0.55} />

          {/* Head cranium */}
          <ellipse cx={0} cy={-6} rx={68} ry={58} fill={pal.body} stroke={INK} strokeWidth={5.5} />

          {/* Snout */}
          <ellipse cx={-48} cy={10} rx={36} ry={26} fill={pal.snout} stroke={INK} strokeWidth={4.5} />
          <ellipse cx={-74} cy={2} rx={13} ry={10} fill={INK} />

          {/* Open roaring / hungry mouth with fangs */}
          {mouthOpen > 0 ? (
            <g transform="translate(-44 26)">
              <ellipse cx={0} cy={mouthOpen * 0.35} rx={24} ry={mouthOpen * 0.65} fill="#5c1122" stroke={INK} strokeWidth={4} />
              <polygon points="-14,-2 -8,10 -2,-2" fill="#ffffff" />
              <polygon points="4,-2 10,10 16,-2" fill="#ffffff" />
              <ellipse cx={0} cy={mouthOpen * 0.65} rx={14} ry={6} fill="#f43f5e" />
            </g>
          ) : (
            <path d="M-66 22 Q-48 28 -30 22" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          )}

          {/* Eyes by mode */}
          {mode === 'dizzy' ? (
            <g stroke={INK} strokeWidth={4.5} strokeLinecap="round">
              <path d="M-34 -24 L-18 -8 M-18 -24 L-34 -8" />
              <path d="M4 -24 L20 -8 M20 -24 L4 -8" />
            </g>
          ) : (
            <g>
              <circle cx={-26} cy={-16} r={11} fill="#ffffff" stroke={INK} strokeWidth={3.5} />
              <circle cx={-29} cy={-16} r={5} fill={INK} />
              <circle cx={10} cy={-16} r={11} fill="#ffffff" stroke={INK} strokeWidth={3.5} />
              <circle cx={7} cy={-16} r={5} fill={INK} />
              {(mode === 'roaring' || mode === 'running' || mode === 'hungry') && (
                <g stroke={INK} strokeWidth={5.5} strokeLinecap="round">
                  <path d="M-40 -32 L-12 -24" />
                  <path d="M24 -32 L-4 -24" />
                </g>
              )}
            </g>
          )}

          {/* Dizzy orbiting stars */}
          {mode === 'dizzy' && (
            <g transform="translate(-10 -86)">
              {[0, 1, 2].map((s) => {
                const ang = time * 6 + (s * Math.PI * 2) / 3;
                return (
                  <polygon
                    key={s}
                    transform={`translate(${Math.cos(ang) * 52} ${Math.sin(ang) * 16}) scale(0.9)`}
                    points="0,-16 5,-5 17,-4 8,4 10,16 0,10 -10,16 -8,4 -17,-4 -5,-5"
                    fill="#facc15"
                    stroke={INK}
                    strokeWidth={3}
                  />
                );
              })}
            </g>
          )}

          {/* Sniffing question marks */}
          {mode === 'sniffing' && (
            <text
              x={-84}
              y={-36 + Math.sin(time * 7) * 6}
              fill="#facc15"
              stroke={INK}
              strokeWidth={4}
              paintOrder="stroke"
              fontSize={52}
              fontFamily="StudioTitle, sans-serif"
              fontWeight="900"
            >
              ?
            </text>
          )}

          {/* Roar shockwave lines */}
          {mode === 'roaring' && (
            <g transform="translate(-104 16)" stroke="#facc15" strokeWidth={5} fill="none" strokeLinecap="round">
              <path d="M0 -24 L-32 -42" />
              <path d="M-4 0 L-44 0" />
              <path d="M0 24 L-32 42" />
            </g>
          )}
        </g>
      </g>
    </g>
  );
}

/**
 * Cenário 1: Floresta ensolarada com pinheiros em parallax e raios de sol.
 */
function ForestClearing({scrollX = 0, dusk = false}: {scrollX?: number; dusk?: boolean}) {
  const shiftBack = (scrollX * 0.25) % 1080;
  const shiftMid = (scrollX * 0.7) % 1080;

  return (
    <g>
      <defs>
        <linearGradient id={dusk ? 'duskSky' : 'dayForestSky'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dusk ? '#1e1b4b' : '#0f3d5e'} />
          <stop offset="52%" stopColor={dusk ? '#7c2d12' : '#2d7a78'} />
          <stop offset="100%" stopColor={dusk ? '#ea580c' : '#86efac'} />
        </linearGradient>
        <linearGradient id="forestGround" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dusk ? '#1c2b1e' : '#1f5c3a'} />
          <stop offset="100%" stopColor={dusk ? '#0d1510' : '#0f3320'} />
        </linearGradient>
      </defs>

      <rect x={0} y={0} width={1080} height={1920} fill={`url(#${dusk ? 'duskSky' : 'dayForestSky'})`} />

      {/* Warm atmospheric sunbeams */}
      {!dusk && (
        <g opacity={0.14}>
          <polygon points="160,0 380,0 640,1260 360,1260" fill="#fef08a" />
          <polygon points="640,0 820,0 1080,1260 850,1260" fill="#fef08a" />
        </g>
      )}
      {dusk && <circle cx={820} cy={460} r={140} fill="#fb923c" opacity={0.42} />}

      {/* Distant mountain silhouettes */}
      <g transform={`translate(${-shiftBack} 0)`}>
        {[0, 1080].map((ox) => (
          <g key={ox} transform={`translate(${ox} 0)`}>
            <polygon points="0,1150 240,730 520,1150" fill={dusk ? '#271e45' : '#134e5e'} opacity={0.75} />
            <polygon points="410,1150 760,660 1080,1150" fill={dusk ? '#1e1836' : '#0f3f4c'} opacity={0.8} />
          </g>
        ))}
      </g>

      {/* Midground pine forest parallax */}
      <g transform={`translate(${-shiftMid} 0)`}>
        {[0, 1080].map((ox) => (
          <g key={ox} transform={`translate(${ox} 0)`}>
            {[90, 270, 490, 710, 930].map((tx, idx) => {
              const h = 380 + (idx % 3) * 90;
              const col = dusk ? '#141c24' : idx % 2 === 0 ? '#114232' : '#17523e';
              return (
                <g key={tx} transform={`translate(${tx} 1180)`}>
                  <rect x={-18} y={-120} width={36} height={140} fill="#3e2723" />
                  <polygon points={`0,${-h} -125,-90 125,-90`} fill={col} />
                  <polygon points={`0,${-h - 70} -95,${-h * 0.45} 95,${-h * 0.45}`} fill={col} />
                </g>
              );
            })}
          </g>
        ))}
      </g>

      {/* Forest grass ground & dirt trail */}
      <rect x={0} y={1150} width={1080} height={770} fill="url(#forestGround)" />
      <path d="M0 1245 Q540 1205 1080 1245 V1460 Q540 1420 0 1460 Z" fill={dusk ? '#2b241d' : '#574231'} opacity={0.62} />
      <line x1={0} y1={1150} x2={1080} y2={1150} stroke={dusk ? '#365314' : '#4ade80'} strokeWidth={4} opacity={0.35} />
    </g>
  );
}

/**
 * Cenário 2: Planície Ártica com Aurora Boreal, neve caindo e cabana de abrigo.
 */
function ArcticTundra({time, showCabin = false}: {time: number; showCabin?: boolean}) {
  const wave = Math.sin(time * 2.4) * 32;
  const flakes = Array.from({length: 36}, (_, i) => {
    const seed = (i * 193 + 23) % 1000;
    const x = ((i * 79 + time * 160 + seed) % 1140) - 30;
    const y = ((time * (180 + (seed % 140)) + seed * 4) % 1920);
    return {x, y, r: 3 + (seed % 4)};
  });

  return (
    <g>
      <defs>
        <linearGradient id="arcticSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#040d1e" />
          <stop offset="55%" stopColor="#0b2545" />
          <stop offset="100%" stopColor="#1e4976" />
        </linearGradient>
        <linearGradient id="snowGround" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#93c5fd" />
        </linearGradient>
      </defs>

      <rect x={0} y={0} width={1080} height={1920} fill="url(#arcticSky)" />

      {/* Aurora Borealis ribbons */}
      <path
        d={`M-40 380 Q280 ${250 + wave} 540 360 T1120 ${300 - wave}`}
        fill="none"
        stroke="#34d399"
        strokeWidth={68}
        opacity={0.22}
        strokeLinecap="round"
      />
      <path
        d={`M-40 430 Q320 ${310 - wave} 600 410 T1120 ${360 + wave}`}
        fill="none"
        stroke="#38bdf8"
        strokeWidth={42}
        opacity={0.2}
        strokeLinecap="round"
      />

      {/* Icebergs */}
      <polygon points="0,1150 220,820 430,1150" fill="#1e3a5f" />
      <polygon points="220,820 155,920 235,940 290,910" fill="#bae6fd" opacity={0.55} />
      <polygon points="620,1150 860,790 1080,1040 1080,1150" fill="#163252" />

      {/* Snow ground */}
      <rect x={0} y={1145} width={1080} height={775} fill="url(#snowGround)" />
      <line x1={0} y1={1145} x2={1080} y2={1145} stroke="#ffffff" strokeWidth={6} />

      {/* Cozy rescue cabin on right */}
      {showCabin && (
        <g transform="translate(860 950)">
          <rect x={-110} y={20} width={220} height={180} rx={10} fill="#7c2d12" stroke={INK} strokeWidth={5} />
          <polygon points="-135,24 0,-84 135,24" fill="#b91c1c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <rect x={-72} y={76} width={58} height={64} rx={8} fill="#fde047" stroke={INK} strokeWidth={4} />
          <rect x={16} y={78} width={64} height={122} rx={6} fill="#451a03" stroke={INK} strokeWidth={4} />
          <circle cx={66} cy={142} r={6} fill="#facc15" />
        </g>
      )}

      {/* Falling snow */}
      <g fill="#ffffff" opacity={0.7}>
        {flakes.map((f, i) => (
          <circle key={i} cx={f.x} cy={f.y} r={f.r} />
        ))}
      </g>
    </g>
  );
}

/**
 * Pop-up cinematográfico compacto de 1-3 palavras (sem cara de slide!).
 */
function PunchStamp({
  text,
  y = 285,
  bg = '#dc2626',
  color = '#ffffff',
  rotate = -3,
  scale = 1,
}: {
  text: string;
  y?: number;
  bg?: string;
  color?: string;
  rotate?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(540 ${y}) rotate(${rotate}) scale(${scale})`}>
      <rect
        x={-410}
        y={-52}
        width={820}
        height={104}
        rx={22}
        fill={bg}
        stroke={INK}
        strokeWidth={7}
      />
      <text
        x={0}
        y={19}
        fill={color}
        stroke={INK}
        strokeWidth={4}
        paintOrder="stroke"
        fontSize={56}
        fontFamily="StudioTitle, sans-serif"
        fontWeight="900"
        textAnchor="middle"
      >
        {text}
      </text>
    </g>
  );
}

export function BearSurvivalStory({time, frame, chapterId, sceneTime, sceneDuration}: CustomStoryProps) {
  const p = Math.min(1, Math.max(0, sceneTime / Math.max(0.1, sceneDuration)));
  const fps = 30;
  const pop = (delaySec: number) =>
    spring({frame: Math.max(0, Math.round((sceneTime - delaySec) * fps)), fps, config: {damping: 12, stiffness: 210}});

  // =========================================================================
  // CAPÍTULO 1: GANCHO (2 planos rápidos: shadow-boxing vs sombra + close-up)
  // =========================================================================
  if (chapterId === 'gancho') {
    if (p < 0.48) {
      // PLANO 1A: Ação imediata no Frame 0 — mascote dando socos no ar enquanto sombra gigante de urso cresce atrás!
      const shadowScale = interpolate(p, [0, 0.44], [0.95, 2.05], easeOut);
      const camZoom = interpolate(p, [0, 0.48], [1.0, 1.12], easeOut);
      const stampS = Math.max(0.88, pop(0));
      return (
        <svg className="cfi-stage" viewBox="0 0 1080 1920">
          <g transform={`translate(540 960) scale(${camZoom}) translate(-540 -960)`}>
            <ForestClearing />

            {/* Giant ominous bear shadow towering behind the cocky mascot */}
            <g transform={`translate(715 ${1190 - shadowScale * 120}) scale(${shadowScale})`} opacity={0.85}>
              <ellipse cx={0} cy={-75} rx={125} ry={135} fill="#090d16" />
              <circle cx={-82} cy={-195} r={34} fill="#090d16" />
              <circle cx={82} cy={-195} r={34} fill="#090d16" />
              <ellipse cx={0} cy={90} rx={165} ry={160} fill="#090d16" />
              {/* Glowing yellow predator eyes inside shadow */}
              <ellipse cx={-38} cy={-110} rx={13} ry={8} fill="#facc15" />
              <ellipse cx={38} cy={-110} rx={13} ry={8} fill="#facc15" />
            </g>

            {/* Cocky friend punching the air */}
            <Mascot
              expression="smug"
              pose="punching"
              time={time}
              x={365}
              y={1045}
              scale={1.65}
              shirtColor="#2f7cf6"
            />
          </g>
          <PunchStamp text="GANHA NO SOCO? 😂" y={270} bg="#facc15" color="#141824" rotate={-2.5} scale={stampS} />
        </svg>
      );
    }

    // PLANO 1B: CORTE SECO para EXTREME CLOSE-UP NO ROSTO + URSO RUGINDO + 3 CORES!
    const shakeX = Math.sin(time * 42) * 8;
    const shakeY = Math.cos(time * 36) * 6;
    const colorPop = Math.max(0.85, pop(sceneDuration * 0.48));
    return (
      <svg className="cfi-stage" viewBox="0 0 1080 1920">
        <g transform={`translate(${shakeX} ${shakeY})`}>
          <ForestClearing />
          <rect x={0} y={0} width={1080} height={1920} fill="#090d16" opacity={0.42} />

          {/* Giant roaring grizzly looming on right */}
          <BearCharacter species="brown" mode="roaring" time={time} x={920} y={1020} scale={1.95} />

          {/* Extreme close-up panicked mascot face on left */}
          <Mascot
            expression="shocked"
            pose="hands_up_panic"
            time={time}
            x={265}
            y={1210}
            scale={2.35}
            hideShadow
            shirtColor="#2f7cf6"
          />

          {/* Dramatic 3-color legend pills flashing at top */}
          <g transform={`translate(540 280) scale(${colorPop})`}>
            <text
              x={0}
              y={-58}
              fill="#ffffff"
              stroke={INK}
              strokeWidth={6}
              paintOrder="stroke"
              fontSize={58}
              fontFamily="StudioTitle, sans-serif"
              fontWeight="900"
              textAnchor="middle"
            >
              A COR DECIDE TUDO:
            </text>
            {[
              {x: -280, label: 'PARDO', bg: '#78350f', fg: '#fde68a'},
              {x: 0, label: 'NEGRO', bg: '#1e293b', fg: '#ffffff'},
              {x: 280, label: 'POLAR', bg: '#e0f2fe', fg: '#0f172a'},
            ].map((c) => (
              <g key={c.label} transform={`translate(${c.x} 24)`}>
                <rect x={-120} y={-40} width={240} height={80} rx={18} fill={c.bg} stroke={INK} strokeWidth={5} />
                <text x={0} y={16} fill={c.fg} fontSize={44} fontFamily="StudioTitle, sans-serif" fontWeight="900" textAnchor="middle">
                  {c.label}
                </text>
              </g>
            ))}
          </g>
        </g>
      </svg>
    );
  }

  // =========================================================================
  // CAPÍTULO 2: URSO PARDO (2 planos: perseguição 50 km/h ❌ → deitado de bruços ✓)
  // =========================================================================
  if (chapterId === 'pardo') {
    if (p < 0.46) {
      // PLANO 2A: Mascote tentando correr e o urso-pardo quase pegando a 50 km/h!
      const scroll = sceneTime * 900;
      const mascotX = interpolate(p, [0, 0.46], [540, 820], easeOut);
      const bearX = interpolate(p, [0, 0.46], [120, 500], easeOut);
      const stampS = pop(0.08);
      return (
        <svg className="cfi-stage" viewBox="0 0 1080 1920">
          <ForestClearing scrollX={scroll} />

          {/* High-speed horizontal wind streaks */}
          <g stroke="#ffffff" strokeWidth={4} opacity={0.4} strokeLinecap="round">
            {[480, 620, 790, 960, 1100].map((sy, idx) => {
              const sx = 1150 - ((time * 1800 + idx * 290) % 1300);
              return <line key={idx} x1={sx} y1={sy} x2={sx + 160} y2={sy} />;
            })}
          </g>

          {/* Grizzly charging right (flipX=true faces RIGHT) */}
          <BearCharacter species="brown" mode="running" time={time} x={bearX} y={1160} scale={1.35} flipX />

          {/* Mascot sprinting desperately */}
          <Mascot
            expression="shocked"
            pose="running"
            time={time}
            x={mascotX}
            y={1055}
            scale={1.45}
            shirtColor="#2f7cf6"
          />

          {/* Speedometer & Giant X */}
          <PunchStamp text="✕ NÃO CORRA! (50 KM/H)" y={275} bg="#dc2626" color="#ffffff" rotate={-2} scale={stampS} />
        </svg>
      );
    }

    // PLANO 2B: Mascote DEITADO HORIZONTALMENTE no chão fingindo de morto enquanto o urso fareja e vai embora!
    const subP = (p - 0.46) / 0.54;
    const bearWalkX =
      subP < 0.45
        ? interpolate(subP, [0, 0.45], [960, 640], easeOut)
        : subP < 0.72
          ? 640
          : interpolate(subP, [0.72, 1], [640, 1180], easeOut);
    const bearWalkingAway = subP >= 0.72;
    const bearMode: BearMode = subP >= 0.35 && subP < 0.72 ? 'sniffing' : 'running';
    const stampS = pop(sceneDuration * 0.48);

    return (
      <svg className="cfi-stage" viewBox="0 0 1080 1920">
        <g transform="translate(540 1080) scale(1.06) translate(-540 -1080)">
          <ForestClearing />

          {/* Mascot LYING FLAT ON GROUND covering neck (rotation=90, ducking, fainted eyes) */}
          <Mascot
            expression="fainted"
            pose="ducking"
            time={time}
            x={365}
            y={1280}
            scale={1.38}
            rotation={90}
            hideShadow
            shirtColor="#2f7cf6"
          />

          {/* Grizzly sniffing the mascot, then losing interest & walking off */}
          <BearCharacter
            species="brown"
            mode={bearMode}
            time={time}
            x={bearWalkX}
            y={1145}
            scale={1.45}
            flipX={bearWalkingAway}
          />
        </g>
        <PunchStamp text="PARDO = FINJA DE MORTO" y={275} bg="#16a34a" color="#ffffff" rotate={2} scale={stampS} />
      </svg>
    );
  }

  // =========================================================================
  // CAPÍTULO 3: URSO NEGRO (2 planos: ficar gigante + barulho → POW! no focinho)
  // =========================================================================
  if (chapterId === 'negro') {
    if (p < 0.52) {
      // PLANO 3A: Entardecer dramático — mascote cresce e grita com ondas sonoras!
      const growScale = interpolate(p, [0, 0.45], [1.35, 1.82], easeOut);
      const stampS = pop(0.06);
      const wavePhase = (time * 3.5) % 1;
      return (
        <svg className="cfi-stage" viewBox="0 0 1080 1920">
          <ForestClearing dusk />

          {/* Giant intimidating shadow behind mascot making him look huge */}
          <g transform={`translate(340 1020) scale(${growScale * 1.45})`} opacity={0.28}>
            <circle cx={0} cy={-55} r={58} fill="#000000" />
            <rect x={-48} y={0} width={96} height={130} rx={36} fill="#000000" />
            <line x1={-40} y1={16} x2={-110} y2={-78} stroke="#000000" strokeWidth={24} strokeLinecap="round" />
            <line x1={40} y1={16} x2={110} y2={-78} stroke="#000000" strokeWidth={24} strokeLinecap="round" />
          </g>

          {/* Mascot waving arms wide & shouting */}
          <Mascot
            expression="determined"
            pose="celebrating"
            time={time}
            x={330}
            y={1045}
            scale={growScale}
            shirtColor="#2f7cf6"
          />

          {/* Shouting sound waves toward the black bear */}
          <g transform="translate(495 920)" stroke="#facc15" strokeWidth={7} fill="none" strokeLinecap="round">
            <path d="M0 -45 Q42 0 0 45" opacity={1 - wavePhase * 0.6} />
            <path d="M36 -75 Q92 0 36 75" opacity={0.85 - wavePhase * 0.5} />
            <path d="M78 -105 Q150 0 78 105" opacity={0.65 - wavePhase * 0.4} />
          </g>

          {/* Black bear hesitating on the right */}
          <BearCharacter species="black" mode="roaring" time={time} x={820} y={1175} scale={1.18} />

          <PunchStamp text="NEGRO = FAÇA BARULHO!" y={275} bg="#facc15" color="#141824" rotate={-2} scale={stampS} />
        </svg>
      );
    }

    // PLANO 3B: CLOSE-UP DE AÇÃO — SOCO DIRETO NO FOCINHO ("POW!") + URSO TONTO!
    const subP = (p - 0.52) / 0.48;
    const hit = subP > 0.25;
    const shakeX = hit && subP < 0.45 ? Math.sin(time * 55) * 14 : 0;
    const bearPushX = hit ? interpolate(subP, [0.25, 0.9], [710, 960], easeOut) : 710;
    const powScale = hit ? pop(sceneDuration * 0.62) : 0;

    return (
      <svg className="cfi-stage" viewBox="0 0 1080 1920">
        <g transform={`translate(${shakeX} 0)`}>
          <ForestClearing dusk />

          {/* Mascot landing a determined punch */}
          <Mascot
            expression="determined"
            pose="punching"
            time={time}
            x={340}
            y={1055}
            scale={1.75}
            shirtColor="#2f7cf6"
          />

          {/* Black bear knocked dizzy & sliding back */}
          <BearCharacter
            species="black"
            mode={hit ? 'dizzy' : 'roaring'}
            time={time}
            x={bearPushX}
            y={1145}
            scale={1.32}
          />

          {/* Comic starburst POW! impact right on the snout */}
          {hit && (
            <g transform={`translate(565 1035) scale(${powScale * 1.15})`}>
              <polygon
                points="0,-95 26,-36 92,-46 46,6 88,64 24,44 0,98 -24,44 -88,64 -46,6 -92,-46 -26,-36"
                fill="#facc15"
                stroke={INK}
                strokeWidth={7}
              />
              <text
                x={0}
                y={22}
                fill="#dc2626"
                stroke={INK}
                strokeWidth={4}
                paintOrder="stroke"
                fontSize={58}
                fontFamily="StudioTitle, sans-serif"
                fontWeight="900"
                textAnchor="middle"
              >
                POW!
              </text>
            </g>
          )}
        </g>
        <PunchStamp text="REVIDE NO FOCINHO!" y={275} bg="#ea580c" color="#ffffff" rotate={2.5} scale={1} />
      </svg>
    );
  }

  // =========================================================================
  // CAPÍTULO 4: URSO POLAR (2 planos: Ártico Aurora + almoço → joga casaco e foge!)
  // =========================================================================
  if (chapterId === 'polar') {
    if (p < 0.46) {
      // PLANO 4A: Corte para Ártico gelado — Urso Polar colossal olhando pro mascote como almoço!
      const zoom = interpolate(p, [0, 0.46], [1.0, 1.12], easeOut);
      const stampS = pop(0.05);
      return (
        <svg className="cfi-stage" viewBox="0 0 1080 1920">
          <g transform={`translate(540 960) scale(${zoom}) translate(-540 -960)`}>
            <ArcticTundra time={time} />

            {/* Colossal Polar Bear */}
            <BearCharacter species="polar" mode="hungry" time={time} x={795} y={1105} scale={1.65} />

            {/* Mascot realizing there is NO fighting this one */}
            <Mascot
              expression={p < 0.24 ? 'worried' : 'shocked'}
              pose={p < 0.24 ? 'facepalm' : 'hands_up_panic'}
              time={time}
              x={270}
              y={1055}
              scale={1.48}
              shirtColor="#2f7cf6"
            />
          </g>
          <PunchStamp text="BRANCO = VOCÊ É O ALMOÇO" y={275} bg="#0284c7" color="#ffffff" rotate={-2} scale={stampS} />
        </svg>
      );
    }

    // PLANO 4B: Fuga jogando o casaco vermelho na neve pra distrair o Urso Polar até chegar na cabana!
    const subP = (p - 0.46) / 0.54;
    const mascotX = interpolate(subP, [0, 0.95], [455, 845], easeOut);
    const jacketX = interpolate(subP, [0.05, 0.42], [440, 395], easeOut);
    const jacketY =
      subP < 0.42
        ? 1060 - Math.sin(interpolate(subP, [0.05, 0.42], [0, Math.PI], clamp)) * 170 + interpolate(subP, [0.05, 0.42], [0, 195], clamp)
        : 1255;
    const bearX = interpolate(subP, [0, 0.55], [115, 250], easeOut);

    return (
      <svg className="cfi-stage" viewBox="0 0 1080 1920">
        <ArcticTundra time={time} showCabin />

        {/* Red winter jacket tossed on snow as decoy */}
        {subP > 0.05 && (
          <g transform={`translate(${jacketX} ${jacketY}) rotate(${subP < 0.42 ? subP * 540 : 12})`}>
            <rect x={-38} y={-24} width={76} height={52} rx={14} fill="#dc2626" stroke={INK} strokeWidth={4.5} />
            <line x1={0} y1={-24} x2={0} y2={28} stroke="#fef08a" strokeWidth={4} />
          </g>
        )}

        {/* Polar bear distracted sniffing the red jacket */}
        <BearCharacter
          species="polar"
          mode={subP > 0.4 ? 'sniffing' : 'running'}
          time={time}
          x={bearX}
          y={1145}
          scale={1.25}
          flipX
        />

        {/* Mascot sprinting to safety cabin */}
        <Mascot
          expression="sweating"
          pose="running"
          time={time}
          x={mascotX}
          y={1045}
          scale={1.35}
          shirtColor="#2f7cf6"
        />

        <PunchStamp text="JOGUE A ROUPA E CORRA!" y={275} bg="#16a34a" color="#ffffff" rotate={2} scale={1} />
      </svg>
    );
  }

  // =========================================================================
  // CAPÍTULO 5: ENCERRAMENTO (Comédia viva em cena — SEM cartão genérico!)
  // =========================================================================
  const peekY = interpolate(p, [0.05, 0.45], [120, 0], easeOut);
  const stampS = Math.max(0.88, pop(0));
  return (
    <svg className="cfi-stage" viewBox="0 0 1080 1920">
      <ForestClearing />

      {/* All 3 bears peeking hilariously behind the cocky friend */}
      <g transform={`translate(0 ${peekY})`}>
        <BearCharacter species="brown" mode="peek" time={time} x={225} y={1085} scale={0.92} flipX />
        <BearCharacter species="polar" mode="peek" time={time} x={560} y={885} scale={0.92} />
        <BearCharacter species="black" mode="peek" time={time} x={885} y={1095} scale={0.86} />
      </g>

      {/* Cocky friend still shadow-boxing cluelessly in foreground */}
      <Mascot
        expression="smug"
        pose="punching"
        time={time}
        x={520}
        y={1115}
        scale={1.65}
        shirtColor="#2f7cf6"
      />

      <PunchStamp text="MANDA PRO AMIGO LUTADOR 😂" y={270} bg="#facc15" color="#141824" rotate={-2} scale={stampS} />
    </svg>
  );
}
