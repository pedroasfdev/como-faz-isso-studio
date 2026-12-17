import React from 'react';
import {Easing, interpolate, spring} from 'remotion';
import type {CustomStoryProps} from '../registry';

const LINE = '#1e1b4b'; // Rich deep-indigo ink (warmer and cleaner than harsh pure black)
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const easeOut = {...clamp, easing: Easing.out(Easing.cubic)};

type HandSign = 'none' | 'rock' | 'paper' | 'scissors' | 'point' | 'fist_pump';
type FaceMood = 'confident' | 'smirk' | 'shock' | 'focused' | 'happy' | 'sweat';

type CharTheme = {
  skin: string;
  skinShadow: string;
  hair: string;
  hairHi: string;
  hoodie: string;
  hoodieShadow: string;
  hoodieHi: string;
  pants: string;
  shoe: string;
  eyeColor: string;
  hairStyle: 'swoop' | 'spiky';
};

const HERO_THEME: CharTheme = {
  skin: '#ffd6b0',
  skinShadow: '#efb586',
  hair: '#3b2417',
  hairHi: '#6b422a',
  hoodie: '#2563eb',
  hoodieShadow: '#1d4ed8',
  hoodieHi: '#60a5fa',
  pants: '#1e293b',
  shoe: '#f8fafc',
  eyeColor: '#1e3a8a',
  hairStyle: 'swoop',
};

const RIVAL_THEME: CharTheme = {
  skin: '#f6c79c',
  skinShadow: '#e2a673',
  hair: '#1f2937',
  hairHi: '#475569',
  hoodie: '#e11d48',
  hoodieShadow: '#be123c',
  hoodieHi: '#fb7185',
  pants: '#334155',
  shoe: '#facc15',
  eyeColor: '#7f1d1d',
  hairStyle: 'spiky',
};

/**
 * Mão cartoon ilustrada (Pedra, Papel ou Tesoura) com dedos reais, sombra suave e contorno limpo.
 * Desenhada apontando para a DIREITA por padrão.
 */
function CartoonHand({
  sign,
  skin = '#ffd6b0',
  shadow = '#efb586',
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
  flipX = false,
  glow,
}: {
  sign: HandSign;
  skin?: string;
  shadow?: string;
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  flipX?: boolean;
  glow?: string;
}) {
  if (sign === 'none') return null;
  const dir = flipX ? -1 : 1;

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale * dir} ${scale})`}>
      {glow && <circle cx={14} cy={0} r={54} fill={glow} opacity={0.28} />}

      {/* PEDRA: Punho fechado robusto com dedos dobrados e polegar */}
      {(sign === 'rock' || sign === 'fist_pump') && (
        <g>
          {/* Pulso */}
          <rect x={-38} y={-18} width={28} height={36} rx={10} fill={skin} stroke={LINE} strokeWidth={4.5} />
          {/* Corpo do punho */}
          <rect x={-16} y={-28} width={62} height={56} rx={22} fill={skin} stroke={LINE} strokeWidth={5} />
          {/* Sombra inferior */}
          <path d="M-12 10 Q15 24 42 12 L42 18 Q15 28 -12 18 Z" fill={shadow} />
          {/* Divisórias dos 4 dedos dobrados */}
          <path d="M20 -26 L20 26 M34 -24 L34 24" stroke={LINE} strokeWidth={4} strokeLinecap="round" />
          <path d="M6 -10 L44 -10 M6 6 L44 6" stroke={LINE} strokeWidth={3.5} strokeLinecap="round" opacity={0.55} />
          {/* Polegar cruzando na frente */}
          <path
            d="M-4 -24 Q20 -36 32 -14 Q28 -2 6 -6 Z"
            fill={skin}
            stroke={LINE}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* PAPEL: Mão aberta expressiva com 5 dedos esticados */}
      {sign === 'paper' && (
        <g>
          {/* Polegar pra cima */}
          <path
            d="M-8 -16 Q-2 -44 16 -44 Q26 -42 20 -20 Z"
            fill={skin}
            stroke={LINE}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
          {/* Palma */}
          <rect x={-26} y={-24} width={50} height={50} rx={18} fill={skin} stroke={LINE} strokeWidth={4.5} />
          {/* 4 dedos esticados */}
          <rect x={14} y={-24} width={44} height={13} rx={6.5} fill={skin} stroke={LINE} strokeWidth={4} />
          <rect x={18} y={-11} width={50} height={13} rx={6.5} fill={skin} stroke={LINE} strokeWidth={4} />
          <rect x={16} y={2} width={46} height={13} rx={6.5} fill={skin} stroke={LINE} strokeWidth={4} />
          <rect x={12} y={14} width={38} height={12} rx={6} fill={skin} stroke={LINE} strokeWidth={4} />
          {/* Detalhe sombra na palma */}
          <path d="M-10 8 Q6 16 18 10" fill="none" stroke={shadow} strokeWidth={5} strokeLinecap="round" />
        </g>
      )}

      {/* TESOURA: Dois dedos em V (indicador + médio) + dedos dobrados */}
      {sign === 'scissors' && (
        <g>
          {/* Dedo médio (baixo do V) */}
          <rect
            x={10}
            y={-4}
            width={56}
            height={14}
            rx={7}
            transform="rotate(14 14 2)"
            fill={skin}
            stroke={LINE}
            strokeWidth={4.2}
          />
          {/* Dedo indicador (topo do V) */}
          <rect
            x={10}
            y={-22}
            width={58}
            height={14}
            rx={7}
            transform="rotate(-16 14 -14)"
            fill={skin}
            stroke={LINE}
            strokeWidth={4.2}
          />
          {/* Base da mão */}
          <rect x={-24} y={-24} width={46} height={48} rx={18} fill={skin} stroke={LINE} strokeWidth={4.5} />
          {/* Anelar e mindinho dobrados */}
          <rect x={4} y={4} width={24} height={12} rx={6} fill={shadow} stroke={LINE} strokeWidth={3.8} />
          <rect x={0} y={14} width={22} height={11} rx={5.5} fill={shadow} stroke={LINE} strokeWidth={3.8} />
          {/* Polegar segurando dedos dobrados */}
          <path
            d="M-6 2 Q12 -4 20 8 Q14 18 -4 14 Z"
            fill={skin}
            stroke={LINE}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Apontando confiante */}
      {sign === 'point' && (
        <g>
          <rect x={14} y={-20} width={52} height={14} rx={7} fill={skin} stroke={LINE} strokeWidth={4.2} />
          <rect x={-22} y={-22} width={44} height={46} rx={16} fill={skin} stroke={LINE} strokeWidth={4.5} />
          <rect x={4} y={-4} width={24} height={12} rx={6} fill={shadow} stroke={LINE} strokeWidth={3.8} />
          <rect x={2} y={8} width={22} height={12} rx={6} fill={shadow} stroke={LINE} strokeWidth={3.8} />
        </g>
      )}
    </g>
  );
}

/**
 * Personagem 2D Ilustrado v3.0 (estilo cartoon moderno / Pixar-lite):
 * Cabeça esculpida com bochechas, cabelo estilizado com brilho, olhos com pupila e reflexo,
 * moletom escolar detalhado com capuz/cordões e braços/mãos reais!
 */
function StudentCharacter({
  theme,
  mood,
  handSign = 'none',
  armMode = 'idle',
  time,
  x,
  y,
  scale = 1,
  flipX = false,
}: {
  theme: CharTheme;
  mood: FaceMood;
  handSign?: HandSign;
  armMode?: 'idle' | 'jokenpo' | 'throw' | 'celebrate' | 'panic' | 'think';
  time: number;
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
}) {
  const dir = flipX ? -1 : 1;
  const breathe = Math.sin(time * 4.2) * 3.5;
  const pump = armMode === 'jokenpo' ? Math.sin(time * 16) * 26 : 0;
  const celebrateBounce = armMode === 'celebrate' ? -Math.abs(Math.sin(time * 9)) * 18 : 0;
  const panicShake = armMode === 'panic' ? Math.sin(time * 32) * 5 : 0;
  const headTilt =
    armMode === 'think' ? -7 : armMode === 'celebrate' ? Math.sin(time * 7) * 5 : armMode === 'panic' ? Math.sin(time * 22) * 4 : Math.sin(time * 2.5) * 2;

  return (
    <g transform={`translate(${x + panicShake} ${y + celebrateBounce}) scale(${scale * dir} ${scale})`}>
      {/* Sombra no chão */}
      <ellipse cx={0} cy={292} rx={78} ry={16} fill="#0f172a" opacity={0.22} />

      <g transform={`translate(0 ${breathe})`}>
        {/* Pernas + tênis estilosos */}
        <g>
          {/* Perna esquerda */}
          <path d="M-28 168 L-34 268" stroke={theme.pants} strokeWidth={32} strokeLinecap="round" />
          <path d="M-28 168 L-34 268" stroke={LINE} strokeWidth={5.5} fill="none" strokeLinecap="round" opacity={0.2} />
          <rect x={-50} y={168} width={32} height={96} rx={14} fill={theme.pants} stroke={LINE} strokeWidth={5} />
          {/* Tênis esquerdo */}
          <path d="M-54 262 Q-54 246 -28 248 L-6 254 Q6 258 4 274 L-54 274 Z" fill={theme.shoe} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
          <line x1={-52} y1={270} x2={2} y2={270} stroke="#94a3b8" strokeWidth={4} />

          {/* Perna direita */}
          <rect x={16} y={168} width={32} height={96} rx={14} fill={theme.pants} stroke={LINE} strokeWidth={5} />
          {/* Tênis direito */}
          <path d="M12 262 Q12 246 38 248 L62 254 Q74 258 72 274 L12 274 Z" fill={theme.shoe} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
          <line x1={14} y1={270} x2={70} y2={270} stroke="#94a3b8" strokeWidth={4} />
        </g>

        {/* Braço de trás (esquerdo) — rotação positiva levanta para fora-cima à esquerda! */}
        {armMode === 'celebrate' || armMode === 'panic' ? (
          <g transform={`translate(-56 46) rotate(${armMode === 'celebrate' ? 138 + Math.sin(time * 10) * 10 : 148 + Math.sin(time * 24) * 12})`}>
            <rect x={-16} y={-12} width={32} height={96} rx={16} fill={theme.hoodieShadow} stroke={LINE} strokeWidth={5} />
            <circle cx={0} cy={88} r={18} fill={theme.skin} stroke={LINE} strokeWidth={4.5} />
          </g>
        ) : (
          <g transform="translate(-54 52) rotate(14)">
            <rect x={-15} y={-10} width={30} height={94} rx={15} fill={theme.hoodieShadow} stroke={LINE} strokeWidth={5} />
            <circle cx={0} cy={86} r={17} fill={theme.skinShadow} stroke={LINE} strokeWidth={4.5} />
          </g>
        )}

        {/* Tronco: Moletom moderno com sombra lateral, bolso canguru e cordões brancos! */}
        <g>
          <path
            d="M-64 36 C-64 12, -38 2, 0 2 C38 2, 64 12, 64 36 L58 176 C58 188, -58 188, -58 176 Z"
            fill={theme.hoodie}
            stroke={LINE}
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
          {/* Sombra cel-shading do lado esquerdo do moletom */}
          <path
            d="M-61 38 C-61 16, -38 6, -12 6 L-18 182 L-55 180 Z"
            fill={theme.hoodieShadow}
            opacity={0.45}
          />
          {/* Brilho suave no ombro direito (rim light) */}
          <path d="M28 14 Q52 22 56 54" fill="none" stroke={theme.hoodieHi} strokeWidth={7} strokeLinecap="round" opacity={0.75} />
          {/* Gola / capuz atrás do pescoço */}
          <path d="M-38 14 Q0 42 38 14 Q28 -6 0 -4 Q-28 -6 -38 14 Z" fill={theme.hoodieShadow} stroke={LINE} strokeWidth={4.5} />
          {/* Bolso canguru */}
          <path d="M-36 116 L36 116 L44 162 L-44 162 Z" fill={theme.hoodieShadow} opacity={0.5} stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
          {/* Cordões brancos do moletom */}
          <path d="M-12 24 Q-16 58 -10 78 M12 24 Q16 58 10 78" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
          <circle cx={-10} cy={80} r={4} fill="#facc15" />
          <circle cx={10} cy={80} r={4} fill="#facc15" />
          {/* Barra inferior do moletom */}
          <rect x={-58} y={166} width={116} height={18} rx={7} fill={theme.hoodieShadow} stroke={LINE} strokeWidth={4.5} />
        </g>

        {/* Pescoço com sombra sob o queixo */}
        <rect x={-16} y={-24} width={32} height={38} rx={12} fill={theme.skin} stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-12} rx={15} ry={8} fill={theme.skinShadow} />

        {/* CABEÇA ESCULPIDA CARTOON MODERNA (nada de bolinha branca chapada!) */}
        <g transform={`translate(0 -92) rotate(${headTilt})`}>
          {/* Orelha esquerda */}
          <ellipse cx={-74} cy={8} rx={14} ry={19} fill={theme.skinShadow} stroke={LINE} strokeWidth={4.5} />
          {/* Orelha direita */}
          <ellipse cx={74} cy={8} rx={14} ry={19} fill={theme.skin} stroke={LINE} strokeWidth={4.5} />
          <path d="M72 2 Q78 8 72 15" fill="none" stroke={theme.skinShadow} strokeWidth={3.5} strokeLinecap="round" />

          {/* Rosto suave com queixo desenhado */}
          <path
            d="M-74 -12 C-76 -66, -42 -84, 0 -84 C44 -84, 76 -64, 74 -10 C72 42, 42 74, 4 76 C-38 76, -72 42, -74 -12 Z"
            fill={theme.skin}
            stroke={LINE}
            strokeWidth={5.5}
          />
          {/* Cel-shading suave no lado esquerdo do rosto */}
          <path
            d="M-71 -12 C-72 -52, -48 -74, -22 -78 C-48 -58, -56 -12, -48 34 C-42 54, -22 68, -6 72 C-42 70, -68 38, -71 -12 Z"
            fill={theme.skinShadow}
            opacity={0.55}
          />
          {/* Bochechas coradas sutis */}
          <ellipse cx={-38} cy={22} rx={14} ry={7} fill="#fb7185" opacity={0.28} />
          <ellipse cx={42} cy={22} rx={14} ry={7} fill="#fb7185" opacity={0.28} />
          {/* Narizinho cartoon delicado */}
          <path d="M10 4 Q18 12 10 18" fill="none" stroke={theme.skinShadow} strokeWidth={5} strokeLinecap="round" />
          <path d="M11 6 Q16 12 11 16" fill="none" stroke={LINE} strokeWidth={3} strokeLinecap="round" opacity={0.55} />

          {/* OLHOS EXPRESSIVOS COM ÍRIS, PUPILA E BRILHO */}
          {mood === 'happy' ? (
            <g fill="none" stroke={LINE} strokeWidth={6} strokeLinecap="round">
              <path d="M-36 -6 Q-22 -22 -8 -6" />
              <path d="M20 -6 Q34 -22 48 -6" />
            </g>
          ) : (
            <g>
              {/* Olho esquerdo */}
              <ellipse cx={-20} cy={-6} rx={15} ry={mood === 'shock' ? 22 : 18} fill="#ffffff" stroke={LINE} strokeWidth={4.2} />
              <circle cx={-16} cy={-4} r={mood === 'shock' ? 6.5 : 9.5} fill={theme.eyeColor} />
              <circle cx={-15} cy={-4} r={mood === 'shock' ? 4 : 5.5} fill="#0f172a" />
              <circle cx={-20} cy={-10} r={3.8} fill="#ffffff" />

              {/* Olho direito */}
              <ellipse cx={34} cy={-6} rx={15} ry={mood === 'shock' ? 22 : 18} fill="#ffffff" stroke={LINE} strokeWidth={4.2} />
              <circle cx={38} cy={-4} r={mood === 'shock' ? 6.5 : 9.5} fill={theme.eyeColor} />
              <circle cx={39} cy={-4} r={mood === 'shock' ? 4 : 5.5} fill="#0f172a" />
              <circle cx={34} cy={-10} r={3.8} fill="#ffffff" />
            </g>
          )}

          {/* SOBRANCELHAS DINÂMICAS */}
          {mood === 'confident' || mood === 'focused' ? (
            <g stroke={theme.hair} strokeWidth={7} strokeLinecap="round">
              <path d="M-38 -32 L-6 -24" />
              <path d="M52 -32 L20 -24" />
            </g>
          ) : mood === 'smirk' ? (
            <g stroke={theme.hair} strokeWidth={6.5} strokeLinecap="round">
              <path d="M-38 -28 Q-22 -36 -6 -28" fill="none" />
              <path d="M20 -26 L52 -34" />
            </g>
          ) : mood === 'shock' || mood === 'sweat' ? (
            <g stroke={theme.hair} strokeWidth={6.5} strokeLinecap="round" fill="none">
              <path d="M-38 -26 Q-22 -42 -6 -32" />
              <path d="M20 -32 Q36 -42 52 -26" />
            </g>
          ) : (
            <g stroke={theme.hair} strokeWidth={6.5} strokeLinecap="round" fill="none">
              <path d="M-36 -30 Q-20 -38 -6 -30" />
              <path d="M20 -30 Q36 -38 50 -30" />
            </g>
          )}

          {/* BOCA EXPRESSIVA */}
          {mood === 'shock' ? (
            <g transform="translate(8 42)">
              <ellipse cx={0} cy={0} rx={18} ry={22} fill="#7f1d1d" stroke={LINE} strokeWidth={4.5} />
              <path d="M-12 -14 L12 -14 L10 -6 L-10 -6 Z" fill="#ffffff" />
              <ellipse cx={0} cy={14} rx={11} ry={6} fill="#fb7185" />
            </g>
          ) : mood === 'smirk' || mood === 'confident' ? (
            <g transform="translate(8 38)">
              <path d="M-22 2 Q6 14 28 -8" fill="none" stroke={LINE} strokeWidth={5.5} strokeLinecap="round" />
              <path d="M16 -2 Q24 -6 26 -11" fill="none" stroke={LINE} strokeWidth={3} strokeLinecap="round" />
            </g>
          ) : mood === 'happy' ? (
            <g transform="translate(8 36)">
              <path d="M-28 -4 Q0 32 28 -4 Z" fill="#881337" stroke={LINE} strokeWidth={4.5} strokeLinejoin="round" />
              <path d="M-22 -2 L22 -2 L18 6 L-18 6 Z" fill="#ffffff" />
              <ellipse cx={0} cy={12} rx={13} ry={5} fill="#fb7185" />
            </g>
          ) : mood === 'sweat' ? (
            <path d="M-16 44 Q-4 34 8 44 Q20 34 30 44" fill="none" stroke={LINE} strokeWidth={5} strokeLinecap="round" />
          ) : (
            <path d="M-12 40 L24 38" stroke={LINE} strokeWidth={5.5} strokeLinecap="round" />
          )}

          {/* CABELO ESTILIZADO COM VOLUME E BRILHO */}
          {theme.hairStyle === 'swoop' ? (
            <g>
              <path
                d="M-78 -14 C-86 -74, -46 -112, 10 -108 C56 -104, 86 -76, 82 -20 C76 -46, 56 -56, 36 -50 C48 -68, 22 -74, -2 -58 C6 -72, -18 -76, -42 -52 C-58 -36, -66 -18, -72 2 Z"
                fill={theme.hair}
                stroke={LINE}
                strokeWidth={5.5}
                strokeLinejoin="round"
              />
              {/* Franja estilizada */}
              <path d="M-26 -96 Q16 -114 54 -84 Q24 -94 -26 -96 Z" fill={theme.hairHi} opacity={0.65} />
            </g>
          ) : (
            <g>
              {/* Cabelo espetado dinâmico pro rival */}
              <path
                d="M-78 -14 C-84 -62, -62 -92, -32 -106 L-18 -88 L4 -116 L20 -90 L52 -110 L46 -80 C74 -72, 86 -48, 80 -14 C72 -42, 54 -56, 26 -52 L14 -68 L-8 -52 L-24 -64 C-50 -52, -66 -34, -72 2 Z"
                fill={theme.hair}
                stroke={LINE}
                strokeWidth={5.5}
                strokeLinejoin="round"
              />
              <path d="M-10 -94 L4 -108 L14 -90 Z M32 -92 L46 -102 L42 -82 Z" fill={theme.hairHi} opacity={0.6} />
            </g>
          )}

          {/* Gota de suor cartoon quando em pânico/suando */}
          {(mood === 'shock' || mood === 'sweat') && (
            <path
              d="M-66 -46 Q-76 -26 -66 -18 Q-56 -26 -66 -46 Z"
              fill="#38bdf8"
              stroke={LINE}
              strokeWidth={3.5}
            />
          )}
        </g>

        {/* Braço da frente (direito) — joga Pedra/Papel/Tesoura ou comemora! */}
        {armMode === 'jokenpo' || armMode === 'throw' ? (
          <g transform={`translate(42 54) translate(0 ${pump})`}>
            {/* Manga estendida pra frente */}
            <path
              d="M-6 -14 L68 -4 Q82 -2 82 14 Q82 28 66 28 L-8 22 Z"
              fill={theme.hoodie}
              stroke={LINE}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <CartoonHand
              sign={handSign === 'none' ? 'rock' : handSign}
              skin={theme.skin}
              shadow={theme.skinShadow}
              x={108}
              y={10}
              scale={1.08}
            />
          </g>
        ) : armMode === 'celebrate' || armMode === 'panic' ? (
          <g transform={`translate(54 44) rotate(${armMode === 'celebrate' ? -138 - Math.sin(time * 10) * 10 : -148 - Math.sin(time * 24) * 12})`}>
            <rect x={-16} y={-12} width={32} height={96} rx={16} fill={theme.hoodie} stroke={LINE} strokeWidth={5} />
            <circle cx={0} cy={88} r={18} fill={theme.skin} stroke={LINE} strokeWidth={4.5} />
          </g>
        ) : armMode === 'think' ? (
          <g transform="translate(46 56)">
            <path
              d="M-6 0 Q42 18 32 -32 L6 -44 Q12 -10 -14 -14 Z"
              fill={theme.hoodie}
              stroke={LINE}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <circle cx={14} cy={-44} r={18} fill={theme.skin} stroke={LINE} strokeWidth={4.5} />
          </g>
        ) : (
          <g transform="translate(54 52) rotate(-14)">
            <rect x={-15} y={-10} width={30} height={94} rx={15} fill={theme.hoodie} stroke={LINE} strokeWidth={5} />
            <circle cx={0} cy={86} r={17} fill={theme.skin} stroke={LINE} strokeWidth={4.5} />
          </g>
        )}
      </g>
    </g>
  );
}

/**
 * Cenário 2D Ilustrado de Sala de Aula Escolar (estilo cartoon moderno ensolarado!):
 * Janela com céu azul + nuvens + raios solares dourados, lousa verde escolar com giz/apagador,
 * relógio escolar, mural de avisos, carteiras de madeira e piso escolar quente.
 */
function IllustratedClassroomBG({time, cameraX = 0, drama = 0}: {time: number; cameraX?: number; drama?: number}) {
  return (
    <g>
      <defs>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="55%" stopColor="#fde6b4" />
          <stop offset="100%" stopColor="#f5d090" />
        </linearGradient>
        <linearGradient id="boardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#14532d" />
          <stop offset="50%" stopColor="#1b4d3e" />
          <stop offset="100%" stopColor="#0f3d2e" />
        </linearGradient>
        <linearGradient id="sunShaft" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity={0.42} />
          <stop offset="100%" stopColor="#fef08a" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b47b48" />
          <stop offset="65%" stopColor="#8c582b" />
          <stop offset="100%" stopColor="#573419" />
        </linearGradient>
        <linearGradient id="windowSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
      </defs>

      {/* Parede da sala de aula */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#wallGrad)" />

      {/* Lambri de madeira escolar na parede inferior */}
      <rect x={0} y={880} width={1080} height={290} fill="#a16236" stroke={LINE} strokeWidth={5} />
      <rect x={0} y={870} width={1080} height={22} fill="#783f1d" stroke={LINE} strokeWidth={4} />
      {[120, 260, 400, 540, 680, 820, 960].map((px) => (
        <line key={px} x1={px} y1={892} x2={px} y2={1160} stroke="#783f1d" strokeWidth={4} opacity={0.45} />
      ))}

      <g transform={`translate(${-cameraX * 0.25} 0)`}>
        {/* JANELA ESCOLAR ENSOLARADA à esquerda */}
        <g transform="translate(-10 290)">
          <rect x={0} y={0} width={210} height={470} rx={10} fill="url(#windowSky)" stroke={LINE} strokeWidth={6} />
          {/* Nuvens fofas + copa de árvore lá fora */}
          <circle cx={65} cy={120} r={34} fill="#ffffff" opacity={0.9} />
          <circle cx={102} cy={116} r={40} fill="#ffffff" opacity={0.9} />
          <circle cx={136} cy={126} r={28} fill="#ffffff" opacity={0.9} />
          <circle cx={55} cy={430} r={65} fill="#22c55e" />
          <circle cx={140} cy={445} r={55} fill="#16a34a" />
          {/* Grade branca da janela */}
          <rect x={0} y={0} width={210} height={470} rx={10} fill="none" stroke="#ffffff" strokeWidth={16} />
          <line x1={105} y1={0} x2={105} y2={470} stroke="#ffffff" strokeWidth={12} />
          <line x1={0} y1={235} x2={210} y2={235} stroke="#ffffff" strokeWidth={12} />
          <rect x={0} y={0} width={210} height={470} rx={10} fill="none" stroke={LINE} strokeWidth={6} />
        </g>

        {/* LOUSA VERDE ESCOLAR GIGANTE ao centro */}
        <g transform="translate(245 370)">
          {/* Moldura de madeira */}
          <rect x={-16} y={-16} width={642} height={412} rx={16} fill="#7c4720" stroke={LINE} strokeWidth={6} />
          {/* Quadro verde */}
          <rect x={0} y={0} width={610} height={380} rx={6} fill="url(#boardGrad)" stroke={LINE} strokeWidth={4} />
          {/* Rabiscos sutis de giz escolar (equações + triângulo Jo-Ken-Pô!) */}
          <g stroke="#e2e8f0" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.25}>
            <text x={32} y={62} fill="#f8fafc" stroke="none" fontSize={32} fontFamily="StudioTitle, sans-serif">
              PSICOLOGIA 101
            </text>
            <path d="M40 90 L220 90" strokeDasharray="10 8" />
            <circle cx={505} cy={110} r={44} />
            <path d="M480 215 L535 215 L508 165 Z" />
            <text x={36} y={145} fill="#fef08a" stroke="none" fontSize={26} fontFamily="StudioBody, sans-serif">
              1 + 1 = ?
            </text>
            <path d="M38 250 Q95 210 150 250 T250 250" />
          </g>
          {/* Canaleta de giz + apagador */}
          <rect x={-22} y={376} width={654} height={24} rx={8} fill="#6b3a17" stroke={LINE} strokeWidth={5} />
          <rect x={95} y={356} width={72} height={22} rx={5} fill="#f59e0b" stroke={LINE} strokeWidth={4} />
          <rect x={95} y={370} width={72} height={9} fill="#1e293b" />
          <rect x={210} y={366} width={44} height={11} rx={4} fill="#ffffff" stroke={LINE} strokeWidth={3} />
          <rect x={268} y={366} width={38} height={11} rx={4} fill="#fde047" stroke={LINE} strokeWidth={3} />
        </g>

        {/* RELÓGIO ESCOLAR REDONDO à direita acima do mural (sem colidir com o título!) */}
        <g transform="translate(975 315)">
          <circle cx={0} cy={0} r={52} fill="#1e293b" stroke={LINE} strokeWidth={5} />
          <circle cx={0} cy={0} r={42} fill="#ffffff" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1={0}
              y1={-36}
              x2={0}
              y2={deg % 90 === 0 ? -28 : -32}
              stroke="#334155"
              strokeWidth={deg % 90 === 0 ? 4 : 2.5}
              transform={`rotate(${deg})`}
            />
          ))}
          <line x1={0} y1={0} x2={0} y2={-24} stroke={LINE} strokeWidth={5} strokeLinecap="round" transform={`rotate(${time * 12})`} />
          <line x1={0} y1={0} x2={18} y2={4} stroke="#ef4444" strokeWidth={4} strokeLinecap="round" />
          <circle cx={0} cy={0} r={5} fill={LINE} />
        </g>

        {/* MURAL DE CORTIÇA ESCOLAR à direita */}
        <g transform="translate(915 410)">
          <rect x={0} y={0} width={175} height={270} rx={10} fill="#d97706" stroke={LINE} strokeWidth={5} />
          <rect x={12} y={12} width={151} height={246} rx={4} fill="#b45309" opacity={0.45} />
          <rect x={24} y={28} width={66} height={74} rx={4} fill="#fef08a" stroke={LINE} strokeWidth={3} transform="rotate(-4 57 65)" />
          <circle cx={56} cy={34} r={6} fill="#ef4444" />
          <rect x={78} y={118} width={72} height={84} rx={4} fill="#bae6fd" stroke={LINE} strokeWidth={3} transform="rotate(5 114 160)" />
          <circle cx={114} cy={124} r={6} fill="#2563eb" />
        </g>
      </g>

      {/* Piso escolar de tábuas de madeira */}
      <rect x={0} y={1150} width={1080} height={770} fill="url(#floorGrad)" stroke={LINE} strokeWidth={5} />
      {/* Linhas de perspectiva do piso */}
      {[-220, 40, 300, 540, 780, 1040, 1300].map((fx) => (
        <line key={fx} x1={540 + (fx - 540) * 0.45} y1={1150} x2={fx} y2={1920} stroke="#451a03" strokeWidth={4} opacity={0.28} />
      ))}

      {/* Carteiras escolares de fundo (dando profundidade!) */}
      <g opacity={0.85}>
        {[90, 910].map((dx, i) => (
          <g key={dx} transform={`translate(${dx} 1055) scale(0.86)`}>
            <rect x={-95} y={20} width={190} height={22} rx={7} fill="#d99b66" stroke={LINE} strokeWidth={4.5} />
            <rect x={-82} y={42} width={14} height={115} fill="#334155" stroke={LINE} strokeWidth={3.5} />
            <rect x={68} y={42} width={14} height={115} fill="#334155" stroke={LINE} strokeWidth={3.5} />
            <rect x={-55} y={4} width={54} height={16} rx={3} fill={i === 0 ? '#3b82f6' : '#ec4899'} stroke={LINE} strokeWidth={3.5} />
          </g>
        ))}
      </g>

      {/* Feixes de luz solar entrando pela janela esquerda */}
      <polygon points="0,290 210,290 880,1580 280,1580" fill="url(#sunShaft)" />
      {/* Partículas douradas de poeira no sol */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const mx = 120 + i * 115 + Math.sin(time * 1.6 + i) * 18;
        const my = 480 + i * 95 + Math.cos(time * 1.3 + i) * 16;
        return <circle key={i} cx={mx} cy={my} r={5 + (i % 2) * 3} fill="#fef9c3" opacity={0.55} />;
      })}

      {/* Sobreposição dramática (usada nos momentos de tensão/psicologia) */}
      {drama > 0 && <rect x={0} y={0} width={1080} height={1920} fill="#0f172a" opacity={drama * 0.42} />}
    </g>
  );
}

/** Carteira central do duelo na frente da sala */
function CenterSchoolDesk({y = 1095}: {y?: number}) {
  return (
    <g transform={`translate(540 ${y})`}>
      <ellipse cx={0} cy={186} rx={195} ry={22} fill="#0f172a" opacity={0.28} />
      {/* Pernas metálicas */}
      <rect x={-148} y={24} width={18} height={158} rx={6} fill="#334155" stroke={LINE} strokeWidth={4.5} />
      <rect x={130} y={24} width={18} height={158} rx={6} fill="#334155" stroke={LINE} strokeWidth={4.5} />
      {/* Bandeja inferior */}
      <rect x={-136} y={42} width={272} height={24} rx={6} fill="#b97d4b" stroke={LINE} strokeWidth={4.5} />
      {/* Tampo principal de madeira */}
      <rect x={-178} y={0} width={356} height={32} rx={10} fill="#e0a46c" stroke={LINE} strokeWidth={5.5} />
      <line x1={-166} y1={10} x2={166} y2={10} stroke="#fef3c7" strokeWidth={4} opacity={0.45} strokeLinecap="round" />
      {/* Caderno + lápis em cima da carteira */}
      <rect x={-125} y={-14} width={86} height={15} rx={4} fill="#38bdf8" stroke={LINE} strokeWidth={3.8} />
      <rect x={52} y={-9} width={72} height={9} rx={3} fill="#facc15" stroke={LINE} strokeWidth={3} />
    </g>
  );
}

/** Medalhão vibrante exibindo a jogada gigante (Pedra / Papel / Tesoura) com selo */
function MoveSpotlightBadge({
  sign,
  label,
  color,
  x,
  y,
  scale = 1,
  crossed = false,
}: {
  sign: HandSign;
  label: string;
  color: string;
  x: number;
  y: number;
  scale?: number;
  crossed?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx={0} cy={0} r={104} fill="#0f172a" fillOpacity={0.82} stroke={color} strokeWidth={11} />
      <circle cx={0} cy={0} r={88} fill={color} fillOpacity={0.18} />
      <CartoonHand sign={sign} x={-18} y={-6} scale={1.45} />
      <text
        x={0}
        y={136}
        textAnchor="middle"
        fontSize={52}
        fontWeight={900}
        fill={color}
        stroke="#0b1120"
        strokeWidth={13}
        paintOrder="stroke"
        fontFamily="StudioTitle, Barlow Condensed, sans-serif"
        letterSpacing={2}
      >
        {label}
      </text>
      {crossed && (
        <g stroke="#ef4444" strokeWidth={16} strokeLinecap="round">
          <path d="M-66 -66 L66 66 M66 -66 L-66 66" />
        </g>
      )}
    </g>
  );
}

/** Tipografia gigante 2 linhas v2.1 (sem caixa borrada, sem colisão com legendas) */
function DisplayTitle({
  line1,
  line2,
  accent = '#facc15',
  y = 175,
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
        fontSize={86}
        fontWeight={900}
        fill="#ffffff"
        stroke="#0b1120"
        strokeWidth={18}
        strokeLinejoin="round"
        paintOrder="stroke"
        fontFamily="StudioTitle, Barlow Condensed, sans-serif"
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
        fontFamily="StudioTitle, Barlow Condensed, sans-serif"
        letterSpacing={2}
      >
        {line2}
      </text>
    </g>
  );
}

/**
 * Episódio 2D Ilustrado v3.0 na Sala de Aula:
 * "Como ganhar no Pedra, Papel e Tesoura usando psicologia"
 */
export function RpsSchool3DStory({time, chapterId, sceneTime, sceneDuration}: CustomStoryProps) {
  const p = Math.max(0, Math.min(1, sceneTime / Math.max(sceneDuration, 0.01)));
  const pop = spring({fps: 30, frame: Math.floor(sceneTime * 30), config: {damping: 12, stiffness: 185}});

  // =========================================================================
  // CAPÍTULO 1: GANCHO (Duelo na sala + Cérebro previsível)
  // =========================================================================
  if (chapterId === 'gancho') {
    if (p < 0.52) {
      // Shot 1A (Frame 0!): Duelo animado na sala de aula ensolarada com mãos jogando Jo-Ken-Pô + 3 símbolos brilhando!
      const q = p / 0.52;
      const zoom = interpolate(q, [0, 1], [1.0, 1.06], easeOut);
      return (
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <g transform={`translate(540 960) scale(${zoom}) translate(-540 -960)`}>
            <IllustratedClassroomBG time={time} cameraX={q * 35} />

            {/* Três ícones de jogada brilhando sobre a lousa */}
            <MoveSpotlightBadge sign="rock" label="PEDRA" color="#facc15" x={275} y={555 + Math.sin(time * 4) * 8} scale={0.72} />
            <MoveSpotlightBadge sign="paper" label="PAPEL" color="#38bdf8" x={540} y={525 + Math.sin(time * 4 + 2) * 8} scale={0.76} />
            <MoveSpotlightBadge sign="scissors" label="TESOURA" color="#fb7185" x={805} y={555 + Math.sin(time * 4 + 4) * 8} scale={0.72} />

            <CenterSchoolDesk y={1095} />

            {/* Herói Azul à esquerda vs Rival Vermelho à direita jogando Jo-Ken-Pô! */}
            <StudentCharacter theme={HERO_THEME} mood="confident" armMode="jokenpo" handSign="rock" time={time} x={245} y={960} scale={1.16} />
            <StudentCharacter theme={RIVAL_THEME} mood="focused" armMode="jokenpo" handSign="rock" time={time + 0.2} x={835} y={960} scale={1.16} flipX />

            {/* Faísca VS no meio */}
            <text
              x={540}
              y={965}
              textAnchor="middle"
              fontSize={92}
              fontWeight={900}
              fill="#facc15"
              stroke={LINE}
              strokeWidth={16}
              paintOrder="stroke"
              fontFamily="StudioTitle, sans-serif"
            >
              VS
            </text>
          </g>
          <DisplayTitle line1="GANHE SEMPRE" line2="NO JO-KEN-PÔ!" accent="#facc15" scale={0.94 + pop * 0.06} />
        </svg>
      );
    }

    // Shot 1B: Close dramático estilo anime com raio-X de cérebro brilhando na cabeça do rival!
    const q = (p - 0.52) / 0.48;
    const pulse = 1 + Math.sin(time * 12) * 0.06;
    return (
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <IllustratedClassroomBG time={time} cameraX={55} drama={0.72} />
        {/* Linhas de foco radiais de psicologia */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1={540}
            y1={790}
            x2={540 + Math.cos((deg * Math.PI) / 180) * 620}
            y2={790 + Math.sin((deg * Math.PI) / 180) * 620}
            stroke="#38bdf8"
            strokeWidth={4}
            opacity={0.22}
          />
        ))}
        {/* Close no Rival pensando com Raio-X de Cérebro brilhante! */}
        <StudentCharacter theme={RIVAL_THEME} mood="focused" armMode="think" time={time} x={540} y={1020} scale={1.85} flipX />
        {/* Cérebro neon brilhante sobre a cabeça */}
        <g transform={`translate(540 595) scale(${pulse * 1.15})`}>
          <circle cx={0} cy={0} r={120} fill="#38bdf8" opacity={0.22} />
          <path
            d="M-64 8 C-78 -32, -46 -68, -8 -58 C4 -74, 46 -72, 62 -36 C82 -24, 80 26, 48 38 C32 54, -22 56, -44 38 C-72 34, -76 16, -64 8 Z"
            fill="#f472b6"
            stroke={LINE}
            strokeWidth={6}
          />
          <path
            d="M-38 -20 Q-16 -36 0 -16 Q18 -34 38 -16 M-34 10 Q-8 26 12 8 Q28 22 44 8 M0 -52 L0 36"
            fill="none"
            stroke="#9d174d"
            strokeWidth={5}
            strokeLinecap="round"
          />
        </g>
        <DisplayTitle line1="NÃO É SORTE," line2="É PSICOLOGIA!" accent="#38bdf8" />
      </svg>
    );
  }

  // =========================================================================
  // CAPÍTULO 2: REGRA 1 (1ª JOGADA: ELE JOGA PEDRA -> VOCÊ JOGA PAPEL!)
  // =========================================================================
  if (chapterId === 'regra1') {
    if (p < 0.5) {
      const q = p / 0.5;
      return (
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <IllustratedClassroomBG time={time} cameraX={80 + q * 30} />
          <CenterSchoolDesk y={1105} />
          {/* Rival jogando PEDRA gigante confiante */}
          <StudentCharacter theme={RIVAL_THEME} mood="confident" armMode="throw" handSign="rock" time={time} x={790} y={965} scale={1.32} flipX />
          <StudentCharacter theme={HERO_THEME} mood="smirk" armMode="think" time={time} x={235} y={970} scale={1.15} />
          {/* Destaque gigante da jogada PEDRA */}
          <MoveSpotlightBadge sign="rock" label="1ª JOGADA: PEDRA" color="#facc15" x={540} y={565} scale={1.08 * (0.9 + pop * 0.1)} />
          <DisplayTitle line1="1ª JOGADA:" line2="ELE JOGA PEDRA!" accent="#facc15" />
        </svg>
      );
    }

    const q = (p - 0.5) / 0.5;
    const hitPop = spring({fps: 30, frame: Math.max(0, Math.floor(q * sceneDuration * 0.5 * 30)), config: {damping: 11, stiffness: 210}});
    return (
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <IllustratedClassroomBG time={time} cameraX={110} />
        <CenterSchoolDesk y={1105} />
        <StudentCharacter theme={HERO_THEME} mood="smirk" armMode="throw" handSign="paper" time={time} x={260} y={965} scale={1.34} />
        <StudentCharacter theme={RIVAL_THEME} mood="shock" armMode="panic" time={time} x={835} y={975} scale={1.18} flipX />
        {/* Comparativo visual PAPEL > PEDRA */}
        <MoveSpotlightBadge sign="paper" label="VOCÊ: PAPEL" color="#4ade80" x={365} y={615} scale={1.08 * hitPop} />
        <MoveSpotlightBadge sign="rock" label="PERDEU!" color="#fb7185" x={735} y={625} scale={0.86} crossed />
        <DisplayTitle line1="JOGUE PAPEL" line2="E VENÇA DE CARA!" accent="#4ade80" />
      </svg>
    );
  }

  // =========================================================================
  // CAPÍTULO 3: REGRA 2 (QUEM GANHA REPETE -> CONTRA-ATAQUE!)
  // =========================================================================
  if (chapterId === 'regra2') {
    if (p < 0.5) {
      return (
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <IllustratedClassroomBG time={time} cameraX={140} />
          <CenterSchoolDesk y={1105} />
          <StudentCharacter theme={HERO_THEME} mood="focused" armMode="think" time={time} x={235} y={970} scale={1.16} />
          <StudentCharacter theme={RIVAL_THEME} mood="happy" armMode="celebrate" time={time} x={800} y={955} scale={1.32} flipX />
          {/* Símbolo de REPETIÇÃO girando sobre a Pedra */}
          <MoveSpotlightBadge sign="rock" label="REPETE A MESMA!" color="#facc15" x={540} y={605} scale={1.1} />
          <text
            x={540}
            y={465}
            textAnchor="middle"
            fontSize={72}
            fontWeight={900}
            fill="#facc15"
            stroke={LINE}
            strokeWidth={14}
            paintOrder="stroke"
            fontFamily="StudioTitle, sans-serif"
          >
            ↻ 2× SEGUIDAS!
          </text>
          <DisplayTitle line1="QUEM GANHA" line2="SEMPRE REPETE!" accent="#facc15" />
        </svg>
      );
    }

    const q = (p - 0.5) / 0.5;
    const smashPop = spring({fps: 30, frame: Math.max(0, Math.floor(q * sceneDuration * 0.5 * 30)), config: {damping: 11, stiffness: 210}});
    return (
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <IllustratedClassroomBG time={time} cameraX={165} />
        <CenterSchoolDesk y={1105} />
        <StudentCharacter theme={HERO_THEME} mood="confident" armMode="throw" handSign="paper" time={time} x={270} y={965} scale={1.32} />
        <StudentCharacter theme={RIVAL_THEME} mood="shock" armMode="panic" time={time} x={830} y={970} scale={1.2} flipX />
        <MoveSpotlightBadge sign="paper" label="CONTRA-ATAQUE!" color="#38bdf8" x={540} y={615} scale={1.18 * smashPop} />
        <DisplayTitle line1="JOGUE O QUE" line2="VENCE A ÚLTIMA!" accent="#38bdf8" />
      </svg>
    );
  }

  // =========================================================================
  // CAPÍTULO 4: REGRA 3 (QUEM PERDE MUDA -> SOLTE A TESOURA!)
  // =========================================================================
  if (chapterId === 'regra3') {
    if (p < 0.5) {
      return (
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <IllustratedClassroomBG time={time} cameraX={195} drama={0.35} />
          <CenterSchoolDesk y={1105} />
          <StudentCharacter theme={HERO_THEME} mood="smirk" armMode="throw" handSign="rock" time={time} x={245} y={970} scale={1.18} />
          <StudentCharacter theme={RIVAL_THEME} mood="sweat" armMode="think" time={time} x={810} y={965} scale={1.28} flipX />
          {/* Balão de pensamento lendo a mente do rival: "Vou jogar Papel!" */}
          <g transform="translate(565 590)">
            <circle cx={155} cy={175} r={14} fill="#ffffff" stroke={LINE} strokeWidth={4} />
            <circle cx={125} cy={140} r={22} fill="#ffffff" stroke={LINE} strokeWidth={4} />
            <ellipse cx={0} cy={0} rx={165} ry={125} fill="#ffffff" stroke={LINE} strokeWidth={6} />
            <CartoonHand sign="paper" x={-26} y={-8} scale={1.55} />
            <text
              x={0}
              y={88}
              textAnchor="middle"
              fontSize={42}
              fontWeight={900}
              fill="#e11d48"
              fontFamily="StudioTitle, sans-serif"
            >
              “VOU DE PAPEL!”
            </text>
          </g>
          <DisplayTitle line1="SE ELE PERDEU," line2="ELE VAI MUDAR!" accent="#fb7185" />
        </svg>
      );
    }

    const q = (p - 0.5) / 0.5;
    const snipPop = spring({fps: 30, frame: Math.max(0, Math.floor(q * sceneDuration * 0.5 * 30)), config: {damping: 10, stiffness: 220}});
    return (
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <IllustratedClassroomBG time={time} cameraX={220} />
        <CenterSchoolDesk y={1105} />
        <StudentCharacter theme={HERO_THEME} mood="happy" armMode="throw" handSign="scissors" time={time} x={265} y={960} scale={1.34} />
        <StudentCharacter theme={RIVAL_THEME} mood="shock" armMode="panic" time={time} x={835} y={975} scale={1.18} flipX />
        <MoveSpotlightBadge sign="scissors" label="SOLTE A TESOURA!" color="#facc15" x={390} y={615} scale={1.14 * snipPop} />
        <MoveSpotlightBadge sign="paper" label="CORTADO!" color="#fb7185" x={755} y={625} scale={0.86} crossed />
        <DisplayTitle line1="SOLTE A TESOURA" line2="E VENCE DE NOVO!" accent="#facc15" />
      </svg>
    );
  }

  // =========================================================================
  // CAPÍTULO 5: ENCERRAMENTO CÔMICO (5 × 0 NO INTERVALO + MANDA PRO AMIGO!)
  // =========================================================================
  if (p < 0.52) {
    return (
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <IllustratedClassroomBG time={time} cameraX={240} />
        <CenterSchoolDesk y={1115} />
        {/* Troféu dourado cartoon sobre a carteira */}
        <g transform={`translate(540 ${940 + Math.sin(time * 5) * 8})`}>
          <ellipse cx={0} cy={-40} rx={95} ry={95} fill="#facc15" opacity={0.22} />
          <rect x={-48} y={42} width={96} height={32} rx={8} fill="#78350f" stroke={LINE} strokeWidth={5} />
          <rect x={-16} y={4} width={32} height={42} fill="#eab308" stroke={LINE} strokeWidth={4.5} />
          <path d="M-56 -72 L56 -72 L40 12 L-40 12 Z" fill="#facc15" stroke={LINE} strokeWidth={5.5} strokeLinejoin="round" />
          <path d="M-54 -56 Q-92 -56 -88 -22 Q-84 4 -46 0" fill="none" stroke="#eab308" strokeWidth={12} strokeLinecap="round" />
          <path d="M54 -56 Q92 -56 88 -22 Q84 4 46 0" fill="none" stroke="#eab308" strokeWidth={12} strokeLinecap="round" />
          <text
            x={0}
            y={-22}
            textAnchor="middle"
            fontSize={44}
            fontWeight={900}
            fill="#78350f"
            fontFamily="StudioTitle, sans-serif"
          >
            5×0
          </text>
        </g>

        <StudentCharacter theme={HERO_THEME} mood="happy" armMode="celebrate" time={time} x={245} y={960} scale={1.24} />
        <StudentCharacter theme={RIVAL_THEME} mood="shock" armMode="panic" time={time} x={845} y={975} scale={1.18} flipX />
        <DisplayTitle line1="NO INTERVALO" line2="AMANHÃ: 5 × 0!" accent="#4ade80" />
      </svg>
    );
  }

  // Shot 5B: Close sorrindo e apontando pro amigo na sala de aula!
  const q = (p - 0.52) / 0.48;
  const ctaPop = spring({fps: 30, frame: Math.max(0, Math.floor(q * sceneDuration * 0.48 * 30)), config: {damping: 12, stiffness: 175}});
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <IllustratedClassroomBG time={time} cameraX={260} />
      <StudentCharacter theme={RIVAL_THEME} mood="sweat" armMode="panic" time={time} x={860} y={1020} scale={0.95} flipX />
      <StudentCharacter theme={HERO_THEME} mood="smirk" armMode="throw" handSign="point" time={time} x={430} y={950} scale={1.58} />
      <DisplayTitle line1="MANDA PRO" line2="SEU AMIGO!" accent="#facc15" scale={0.93 + ctaPop * 0.07} />
    </svg>
  );
}
