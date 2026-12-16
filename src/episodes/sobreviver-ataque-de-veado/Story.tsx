import React from 'react';
import {Easing, interpolate, spring} from 'remotion';
import {Mascot} from '../../assets/character/Mascot';
import type {CustomStoryProps} from '../registry';

const INK = '#141824';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const easeOut = {...clamp, easing: Easing.out(Easing.cubic)};

type DeerMode = 'rearing' | 'charging' | 'snorting' | 'antler_down' | 'confused' | 'peek';

/**
 * Veado Macho (Cervo) 2D totalmente articulado com galhada ramificada, cascos dianteiros
 * e 6 atuações físicas exclusivas deste episódio.
 */
function DeerCharacter({
  mode,
  time,
  x,
  y,
  scale = 1,
  flipX = false,
}: {
  mode: DeerMode;
  time: number;
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
}) {
  const dir = flipX ? -1 : 1;
  const gallop = mode === 'charging' ? Math.sin(time * 17) : 0;
  const breathe = Math.sin(time * 5) * 3.5;
  // Default deer faces LEFT: positive rotation around hindquarter (55, 90) lifts the chest/front UP!
  const rearAngle = mode === 'rearing' ? 32 + Math.sin(time * 14) * 5 : mode === 'charging' ? 6 + gallop * 4 : 0;
  const slashCycle = mode === 'rearing' ? Math.sin(time * 18) : 0;
  const pawCycle = mode === 'antler_down' ? Math.max(0, Math.sin(time * 9)) : 0;
  // Facing LEFT: negative headPitch drops snout/antlers DOWN forward to charge!
  const headPitch =
    mode === 'antler_down'
      ? -52 + Math.sin(time * 7) * 5
      : mode === 'rearing'
        ? -24
        : mode === 'confused'
          ? 6 + Math.sin(time * 4) * 7
          : mode === 'snorting'
            ? -8 + Math.sin(time * 12) * 3
            : 0;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * dir} ${scale})`}>
      {/* Ground shadow */}
      {mode !== 'peek' && (
        <ellipse
          cx={mode === 'rearing' ? 50 : 0}
          cy={148}
          rx={mode === 'rearing' ? 92 : 122}
          ry={20}
          fill="#000000"
          opacity={0.32}
        />
      )}

      <g transform={`translate(0 ${breathe - Math.abs(gallop) * 14}) rotate(${rearAngle} 55 90)`}>
        {/* Back far leg */}
        <g transform={`translate(62 32) rotate(${mode === 'rearing' ? -28 : gallop * 26})`}>
          <path d="M0 0 L18 52 L6 112" fill="none" stroke="#5c2d16" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M0 0 L18 52 L6 112" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-4 106 L16 106 L12 122 L-8 122 Z" fill="#1f2937" stroke={INK} strokeWidth={4} />
        </g>

        {/* Front far leg */}
        <g
          transform={
            mode === 'rearing'
              ? `translate(-58 26) rotate(${54 + slashCycle * 26})`
              : `translate(-58 34) rotate(${-gallop * 28 + pawCycle * 32})`
          }
        >
          <path d="M0 0 L-12 52 L-6 108" fill="none" stroke="#5c2d16" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M0 0 L-12 52 L-6 108" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-18 102 L4 102 L0 118 L-20 118 Z" fill="#111827" stroke={INK} strokeWidth={4} />
        </g>

        {/* Fluffy white deer tail */}
        <path
          d="M112 -18 Q144 -34 140 -2 Q132 18 110 8 Z"
          fill="#fef3c7"
          stroke={INK}
          strokeWidth={5}
          strokeLinejoin="round"
        />

        {/* Muscular chestnut torso */}
        <ellipse cx={10} cy={4} rx={108} ry={58} fill="#8b4a26" stroke={INK} strokeWidth={6} />
        {/* Warm cream underbelly */}
        <path
          d="M-66 36 Q10 66 86 32 Q12 46 -66 36 Z"
          fill="#f3d5a5"
          opacity={0.78}
        />
        {/* Autumn white spots on flank */}
        <circle cx={42} cy={-16} r={7} fill="#fde68a" opacity={0.45} />
        <circle cx={66} cy={-4} r={6} fill="#fde68a" opacity={0.45} />
        <circle cx={52} cy={8} r={5} fill="#fde68a" opacity={0.4} />

        {/* Back near leg */}
        <g transform={`translate(78 30) rotate(${mode === 'rearing' ? -24 : -gallop * 24})`}>
          <path d="M0 0 L16 54 L2 114" fill="none" stroke="#8b4a26" strokeWidth={25} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M0 0 L16 54 L2 114" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-8 108 L12 108 L8 124 L-12 124 Z" fill="#111827" stroke={INK} strokeWidth={4} />
        </g>

        {/* Front near leg (slashing razor hoof forward when rearing!) */}
        <g
          transform={
            mode === 'rearing'
              ? `translate(-46 20) rotate(${76 - slashCycle * 28})`
              : `translate(-44 34) rotate(${gallop * 26 - pawCycle * 24})`
          }
        >
          <path d="M0 0 L-16 50 L-22 108" fill="none" stroke="#9a532c" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M0 0 L-16 50 L-22 108" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          {/* Sharp razor front hoof */}
          <path d="M-36 100 L-10 100 L-16 122 L-40 116 Z" fill="#0f172a" stroke={INK} strokeWidth={4} />
          {mode === 'rearing' && (
            <path
              d="M-46 94 Q-78 120 -52 146"
              fill="none"
              stroke="#fef08a"
              strokeWidth={7}
              strokeLinecap="round"
              opacity={0.85}
            />
          )}
        </g>

        {/* Muscular neck + majestic head + branching antlers (faces LEFT by default) */}
        <g transform={`translate(-76 -18) rotate(${headPitch})`}>
          {/* Seamless Neck fill + side outlines only (no ugly seam across torso!) */}
          <path
            d="M34 32 Q-8 -18 -24 -78 L20 -82 Q44 -28 58 20 Z"
            fill="#8b4a26"
          />
          <path
            d="M32 28 Q-8 -18 -24 -78"
            fill="none"
            stroke={INK}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <path
            d="M20 -82 Q42 -30 52 10"
            fill="none"
            stroke={INK}
            strokeWidth={6}
            strokeLinecap="round"
          />
          {/* Cream chest ruff */}
          <path
            d="M-4 -42 Q-18 -14 2 16 Q18 -4 14 -38 Z"
            fill="#f5deb3"
            opacity={0.72}
          />

          {/* Head group */}
          <g transform="translate(-26 -86)">
            {/* Back Antler */}
            <path
              d="M22 -26 C26 -72, 10 -116, -24 -146 M14 -68 L-18 -88 M6 -98 L-34 -106 M-4 -122 L12 -148"
              fill="none"
              stroke="#e5c890"
              strokeWidth={14}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M22 -26 C26 -72, 10 -116, -24 -146 M14 -68 L-18 -88 M6 -98 L-34 -106 M-4 -122 L12 -148"
              fill="none"
              stroke={INK}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Back Ear */}
            <ellipse cx={26} cy={-26} rx={24} ry={11} transform="rotate(-24 26 -26)" fill="#6e381b" stroke={INK} strokeWidth={4.5} />

            {/* Sculpted Deer Head & Muzzle */}
            <path
              d="M34 -24 C36 -42, 4 -48, -22 -30 L-72 -6 C-84 0, -82 22, -64 26 L-12 24 C20 22, 42 4, 34 -24 Z"
              fill="#9a532c"
              stroke={INK}
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
            {/* Cream muzzle patch */}
            <path
              d="M-48 2 L-72 -4 C-82 2, -80 20, -64 24 L-38 22 Z"
              fill="#f3d5a5"
              opacity={0.85}
            />
            {/* Glossy black nose */}
            <ellipse cx={-74} cy={4} rx={11} ry={9} fill={INK} />
            <circle cx={-77} cy={1} r={3} fill="#ffffff" opacity={0.65} />

            {/* Front Ear */}
            <ellipse cx={34} cy={-16} rx={26} ry={12} transform="rotate(-12 34 -16)" fill="#9a532c" stroke={INK} strokeWidth={4.5} />
            <ellipse cx={34} cy={-16} rx={15} ry={5} transform="rotate(-12 34 -16)" fill="#f3d5a5" opacity={0.75} />

            {/* Front Antler (huge, gleaming, unmistakable buck silhouette!) */}
            <path
              d="M8 -30 C-2 -82, -26 -126, -68 -150 M-8 -72 L-48 -78 M-24 -106 L-72 -106 M-44 -130 L-34 -164 M-18 -96 L12 -128"
              fill="none"
              stroke="#fef3c7"
              strokeWidth={15}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 -30 C-2 -82, -26 -126, -68 -150 M-8 -72 L-48 -78 M-24 -106 L-72 -106 M-44 -130 L-34 -164 M-18 -96 L12 -128"
              fill="none"
              stroke={INK}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Expressive Eye */}
            <circle cx={-16} cy={-10} r={11} fill="#ffffff" stroke={INK} strokeWidth={3.5} />
            <circle cx={-20} cy={-10} r={5.5} fill={INK} />
            <circle cx={-22} cy={-12} r={2} fill="#ffffff" />

            {/* Angry brow vs confused brow */}
            {mode === 'confused' || mode === 'peek' ? (
              <path d="M-28 -26 Q-14 -32 -2 -24" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
            ) : (
              <path d="M-32 -20 L-2 -30" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            )}

            {/* Snorting steam puffs */}
            {(mode === 'snorting' || mode === 'antler_down' || mode === 'rearing') && (
              <g opacity={0.75 + Math.sin(time * 16) * 0.2}>
                <circle cx={-94 - (time * 36) % 28} cy={14 + ((time * 12) % 10)} r={12} fill="#ffffff" />
                <circle cx={-114 - (time * 42) % 34} cy={22 + ((time * 14) % 12)} r={16} fill="#f8fafc" opacity={0.7} />
              </g>
            )}

            {/* Confused question mark — un-mirrored when flipX is true! */}
            {mode === 'confused' && (
              <g transform={`translate(-18 ${-175 + Math.sin(time * 6) * 8}) scale(${dir} 1)`}>
                <text
                  x={0}
                  y={0}
                  textAnchor="middle"
                  fontSize={74}
                  fontWeight={900}
                  fill="#facc15"
                  stroke={INK}
                  strokeWidth={10}
                  paintOrder="stroke"
                  fontFamily="Barlow Condensed, sans-serif"
                >
                  ?
                </text>
              </g>
            )}
          </g>
        </g>
      </g>
    </g>
  );
}

/**
 * Cenário exclusivo: Trilha de Floresta de Outono ao Entardecer (luz dourada, pinheiros, folhas caindo).
 */
function AutumnTrailBackdrop({
  time,
  cameraX = 0,
  dangerTint = 0,
}: {
  time: number;
  cameraX?: number;
  dangerTint?: number;
}) {
  return (
    <g>
      <defs>
        <linearGradient id="autumnSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e1b2e" />
          <stop offset="32%" stopColor="#7c2d12" />
          <stop offset="68%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="sunBeam" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.34} />
          <stop offset="100%" stopColor="#fef08a" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="trailGround" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f2718" />
          <stop offset="50%" stopColor="#2a190f" />
          <stop offset="100%" stopColor="#160d08" />
        </linearGradient>
      </defs>

      {/* Golden sunset sky */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#autumnSky)" />

      {/* Warm glowing setting sun */}
      <circle cx={540 - cameraX * 0.08} cy={620} r={210} fill="#fef08a" opacity={0.28} />
      <circle cx={540 - cameraX * 0.08} cy={620} r={115} fill="#fde047" opacity={0.42} />

      {/* Distant mountain ridge */}
      <path
        d={`M-100 980 L160 760 L420 890 L720 710 L1020 860 L1200 780 L1200 1200 L-100 1200 Z`}
        fill="#431d13"
        transform={`translate(${-cameraX * 0.12} 0)`}
      />

      {/* Midground pine forest silhouettes */}
      <g transform={`translate(${-cameraX * 0.28} 0)`} fill="#2c140e">
        {[60, 210, 380, 560, 740, 910, 1060].map((tx, i) => {
          const h = 360 + (i % 3) * 90;
          return (
            <g key={tx} transform={`translate(${tx} ${1160 - h})`}>
              <polygon points={`0,0 -88,${h * 0.55} 88,${h * 0.55}`} />
              <polygon points={`0,${h * 0.24} -106,${h * 0.8} 106,${h * 0.8}`} />
              <rect x={-18} y={h * 0.72} width={36} height={h * 0.35} />
            </g>
          );
        })}
      </g>

      {/* Volumetric golden sunbeams */}
      <polygon points="120,0 380,0 740,1260 320,1260" fill="url(#sunBeam)" />
      <polygon points="560,0 780,0 1080,1180 760,1180" fill="url(#sunBeam)" opacity={0.7} />

      {/* Forest floor & dirt trail */}
      <rect x={0} y={1080} width={1080} height={840} fill="url(#trailGround)" />
      <path
        d="M-60 1240 Q420 1120 1140 1210 L1140 1560 Q520 1440 -60 1520 Z"
        fill="#5c3a21"
        opacity={0.62}
      />
      {/* Grass tufts */}
      <g fill="#365314" stroke={INK} strokeWidth={3}>
        {[90, 260, 480, 780, 960].map((gx, i) => (
          <path
            key={gx}
            d={`M${gx} ${1150 + (i % 2) * 35} l-14 -32 l18 16 l6 -34 l12 34 l18 -14 l-12 30 Z`}
          />
        ))}
      </g>

      {/* Drifting autumn leaves */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const lx = ((i * 185 + time * (65 + (i % 3) * 25)) % 1220) - 70;
        const ly = ((i * 210 + time * (95 + (i % 2) * 35)) % 1280) + 80;
        const rot = time * (90 + i * 24);
        const col = i % 2 === 0 ? '#f97316' : '#facc15';
        return (
          <ellipse
            key={i}
            cx={lx}
            cy={ly}
            rx={14}
            ry={7}
            fill={col}
            stroke={INK}
            strokeWidth={2.5}
            transform={`rotate(${rot} ${lx} ${ly})`}
            opacity={0.82}
          />
        );
      })}

      {/* Optional red danger pulse tint */}
      {dangerTint > 0 && (
        <rect x={0} y={0} width={1080} height={1920} fill="#ef4444" opacity={dangerTint * 0.22} />
      )}
    </g>
  );
}

/**
 * Tipografia gigante v2.1 em 2 linhas, sem caixa borrada e sem colisão com legendas.
 */
function DisplayTitle({
  line1,
  line2,
  accent = '#facc15',
  y = 186,
  scale = 1,
}: {
  line1: string;
  line2: string;
  accent?: string;
  y?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(540 ${y}) scale(${scale})`}>
      <text
        x={0}
        y={0}
        textAnchor="middle"
        fontSize={88}
        fontWeight={900}
        fill="#ffffff"
        stroke="#0b1120"
        strokeWidth={18}
        strokeLinejoin="round"
        paintOrder="stroke"
        fontFamily="Barlow Condensed, sans-serif"
        letterSpacing={2}
      >
        {line1}
      </text>
      <text
        x={0}
        y={88}
        textAnchor="middle"
        fontSize={94}
        fontWeight={900}
        fill={accent}
        stroke="#0b1120"
        strokeWidth={18}
        strokeLinejoin="round"
        paintOrder="stroke"
        fontFamily="Barlow Condensed, sans-serif"
        letterSpacing={2}
      >
        {line2}
      </text>
    </g>
  );
}

/** Mochila de trilha 2D usada nas cenas de caminhada e barreira */
function HikingBackpack({x, y, scale = 1, rotation = 0}: {x: number; y: number; scale?: number; rotation?: number}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
      <rect x={-38} y={-52} width={76} height={104} rx={22} fill="#15803d" stroke={INK} strokeWidth={5.5} />
      <rect x={-30} y={-20} width={60} height={42} rx={12} fill="#166534" stroke={INK} strokeWidth={4} />
      <rect x={-26} y={-48} width={52} height={22} rx={10} fill="#eab308" stroke={INK} strokeWidth={4} />
      <line x1={-12} y1={-48} x2={-12} y2={20} stroke="#0f172a" strokeWidth={5} />
      <line x1={12} y1={-48} x2={12} y2={20} stroke="#0f172a" strokeWidth={5} />
    </g>
  );
}

/**
 * Episódio único 2D Cinematográfico: "Se um veado te atacar por trás na trilha, o que você faz?"
 * 10 planos rápidos (~2,5–3,8s), atuação física contínua e comédia no final.
 */
export function DeerSurvivalStory({time, frame, chapterId, sceneTime, sceneDuration}: CustomStoryProps) {
  const p = Math.max(0, Math.min(1, sceneTime / Math.max(sceneDuration, 0.01)));
  const pop = spring({fps: 30, frame: Math.floor(sceneTime * 30), config: {damping: 13, stiffness: 180}});

  // =========================================================================
  // CAPÍTULO 1: GANCHO (2 planos rápidos)
  // =========================================================================
  if (chapterId === 'gancho') {
    if (p < 0.48) {
      // Shot 1A (Frame 0 hook!): Trilha dourada, mascote caminhando de mochila, veado gigante empinado atrás!
      const q = p / 0.48;
      const deerX = interpolate(q, [0, 1], [290, 365], easeOut);
      const mascotX = interpolate(q, [0, 1], [740, 790], easeOut);
      const camZoom = interpolate(q, [0, 1], [1.0, 1.07], easeOut);
      return (
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <g transform={`translate(540 960) scale(${camZoom}) translate(-540 -960)`}>
            <AutumnTrailBackdrop time={time} cameraX={q * 80} dangerTint={0.45 + Math.sin(time * 12) * 0.2} />
            {/* Danger radial glow behind rearing deer */}
            <circle cx={deerX} cy={890} r={250} fill="#ef4444" opacity={0.26} />
            {/* Giant rearing buck facing RIGHT directly behind mascot */}
            <DeerCharacter mode="rearing" time={time} x={deerX} y={965} scale={1.48} flipX={true} />
            {/* Dust burst under hooves */}
            <ellipse cx={deerX + 120} cy={1125} rx={75} ry={22} fill="#fef3c7" opacity={0.45} />
            {/* Mascot hiking casually with backpack on back */}
            <HikingBackpack x={mascotX - 58} y={950} scale={1.1} rotation={-8} />
            <Mascot expression="curious" pose="walking" time={time} x={mascotX} y={920} scale={1.45} />
            {/* Red alert ! above mascot */}
            <text
              x={mascotX + 12}
              y={660 + Math.sin(time * 18) * 8}
              textAnchor="middle"
              fontSize={120}
              fontWeight={900}
              fill="#ef4444"
              stroke="#ffffff"
              strokeWidth={14}
              paintOrder="stroke"
              fontFamily="Barlow Condensed, sans-serif"
            >
              !
            </text>
          </g>
          <DisplayTitle line1="VEADO ATRÁS" line2="DE VOCÊ?!" accent="#facc15" scale={0.94 + pop * 0.06} />
        </svg>
      );
    }

    // Shot 1B: Mascote tenta abaixar / correr de costas -> X gigante vermelho + veado avançando!
    const q = (p - 0.48) / 0.52;
    const shakeX = Math.sin(time * 42) * 7;
    const mascotX = interpolate(q, [0, 1], [590, 820], easeOut);
    const deerX = interpolate(q, [0, 1], [150, 440], easeOut);
    const stampPop = spring({fps: 30, frame: Math.max(0, Math.floor((q * sceneDuration * 0.52) * 30)), config: {damping: 11, stiffness: 210}});
    return (
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <g transform={`translate(${shakeX} 0)`}>
          <AutumnTrailBackdrop time={time} cameraX={120 + q * 240} dangerTint={0.7} />
          {/* Speed lines */}
          {[420, 560, 740, 920, 1080].map((ly, i) => (
            <line
              key={ly}
              x1={((i * 170 - time * 900) % 1200) + 1200}
              y1={ly}
              x2={(((i * 170 - time * 900) % 1200) + 1200) - 220}
              y2={ly}
              stroke="#fef08a"
              strokeWidth={7}
              strokeLinecap="round"
              opacity={0.55}
            />
          ))}
          <DeerCharacter mode="charging" time={time} x={deerX} y={990} scale={1.45} flipX={true} />
          <Mascot expression="shocked" pose={q < 0.35 ? 'ducking' : 'running'} time={time} x={mascotX} y={960} scale={1.45} />
          {/* Giant bold RED X over running away */}
          <g transform={`translate(${mascotX} 920) scale(${stampPop * 1.15})`} opacity={0.92}>
            <path d="M-85 -85 L85 85 M85 -85 L-85 85" stroke="#0b1120" strokeWidth={34} strokeLinecap="round" />
            <path d="M-85 -85 L85 85 M85 -85 L-85 85" stroke="#ef4444" strokeWidth={20} strokeLinecap="round" />
          </g>
        </g>
        <DisplayTitle line1="NÃO ABAIXA" line2="NEM CORRA!" accent="#fb7185" />
      </svg>
    );
  }

  // =========================================================================
  // CAPÍTULO 2: PERIGO REAL (100+ KG, 50 KM/H, CASCOS IGUAL NAVALHA)
  // =========================================================================
  if (chapterId === 'perigo') {
    if (p < 0.52) {
      // Shot 2A: Close-up épico do veado bufando vapor + indicadores 100+ KG e 50 KM/H
      const q = p / 0.52;
      const zoom = interpolate(q, [0, 1], [1.02, 1.14], easeOut);
      const statPop = spring({fps: 30, frame: Math.max(0, Math.floor(sceneTime * 30) - 8), config: {damping: 12, stiffness: 170}});
      return (
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <g transform={`translate(540 960) scale(${zoom}) translate(-540 -960)`}>
            <AutumnTrailBackdrop time={time} cameraX={300 + q * 90} dangerTint={0.5} />
            <DeerCharacter mode="snorting" time={time} x={625} y={1020} scale={1.74} />
          </g>
          {/* Floating kinetic impact callouts clearly separated from antlers */}
          <g transform={`translate(215 470) rotate(-7) scale(${statPop})`}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontSize={100}
              fontWeight={900}
              fill="#facc15"
              stroke="#0b1120"
              strokeWidth={18}
              paintOrder="stroke"
              fontFamily="Barlow Condensed, sans-serif"
            >
              100+ KG
            </text>
          </g>
          <g transform={`translate(835 520) rotate(6) scale(${statPop})`}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontSize={98}
              fontWeight={900}
              fill="#fb7185"
              stroke="#0b1120"
              strokeWidth={18}
              paintOrder="stroke"
              fontFamily="Barlow Condensed, sans-serif"
            >
              50 KM/H
            </text>
          </g>
          <DisplayTitle line1="PARECE PIADA," line2="MAS É BRUTAL!" accent="#fb7185" />
        </svg>
      );
    }

    // Shot 2B: Veado empinado golpeando com cascos dianteiros igual navalha + mascote desviando!
    const q = (p - 0.52) / 0.48;
    const shakeY = Math.sin(time * 48) * 8;
    const mascotX = interpolate(q, [0, 1], [670, 845], easeOut);
    const mascotRot = interpolate(q, [0, 1], [12, 34], easeOut);
    return (
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <g transform={`translate(0 ${shakeY})`}>
          <AutumnTrailBackdrop time={time} cameraX={420} dangerTint={0.85} />
          <DeerCharacter mode="rearing" time={time} x={355} y={950} scale={1.72} flipX={true} />
          {/* Razor hoof slash arcs */}
          <g transform="translate(565 895)">
            <path d="M-30 -90 Q70 -10 15 110" fill="none" stroke="#ffffff" strokeWidth={14} strokeLinecap="round" opacity={0.92} />
            <path d="M10 -110 Q110 -20 55 100" fill="none" stroke="#facc15" strokeWidth={10} strokeLinecap="round" opacity={0.85} />
            <path d="M-55 -60 Q45 10 -5 120" fill="none" stroke="#ef4444" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
          </g>
          <Mascot expression="shocked" pose="falling" time={time} x={mascotX} y={985} scale={1.4} rotation={mascotRot} hideShadow />
        </g>
        <DisplayTitle line1="CASCOS IGUAL" line2="NAVALHA!" accent="#facc15" />
      </svg>
    );
  }

  // =========================================================================
  // CAPÍTULO 3: POSTURA CERTA (DE PÉ, DE FRENTE, BRAÇOS PRA CIMA + BARREIRA)
  // =========================================================================
  if (chapterId === 'postura') {
    if (p < 0.50) {
      // Shot 3A: Mascote vira de frente, fica grande com braços erguidos e grita firme!
      const q = p / 0.50;
      const mascotScale = interpolate(q, [0, 0.4, 1], [1.35, 1.62, 1.66], easeOut);
      const deerBack = interpolate(q, [0, 1], [290, 210], easeOut);
      return (
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <AutumnTrailBackdrop time={time} cameraX={500 - q * 40} />
          {/* Heroic cyan aura & voice sound-wave rings */}
          {[0, 1, 2].map((r) => {
            const rad = 110 + ((time * 240 + r * 95) % 280);
            const op = Math.max(0, 1 - (rad - 110) / 280) * 0.65;
            return (
              <circle
                key={r}
                cx={680}
                cy={820}
                r={rad}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={9}
                opacity={op}
              />
            );
          })}
          {/* Buck hesitating on the left */}
          <DeerCharacter mode="snorting" time={time} x={deerBack} y={1020} scale={1.25} flipX={true} />
          {/* Tall heroic mascot facing LEFT toward the deer with arms raised */}
          <Mascot expression="determined" pose="celebrating" time={time} x={700} y={910} scale={mascotScale} flipX={true} />
          <DisplayTitle line1="FIQUE DE PÉ" line2="E DE FRENTE!" accent="#38bdf8" />
        </svg>
      );
    }

    // Shot 3B: Mascote coloca tronco de pinheiro e mochila como barreira física!
    const q = (p - 0.50) / 0.50;
    const shieldPulse = 0.75 + Math.sin(time * 10) * 0.25;
    const mascotX = interpolate(q, [0, 1], [810, 745], easeOut);
    return (
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <AutumnTrailBackdrop time={time} cameraX={560} />
        {/* Buck blocked on the left */}
        <DeerCharacter mode="snorting" time={time} x={245} y={1010} scale={1.32} flipX={true} />

        {/* Massive solid pine tree trunk barrier in the center */}
        <g transform="translate(500 0)">
          <rect x={-58} y={360} width={116} height={860} fill="#5c341d" stroke={INK} strokeWidth={7} />
          <path d="M-24 410 L-16 1160 M18 460 L26 1140" stroke="#3b1f10" strokeWidth={7} strokeLinecap="round" />
          {/* Foliage canopy */}
          <polygon points="0,250 -230,520 230,520" fill="#166534" stroke={INK} strokeWidth={6} />
          <polygon points="0,370 -200,610 200,610" fill="#15803d" stroke={INK} strokeWidth={6} />
          {/* Glowing green barrier indicator */}
          <line
            x1={-76}
            y1={560}
            x2={-76}
            y2={1160}
            stroke="#4ade80"
            strokeWidth={10}
            strokeDasharray="24 16"
            opacity={shieldPulse}
          />
        </g>

        {/* Mascot safely behind tree holding hiking backpack out as shield */}
        <Mascot expression="determined" pose="pointing_left" time={time} x={mascotX} y={935} scale={1.45} flipX={true} />
        <HikingBackpack x={mascotX - 110} y={965} scale={1.25} rotation={-6} />

        <DisplayTitle line1="USE ÁRVORE" line2="OU MOCHILA!" accent="#4ade80" />
      </svg>
    );
  }

  // =========================================================================
  // CAPÍTULO 4: DEFESA CONTRA GALHADA + RECUE OLHO NO OLHO
  // =========================================================================
  if (chapterId === 'defesa') {
    if (p < 0.50) {
      // Shot 4A: Veado abaixa a galhada para investir + alerta NÃO SEGURE OS CHIFRES!
      const q = p / 0.50;
      const deerX = interpolate(q, [0, 1], [235, 305], easeOut);
      const xPop = spring({fps: 30, frame: Math.max(0, Math.floor(sceneTime * 30) - 6), config: {damping: 12, stiffness: 190}});
      return (
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <AutumnTrailBackdrop time={time} cameraX={640} dangerTint={0.55} />
          {/* Dust kicked up by pawing hoof */}
          <circle cx={deerX + 45} cy={1135} r={34 + Math.sin(time * 16) * 8} fill="#fde68a" opacity={0.5} />
          <DeerCharacter mode="antler_down" time={time} x={deerX} y={1000} scale={1.5} flipX={true} />

          {/* Glowing danger outline on antlers with big red X (Don't grab!) */}
          <g transform={`translate(${deerX + 295} 845) scale(${xPop})`}>
            <circle cx={0} cy={0} r={92} fill="#ef4444" fillOpacity={0.22} stroke="#ef4444" strokeWidth={12} />
            <path d="M-50 -50 L50 50 M50 -50 L-50 50" stroke="#ef4444" strokeWidth={18} strokeLinecap="round" />
          </g>

          {/* Mascot keeping safe distance ready to step back */}
          <Mascot expression="worried" pose="hands_up_panic" time={time} x={870} y={960} scale={1.38} flipX={true} />
          <DisplayTitle line1="NÃO SEGURE" line2="OS CHIFRES!" accent="#fb7185" />
        </svg>
      );
    }

    // Shot 4B: Contato visual direto + recuando devagar de frente!
    const q = (p - 0.50) / 0.50;
    const mascotX = interpolate(q, [0, 1], [650, 860], easeOut);
    const deerX = interpolate(q, [0, 1], [295, 240], easeOut);
    return (
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <AutumnTrailBackdrop time={time} cameraX={700 - q * 80} />
        <DeerCharacter mode="confused" time={time} x={deerX} y={1015} scale={1.36} flipX={true} />

        {/* Glowing eye-contact lock line */}
        <line
          x1={deerX + 160}
          y1={860}
          x2={mascotX - 36}
          y2={845}
          stroke="#facc15"
          strokeWidth={8}
          strokeDasharray="20 14"
          opacity={0.85}
        />
        <circle cx={deerX + 160} cy={860} r={14} fill="#facc15" />
        <circle cx={mascotX - 36} cy={845} r={14} fill="#facc15" />

        {/* Backward movement arrows behind mascot */}
        <g transform={`translate(${mascotX + 115} 990)`} opacity={0.9}>
          <path d="M-25 0 L35 0 M14 -20 L38 0 L14 20" fill="none" stroke="#4ade80" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <Mascot expression="determined" pose="walking" time={time * 0.7} x={mascotX} y={940} scale={1.42} flipX={true} />
        <DisplayTitle line1="RECUE DEVAGAR" line2="OLHO NO OLHO" accent="#facc15" />
      </svg>
    );
  }

  // =========================================================================
  // CAPÍTULO 5: ENCERRAMENTO CÔMICO (DM BAIT + COMENTA O PRÓXIMO)
  // =========================================================================
  if (p < 0.54) {
    // Shot 5A: O amigo dramático sai correndo de costas desesperado enquanto o veado olha com "?"
    const q = p / 0.54;
    const friendX = interpolate(q, [0, 1], [540, 900], easeOut);
    return (
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <AutumnTrailBackdrop time={time} cameraX={760 + q * 120} />
        {/* Confused Buck watching the panicked friend sprint away */}
        <DeerCharacter mode="confused" time={time} x={275} y={1010} scale={1.38} flipX={true} />

        {/* Friend in RED shirt running wildly backwards flailing arms! */}
        <g>
          {/* Running dust puffs */}
          <circle cx={friendX - 95} cy={1135} r={24} fill="#fef3c7" opacity={0.55} />
          <circle cx={friendX - 140} cy={1125} r={18} fill="#fef3c7" opacity={0.4} />
          <Mascot
            expression="shocked"
            pose="running"
            time={time * 1.45}
            x={friendX}
            y={955}
            scale={1.46}
            shirtColor="#ef4444"
          />
          {/* Comic sweat drops flying off friend */}
          <circle cx={friendX - 75} cy={835} r={9} fill="#38bdf8" stroke={INK} strokeWidth={3} />
          <circle cx={friendX - 102} cy={865} r={7} fill="#38bdf8" stroke={INK} strokeWidth={3} />
        </g>

        <DisplayTitle line1="SEU AMIGO" line2="NA TRILHA:" accent="#facc15" />
      </svg>
    );
  }

  // Shot 5B: Mascote sorrindo na trilha apontando pro espectador + veado espiando atrás da árvore!
  const q = (p - 0.54) / 0.46;
  const peekX = interpolate(q, [0, 1], [110, 210], easeOut);
  const ctaPop = spring({fps: 30, frame: Math.max(0, Math.floor((q * sceneDuration * 0.46) * 30)), config: {damping: 12, stiffness: 170}});
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <AutumnTrailBackdrop time={time} cameraX={820} />

      {/* Curious deer peeking from behind pine tree on left */}
      <DeerCharacter mode="peek" time={time} x={peekX} y={1040} scale={1.18} flipX={true} />
      <rect x={-10} y={420} width={155} height={820} fill="#5c341d" stroke={INK} strokeWidth={7} />
      <polygon points="75,260 -120,560 270,560" fill="#166534" stroke={INK} strokeWidth={6} />

      {/* Hero Mascot smirking & pointing */}
      <Mascot expression="smug" pose="pointing_right" time={time} x={645} y={915} scale={1.68} />

      <DisplayTitle line1="MANDA PRO" line2="SEU AMIGO!" accent="#facc15" scale={0.92 + ctaPop * 0.08} />
    </svg>
  );
}
