import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const projectTemp = path.join(projectRoot, '.cache/remotion');
const chromeSocket = path.join(projectTemp, 'com.google.Chrome.XXXXXX', 'SingletonSocket');
const needsShortPath = process.platform === 'linux' && Buffer.byteLength(chromeSocket) >= 107;
const temporaryProfileRoot = !process.env.REMOTION_TMP && needsShortPath
  ? fs.mkdtempSync('/tmp/videos-dados-')
  : undefined;
export const tempDir = path.resolve(process.env.REMOTION_TMP || temporaryProfileRoot || projectTemp);
fs.mkdirSync(tempDir, { recursive: true });
process.env.REMOTION_TMP = process.env.TMPDIR = process.env.TMP = process.env.TEMP = tempDir;

if (temporaryProfileRoot) {
  process.on('exit', () => fs.rmSync(temporaryProfileRoot, {recursive: true, force: true}));
}

const browserCandidates = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
export const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || browserCandidates.find((p) => fs.existsSync(p));
if (browserExecutable) process.env.REMOTION_BROWSER_EXECUTABLE = browserExecutable;
export const chromiumOptions = { gl: process.env.REMOTION_GL || 'angle' };
