import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EpisodeComposition} from './engine/EpisodeComposition';
import {Studio3DPreview} from './assets/character3d/Studio3DPreview';
import type {EpisodeProps} from './types';

const defaults: EpisodeProps = {
  timing: {duration: 1 / 30, fps: 30, scenes: [], captions: [], words: []},
  scenes: [],
  episode: {channelName: 'COMO FAZ ISSO?', seriesTag: 'COMO FAZ ISSO'},
};

registerRoot(() => (
  <>
    <Composition
      id="CuriosidadeCurta"
      component={EpisodeComposition}
      defaultProps={defaults}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={1}
      calculateMetadata={({props}) => ({
        durationInFrames: Math.max(1, Math.round(props.timing.duration * 30)),
      })}
    />
    <Composition
      id="Preview3D"
      component={Studio3DPreview}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={90}
    />
  </>
));
