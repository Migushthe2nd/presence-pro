import path from 'path';
import { createApp, readProfiles } from './app';
import { HaClient } from './ha';
import { log } from './log';

const env = process.env;
const supervisorToken = env.SUPERVISOR_TOKEN;
const url = supervisorToken ? 'ws://supervisor/core/websocket' : env.HA_WS_URL;
const token = supervisorToken ?? env.HA_TOKEN;
if (!url || !token) {
  log.error('Outside Home Assistant, set HA_WS_URL (ws://host:8123/api/websocket) and HA_TOKEN');
  process.exit(1);
}

const root = env.APP_ROOT ?? process.cwd();
const ha = new HaClient(url, token);
const server = createApp({
  ha,
  profiles: readProfiles(path.join(root, 'profiles')),
  dataDir: env.DATA_DIR ?? '/config/presence-pro',
  legacyDir: env.LEGACY_DIR ?? '/config/everything-presence-zone-configurator',
  webDir: path.join(root, 'dist/web'),
  onlyFrom: supervisorToken ? '172.30.32.2' : undefined,
});

const port = Number(env.PORT ?? 8099);
// Listen first: Home Assistant may still be starting, and the watchdog must get an answer.
server.listen(port, () => log.info(`Presence Pro listens on port ${port}`));
ha.start();

for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.on(signal, () => {
    ha.stop();
    process.exit(0);
  });
}
