import { Config } from '@remotion/cli/config';

Config.setPublicDir('./public');
Config.setVideoImageFormat('jpeg');
Config.setCodec('h264');
Config.setConcurrency(2);
Config.setChromiumOpenGlRenderer('angle');
