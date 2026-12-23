/**
 * `bun run dev`: the app on http://localhost:8099 (or PORT) against a simulated Home Assistant.
 * `--fresh` starts over, `--still` has one person standing in the living room instead of two walking around.
 */
import fs from 'fs';
import path from 'path';
import { createApp, readProfiles } from '../server/app';
import { HaClient } from '../server/ha';
import { FakeHa } from './fake-ha';
import { LEGACY_LABELS, LEGACY_ROOMS } from './house';

const root = path.join(import.meta.dir, '..');
const port = Number(process.env.PORT ?? 8099);
const fakePort = port + 25;
const data = path.join(root, '.dev-data', String(port));
if (process.argv.includes('--fresh')) fs.rmSync(data, { recursive: true, force: true });
const legacy = path.join(data, 'legacy');
fs.mkdirSync(path.join(legacy, 'devices'), { recursive: true });
fs.writeFileSync(path.join(legacy, 'rooms.json'), JSON.stringify(LEGACY_ROOMS));
for (const [id, zoneLabels] of Object.entries(LEGACY_LABELS)) {
  fs.writeFileSync(path.join(legacy, 'devices', `${id}.json`), JSON.stringify({ zoneLabels }));
}

const fake = new FakeHa(fakePort);
if (process.argv.includes('--still')) setInterval(() => (fake.people = [{ x: 2500 + Math.random() * 60, y: 2200 + Math.random() * 60 }]), 100);
else fake.walk();
const ha = new HaClient(`ws://localhost:${fakePort}`, 'test-token');
createApp({
  ha,
  profiles: readProfiles(path.join(root, 'profiles')),
  dataDir: data,
  legacyDir: legacy,
  webDir: path.join(root, 'dist/web'),
}).listen(port, () => console.log(`Presence Pro (simulated home): http://localhost:${port}`));
ha.start();
