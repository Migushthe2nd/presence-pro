import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { WebSocketServer } from 'ws';
import { parsePlan, PlanError } from '../shared/plan';
import { applyZones, BadRequest, changeSetting, readHistory } from './actions';
import type { HaClient } from './ha';
import { Hub } from './hub';
import { readLegacyRooms } from './legacy';
import { log } from './log';
import type { Profile } from './sensors';
import { PlanStore, RevisionConflict } from './store';

export interface AppOptions {
  ha: HaClient;
  profiles: Profile[];
  dataDir: string;
  legacyDir: string;
  webDir: string;
  /** Only accept connections from this address (the Supervisor, which checks the Home Assistant login). */
  onlyFrom?: string;
}

const record = (value: unknown): Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

export const createApp = ({ ha, profiles, dataDir, legacyDir, webDir, onlyFrom }: AppOptions): http.Server => {
  const store = new PlanStore(dataDir);
  const sockets = new WebSocketServer({ noServer: true });
  const hub = new Hub(ha, profiles, sockets);
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '10mb' }));

  const wrap =
    (handler: (req: Request, res: Response) => unknown) => (req: Request, res: Response, next: NextFunction) =>
      Promise.resolve()
        .then(() => handler(req, res))
        .catch(next);

  const sensorOf = (req: Request) => {
    const sensor = hub.sensors.find((s) => s.id === req.params.id);
    if (!sensor) throw new BadRequest('This sensor is not available in Home Assistant');
    return sensor;
  };

  // Healthy as long as this process answers: it reconnects to Home Assistant by itself.
  app.get('/api/health', (_req, res) => res.json({ ok: true, homeAssistant: ha.connected }));

  app.get('/api/plan', (_req, res) => res.json(store.get()));
  app.put(
    '/api/plan',
    wrap((req, res) => {
      const { revision } = req.body ?? {};
      try {
        const saved = store.save(parsePlan(req.body?.plan), revision, req.body?.replace === true);
        res.json({ revision: saved.revision });
      } catch (error) {
        if (!(error instanceof RevisionConflict)) throw error;
        res.status(409).json({ error: error.message });
      }
    }),
  );

  app.get('/api/legacy-rooms', (_req, res) => res.json({ rooms: readLegacyRooms(legacyDir) }));

  app.post(
    '/api/sensors/:id/zones',
    wrap(async (req, res) => {
      res.json(await applyZones(ha, sensorOf(req), record(req.body?.zones), record(req.body?.names)));
    }),
  );
  app.post(
    '/api/sensors/:id/settings',
    wrap(async (req, res) => {
      await changeSetting(ha, sensorOf(req), req.body?.key, req.body?.value);
      res.json({ ok: true });
    }),
  );

  app.post(
    '/api/history',
    wrap(async (req, res) => {
      const { entities, start, end } = req.body ?? {};
      if (!Array.isArray(entities)) throw new BadRequest('Unknown entity');
      res.json(await readHistory(ha, hub.sensors, entities, Number(start), Number(end)));
    }),
  );

  app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));
  app.use(
    express.static(webDir, {
      setHeaders: (res, file) => {
        // File names in assets/ contain a hash; index.html must always be fresh after an update.
        res.setHeader('Cache-Control', file.includes(`${path.sep}assets${path.sep}`) ? 'max-age=31536000, immutable' : 'no-cache');
      },
    }),
  );

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  app.use((error: Error & { status?: number }, req: Request, res: Response, _next: NextFunction) => {
    const expected = error instanceof BadRequest || error instanceof PlanError;
    const status = expected ? 400 : (error.status ?? 502);
    if (!expected) log.warn(`${req.method} ${req.path} failed`, error);
    res.status(status).json({ error: error.message });
  });

  const server = http.createServer(app);
  if (onlyFrom) {
    server.on('connection', (socket) => {
      if (socket.remoteAddress?.replace(/^::ffff:/i, '') !== onlyFrom) socket.destroy();
    });
  }
  server.on('upgrade', (req, socket, head) => {
    if (req.url?.split('?')[0] !== '/api/live') {
      socket.destroy();
      return;
    }
    sockets.handleUpgrade(req, socket, head, (ws) => sockets.emit('connection', ws, req));
  });
  return server;
};

export const readProfiles = (dir: string): Profile[] =>
  fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.json'))
    .map((name) => JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8')) as Profile);
