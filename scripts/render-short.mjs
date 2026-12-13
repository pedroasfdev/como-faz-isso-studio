import fs from 'node:fs';
import path from 'node:path';
import {parseArgs} from 'node:util';
import {projectRoot, browserExecutable, chromiumOptions} from './runtime.mjs';
import {cpuLimit, runLimited} from './with-render-limits.mjs';

const {values, positionals} = parseArgs({
  allowPositionals: true,
  options: {
    mode: {type: 'string', default: 'final'},
    frames: {type: 'string'},
    sample: {type: 'string'},
    scale: {type: 'string'},
    entry: {type: 'string', default: 'src/index.tsx'},
    'public-dir': {type: 'string', default: 'public'},
    props: {type: 'string'},
    format: {type: 'string', default: 'jpeg'},
    'dry-run': {type: 'boolean', default: false},
    help: {type: 'boolean', default: false},
  },
});

if (values.help) {
  console.log('node scripts/render-short.mjs <Comp> <saída> [--mode=final|stills|sample|preview|preflight] [--frames=0,59] [--sample=0,59] [--scale=1] [--entry=src/index.tsx] [--public-dir=public] [--props=file.json] [--format=png] [--dry-run]');
  process.exit(0);
}
const [id, outputArg] = positionals;
if (!id || !outputArg || positionals.length !== 2) throw new Error('Informe composição e saída; use --help.');
const mode = values.mode;
if (!['final', 'stills', 'sample', 'preview', 'preflight'].includes(mode)) throw new Error('Modo inválido.');
const stills = mode === 'stills' || mode === 'preflight';
const scale = Number(values.scale ?? (mode === 'final' ? 1 : .5));
if (!Number.isFinite(scale) || scale <= 0 || scale > 4) throw new Error('Escala deve estar entre 0 e 4.');
function parseFrames(value) {
  if (value === undefined) return undefined;
  if (!/^\d+(,\d+)*$/.test(value)) throw new Error('Quadros devem ser inteiros não negativos.');
  const frames = value.split(',').map(Number);
  if (!frames.every(Number.isSafeInteger)) throw new Error('Quadro fora da faixa de inteiros.');
  return frames;
}
function validateRange(range) {
  if (!range || range.length !== 2 || range[1] < range[0]) throw new Error('Trecho exige inicio,fim.');
}

const frames = parseFrames(values.frames);
const sample = parseFrames(values.sample);
if ((stills || mode === 'sample') && !frames) throw new Error('Informe --frames para imagens/trechos.');
if (frames && !stills) validateRange(frames);
if (mode === 'preflight') validateRange(sample);
if (sample && mode !== 'preflight') throw new Error('--sample exige --mode=preflight.');
if (!['jpeg', 'png'].includes(values.format)) throw new Error('Formato deve ser jpeg ou png.');
const output = path.resolve(projectRoot, outputArg);
const plan = {composition: id, mode, scale, dpr: scale, crf: mode === 'final' ? 16 : 23,
  frames: frames ?? 'all', sample, entry: values.entry, publicDir: values['public-dir'],
  cpuLimit: cpuLimit(), concurrency: 1, output};
if (values['dry-run']) {
  console.log(JSON.stringify(plan, null, 2));
  process.exit(0);
}
if (process.env.VIDEO_RENDER_LIMITED !== '1') {
  process.exit(runLimited(process.execPath, process.argv.slice(1)));
}

const {bundle} = await import('@remotion/bundler');
const {openBrowser, selectComposition, renderStill, renderMedia} = await import('@remotion/renderer');
const props = values.props ? JSON.parse(fs.readFileSync(path.resolve(projectRoot, values.props), 'utf8')) : {};
const inputProps = {...props, post: {...props.post, dpr: scale}};
const stillProps = {...inputProps, silent: true};
const errors = [];
let browser;
let serveUrl;
const onBrowserLog = (log) => {
  if (log.type === 'error') {
    errors.push(log.text);
    console.error(log.text.slice(0, 250));
  }
};
const logPath = stills ? path.join(output, 'browser-errors.json') : `${output}.browser-errors.json`;
fs.mkdirSync(stills ? output : path.dirname(output), {recursive: true});
try {
  serveUrl = await bundle({
    entryPoint: path.resolve(projectRoot, values.entry),
    publicDir: path.resolve(projectRoot, values['public-dir']),
  });
  browser = await openBrowser('chrome', {browserExecutable, chromiumOptions, logLevel: 'error'});
  const composition = await selectComposition({
    serveUrl, id, inputProps: mode === 'stills' ? stillProps : inputProps, puppeteerInstance: browser,
    browserExecutable, chromiumOptions, timeoutInMilliseconds: 180000,
  });
  if ([...frames ?? [], ...sample ?? []].some((frame) => frame >= composition.durationInFrames)) {
    throw new Error('Quadro fora da composição.');
  }
  const common = {composition, serveUrl, puppeteerInstance: browser, browserExecutable, chromiumOptions,
    scale, timeoutInMilliseconds: 180000, onBrowserLog, logLevel: 'error'};
  if (stills) {
    const dir = mode === 'preflight' ? path.join(output, 'quadros') : output;
    fs.mkdirSync(dir, {recursive: true});
    for (const frame of frames) {
      const filename = path.join(dir, `frame_${String(frame).padStart(4, '0')}.${values.format === 'png' ? 'png' : 'jpg'}`);
      await renderStill({...common, inputProps: stillProps, frame, output: filename, imageFormat: values.format,
        ...(values.format === 'jpeg' ? {jpegQuality: 90} : {})});
      console.log(filename);
    }
  }
  if (mode !== 'stills') {
    const outputLocation = mode === 'preflight' ? path.join(output, 'trecho.mp4') : output;
    let last = -1;
    await renderMedia({...common, inputProps, outputLocation, frameRange: sample ?? frames,
      codec: 'h264', crf: plan.crf, x264Preset: 'veryfast', audioCodec: 'aac', audioBitrate: '320k', pixelFormat: 'yuv420p',
      imageFormat: 'jpeg', jpegQuality: 94,
      concurrency: 1, disallowParallelEncoding: false, offthreadVideoThreads: 1,
      offthreadVideoCacheSizeInBytes: 64 * 1024 * 1024,
      ffmpegOverride: ({args}) => [...args.slice(0, -1), '-threads', String(plan.cpuLimit), args.at(-1)],
      onProgress: ({progress}) => {
        const percent = Math.floor(progress * 10) * 10;
        if (percent > last) {
          last = percent;
          console.log(`${percent}%`);
        }
      }});
    console.log(outputLocation);
  }
} finally {
  if (browser) await browser.close({silent: true});
  if (serveUrl && path.dirname(serveUrl) === path.resolve(process.env.REMOTION_TMP)) {
    fs.rmSync(serveUrl, {recursive: true, force: true});
  }
  fs.writeFileSync(logPath, JSON.stringify(errors, null, 2));
}
if (errors.length) throw new Error(`Erros de navegador: ${logPath}`);
