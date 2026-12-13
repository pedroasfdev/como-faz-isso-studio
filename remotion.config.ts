import {Config} from '@remotion/cli/config';

Config.setChromiumOpenGlRenderer('angle');
Config.setConcurrency(1);
Config.setDelayRenderTimeoutInMilliseconds(180000);
if (process.env.REMOTION_BROWSER_EXECUTABLE) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER_EXECUTABLE);
}
