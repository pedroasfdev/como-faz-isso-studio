import fs from 'node:fs';
import path from 'node:path';
import {availableParallelism} from 'node:os';
import {spawnSync} from 'node:child_process';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

function allowedCpus() {
  const list = fs.readFileSync('/proc/self/status', 'utf8').match(/^Cpus_allowed_list:\s*(.+)$/m)[1];
  return list.split(',').flatMap((range) => {
    const [start, end = start] = range.split('-').map(Number);
    return Array.from({length: end - start + 1}, (_, i) => start + i);
  });
}

export function cpuLimit() {
  const value = Number(process.env.VIDEO_RENDER_CPUS ?? '2');
  if (!Number.isInteger(value) || value < 1) throw new Error('VIDEO_RENDER_CPUS deve ser um inteiro positivo.');
  return Math.min(value, availableParallelism());
}

export function runLimited(command, args) {
  const count = cpuLimit();
  const env = {...process.env, VIDEO_RENDER_LIMITED: '1', VIDEO_RENDER_CPUS: String(count),
    OMP_NUM_THREADS: '1', OPENBLAS_NUM_THREADS: '1', MKL_NUM_THREADS: '1',
    UV_THREADPOOL_SIZE: '2', MALLOC_ARENA_MAX: '2'};
  let program = command;
  let parameters = args;
  if (process.platform === 'linux') {
    const cache = path.join(root, '.cache/remotion');
    fs.mkdirSync(cache, {recursive: true});
    const cpus = allowedCpus().slice(-count).join(',');
    program = 'flock';
    parameters = ['-n', '-E', '75', path.join(cache, 'render.lock'),
      'nice', '-n', '12', 'ionice', '-c', '3', 'taskset', '-c', cpus, command, ...args];
    console.log(`Modo leve · CPUs ${cpus} · prioridade reduzida de CPU e disco · fila exclusiva`);
  } else {
    console.log('Modo leve · concorrência interna limitada. Afinidade e fila estão disponíveis no Linux.');
  }
  const result = spawnSync(program, parameters, {env, stdio: 'inherit'});
  if (result.error) throw result.error;
  if (result.status === 75 && process.platform === 'linux') {
    console.error('Já existe uma etapa de vídeo usando a fila. Aguarde a conclusão.');
  }
  if (result.signal) console.error(`Etapa interrompida por ${result.signal}.`);
  return result.status ?? 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const [command, ...args] = process.argv.slice(2);
  if (!command) throw new Error('Uso: node scripts/with-render-limits.mjs <comando> [argumentos]');
  process.exitCode = runLimited(command, args);
}
