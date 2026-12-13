import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

export function estimateVisualTiming(narration) {
  if (!Array.isArray(narration) || !narration.length ||
      narration.some((scene) => typeof scene?.id !== 'string' || !scene.id.trim() ||
        typeof scene?.text !== 'string' || !scene.text.trim()) ||
      new Set(narration.map(({id}) => id)).size !== narration.length) {
    throw new Error('O roteiro visual exige cenas com IDs únicos e texto preenchido.');
  }
  const fps = 30;
  const words = [];
  let cursor = 0;
  const scenes = narration.map(({id, text}) => {
    const tokens = text.trim().split(/\s+/);
    const length = Math.max(75, Math.ceil((tokens.length * 60 / 175 + 0.5) * fps));
    const start = cursor / fps;
    cursor += length;
    const end = cursor / fps;
    const speechLength = end - start - 0.5;
    tokens.forEach((w, index) => {
      words.push({w, s: start + 0.1 + index * speechLength / tokens.length,
        e: start + 0.1 + (index + 1) * speechLength / tokens.length, scene: id});
    });
    return {id, text, start, end};
  });
  return {duration: cursor / fps, fps, scenes, words, captions: [], provisional: true};
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const [, , script, target, ...extra] = process.argv;
  if (!script || !target || extra.length) {
    console.error('Uso: node scripts/tutorial-visual-timing.mjs <narration.json> <timing-visual.json>');
    process.exit(1);
  }
  const timing = estimateVisualTiming(JSON.parse(fs.readFileSync(script, 'utf8')));
  fs.writeFileSync(target, JSON.stringify(timing, null, 2) + '\n');
  console.log(`Timing provisório, sem narração · ${timing.duration.toFixed(2)} s · ${target}`);
}
