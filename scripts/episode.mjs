import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {runLimited} from './with-render-limits.mjs';
import {estimateVisualTiming} from './visual-timing.mjs';

const [, , slug, stage, rawTake] = process.argv;
if (
  !slug ||
  !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
  !['visual', 'audio', 'preview', 'final'].includes(stage) ||
  Boolean(rawTake) !== (stage === 'audio')
) {
  console.error('Uso: npm run episode -- <slug> visual | <slug> audio <profile.json|tomada.mp3> | <slug> preview | <slug> final');
  process.exit(1);
}

const take = rawTake ? path.resolve(rawTake) : undefined;
const root = fileURLToPath(new URL('../', import.meta.url));
process.chdir(root);
if (process.env.VIDEO_RENDER_LIMITED !== '1') {
  process.exit(runLimited(process.execPath, [fileURLToPath(import.meta.url), slug, stage, ...(take ? [take] : [])]));
}

const epDir = path.join('episodes', slug);
const cache = path.join('.cache/remotion/episodes', slug);
const publishedMedia = path.join('public/episodes', slug);
const visual = stage === 'visual';
const media = path.join(cache, visual ? 'visual-media' : 'media');
const scriptFile = path.join(epDir, 'narration.json');
const scenesFile = path.join(epDir, 'scenes.json');
const episodeFile = path.join(epDir, 'episode.json');
const timingFile = path.join(epDir, 'timing.json');
const audioFile = path.join(publishedMedia, 'mix.mp3');
const audioStamp = path.join(cache, 'audio.hash');
const previewStamp = path.join(cache, visual ? 'visual.hash' : 'preview.hash');
const finalStamp = path.join(cache, 'final.hash');
const entry = 'src/index.tsx';
const aligner = path.join(root, '.agents/skills/como-faz-isso-shorts/scripts/prepare_voice.py');

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const ok = (file) => fs.statSync(file, {throwIfNoEntry: false})?.size > 0;
const same = (file, value) => ok(file) && fs.readFileSync(file, 'utf8') === value;

function walkFiles(dir) {
  const out = [];
  for (const item of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out.sort();
}

function signature(files, options = []) {
  const hash = createHash('sha256').update(JSON.stringify(options));
  for (const file of files) {
    const bytes = fs.readFileSync(file);
    hash.update(`:${file}:${bytes.length}:`).update(bytes);
  }
  return hash.digest('hex');
}

function command(program, args, capture = false) {
  const result = spawnSync(program, args, {stdio: capture ? ['ignore', 'pipe', 'inherit'] : 'inherit', encoding: 'utf8'});
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
  return result.stdout;
}

const node = (args) => command(process.execPath, args);
const python = fs.existsSync('.venv/bin/python') ? '.venv/bin/python' : 'python3';
const narration = readJson(scriptFile);
if (narration.at(-1)?.id !== 'encerramento' || !narration.at(-1)?.text.trim()) {
  throw new Error('A última fala da narração precisa ter id "encerramento".');
}
fs.mkdirSync(cache, {recursive: true});

if (stage === 'audio') {
  const key = signature([scriptFile, scenesFile, take, aligner]);
  if (same(audioStamp, key) && ok(timingFile) && ok(audioFile)) {
    console.log(`Áudio e timing reaproveitados · ${audioFile}`);
    process.exit(0);
  }
  fs.mkdirSync(publishedMedia, {recursive: true});
  const pending = path.join(cache, 'novo-audio');
  fs.mkdirSync(pending, {recursive: true});
  const nextTiming = path.join(pending, 'timing.json');
  const nextMix = path.join(pending, 'mix.mp3');
  command(python, [aligner, scriptFile, take, '--scenes', scenesFile, '--timing', nextTiming, '--mix', nextMix]);
  fs.renameSync(nextMix, audioFile);
  fs.renameSync(nextTiming, timingFile);
  fs.writeFileSync(audioStamp, key);
  console.log(`Áudio pronto · ${audioFile}\nTiming · ${timingFile}`);
  process.exit(0);
}

const timing = visual ? estimateVisualTiming(narration) : readJson(timingFile);
const scenes = readJson(scenesFile);
const episode = {
  slug,
  ...(ok(episodeFile) ? readJson(episodeFile) : {channelName: 'COMO FAZ ISSO?', seriesTag: 'COMO FAZ ISSO'}),
};
const lines = (items) => JSON.stringify(items.map(({id, text}) => [id, text]));
if (!visual && timing.provisional) {
  throw new Error('Use o timing da locução final neste render.');
}
if (lines(narration) !== lines(timing.scenes)) {
  throw new Error('A narração mudou. Execute a etapa audio antes de renderizar.');
}
const teachingScenes = timing.scenes.filter(({id}) => id !== 'encerramento');
if (scenes.length !== teachingScenes.length || scenes.some((s, i) => s.id !== teachingScenes[i].id)) {
  throw new Error('Os IDs de scenes.json devem seguir a ordem exata da narração até antes do encerramento.');
}

const fonts = [
  ['@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2', 'BarlowCondensed-ExtraBold.woff2'],
  ['@fontsource/noto-sans/files/noto-sans-latin-400-normal.woff2', 'NotoSans-Regular.woff2'],
  ['@fontsource/noto-sans/files/noto-sans-latin-700-normal.woff2', 'NotoSans-Bold.woff2'],
].map(([source, name]) => ({source: path.join('node_modules', source), name}));

const srcFiles = walkFiles('src');
const inputs = visual ? [scriptFile, 'scripts/visual-timing.mjs', 'scripts/episode.mjs'] : [timingFile, audioFile];
const videoKey = signature(
  [scenesFile, ...(ok(episodeFile) ? [episodeFile] : []), ...inputs, ...srcFiles, 'scripts/render-short.mjs', ...fonts.map((f) => f.source)],
  ['1080x1920', 30, 'cfi-v1'],
);

fs.mkdirSync(media, {recursive: true});
if (!visual) fs.copyFileSync(audioFile, path.join(media, 'mix.mp3'));
for (const font of fonts) fs.copyFileSync(font.source, path.join(media, font.name));

const props = path.join(cache, visual ? 'visual-props.json' : 'props.json');
fs.writeFileSync(props, JSON.stringify({scenes, timing, episode, ...(visual ? {silent: true} : {})}));

const frameAt = (seconds) => Math.ceil(seconds * 30 - 1e-7);
const count = Math.round(timing.duration * 30);
const shots = timing.scenes.map((scene, i) => ({
  id: scene.id,
  a: frameAt(scene.start),
  b: i + 1 < timing.scenes.length ? frameAt(timing.scenes[i + 1].start) : count,
}));
const planned = timing.captions.flatMap(({start, end, words}) =>
  [start, end, ...words.map((w) => w.s)].map((sec) => [frameAt(sec), frameAt(sec)]),
);
const shotsFile = path.join(cache, visual ? 'visual-shots.json' : 'shots.json');
fs.writeFileSync(shotsFile, JSON.stringify({shots, planned, xfade: shots.slice(1).map(({a, b}) => [a, Math.min(a + 8, b - 1)])}));

const options = [`--entry=${entry}`, `--public-dir=${media}`, `--props=${props}`];

if (visual || stage === 'preview') {
  const preview = path.join(cache, visual ? 'visual' : 'preview');
  const label = visual ? 'Prévia visual sem locução' : 'Prévia com locução';
  const stills = [0, ...shots.map(({a, b}) => Math.floor((a + b - 1) / 2))];
  const imagesReady = stills.every((f) => ok(path.join(preview, 'quadros', `frame_${String(f).padStart(4, '0')}.jpg`)));
  if (same(previewStamp, videoKey) && ok(path.join(preview, 'trecho.mp4')) && imagesReady) {
    console.log(`${label} reaproveitada · ${preview}`);
    process.exit(0);
  }
  const focus = scenes.find((s) => s.review) ?? scenes[0];
  const shot = shots.find(({id}) => id === focus?.id) ?? shots[0];
  const point = Math.floor((shot.a + shot.b) / 2);
  const start = Math.max(0, Math.min(point - 16, count - 54));
  node([
    'scripts/render-short.mjs',
    'CuriosidadeCurta',
    preview,
    ...options,
    '--mode=preflight',
    `--frames=${stills.join(',')}`,
    `--sample=${start},${Math.min(start + 53, count - 1)}`,
  ]);
  fs.writeFileSync(previewStamp, videoKey);
  console.log(`${label} · ${preview}`);
  process.exit(0);
}

const out = path.join('out', slug, `como-faz-isso-${slug}.mp4`);
const qa = path.join(cache, 'final');
if (same(finalStamp, videoKey) && ok(out) && ok(path.join(qa, 'report.md'))) {
  console.log(`MP4 revisado reaproveitado · ${out}`);
  process.exit(0);
}

const pendingVideo = path.join(cache, 'final-em-render.mp4');
const renderedStamp = path.join(cache, 'renderizado.hash');
if (!same(renderedStamp, videoKey) || !ok(pendingVideo)) {
  fs.writeFileSync(renderedStamp, '');
  node(['scripts/render-short.mjs', 'CuriosidadeCurta', pendingVideo, ...options]);
  fs.writeFileSync(renderedStamp, videoKey);
}

const probeOut = command('ffprobe', [
  '-v', 'error', '-show_entries', 'stream=codec_name,width,height,r_frame_rate,nb_frames', '-of', 'json', pendingVideo,
], true);
const streams = JSON.parse(probeOut).streams;
if (
  !streams.some((s) => s.codec_name === 'h264' && s.width === 1080 && s.height === 1920 && s.r_frame_rate === '30/1' && Number(s.nb_frames) === count) ||
  !streams.some((s) => s.codec_name === 'aac')
) {
  throw new Error('O MP4 saiu com especificações ou áudio diferentes do esperado.');
}

command(python, ['scripts/short_qa.py', pendingVideo, qa, shotsFile]);
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.renameSync(pendingVideo, out);
fs.writeFileSync(finalStamp, videoKey);
console.log(`MP4 · ${out}\nRelatório · ${path.join(qa, 'report.md')}`);
