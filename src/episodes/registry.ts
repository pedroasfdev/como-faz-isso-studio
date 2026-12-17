import React from 'react';
import type {EpisodeConfig, TimingData} from '../types';
import {BearSurvivalStory} from './sobreviver-ataque-de-urso/Story';
import {DeerSurvivalStory} from './sobreviver-ataque-de-veado/Story';
import {RpsSchool3DStory} from './ganhar-pedra-papel-tesoura/Story';

export type CustomStoryProps = {
  timing: TimingData;
  episode: EpisodeConfig;
  time: number;
  frame: number;
  chapterId: string;
  sceneTime: number;
  sceneDuration: number;
};

/**
 * Registro de episódios cinematográficos sob medida (100% únicos em Remotion).
 * Cada novo episódio v2.0 cria seu próprio `src/episodes/<slug>/Story.tsx` com atuação
 * física do personagem, cenários únicos, múltiplos ângulos de câmera e cortes rápidos a cada 1,8–3s,
 * sem depender de cards retangulares ou templates repetidos.
 */
export const CUSTOM_STORIES: Record<string, React.ComponentType<CustomStoryProps>> = {
  'sobreviver-ataque-de-urso': BearSurvivalStory,
  'sobreviver-ataque-de-veado': DeerSurvivalStory,
  'ganhar-pedra-papel-tesoura': RpsSchool3DStory,
};
