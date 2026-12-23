import fs from 'fs';
import path from 'path';
import { emptyFloor, parsePlan, type Plan } from '../shared/plan';
import type { PlanResponse } from '../shared/protocol';
import { log } from './log';

const BACKUP_EVERY_MS = 10 * 60_000;
const BACKUPS_KEPT = 50;

export class RevisionConflict extends Error {}

/** The plan as one JSON file, with automatic backups of earlier versions next to it. */
export class PlanStore {
  private readonly file: string;
  private readonly backups: string;
  private current: PlanResponse;

  constructor(dir: string) {
    this.file = path.join(dir, 'plan.json');
    this.backups = path.join(dir, 'backups');
    fs.mkdirSync(this.backups, { recursive: true });
    this.current = this.load();
  }

  private read(file: string): PlanResponse {
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    return { plan: parsePlan(raw.plan), revision: Number.isInteger(raw.revision) ? raw.revision : 0 };
  }

  private listBackups(): string[] {
    return fs
      .readdirSync(this.backups)
      .filter((name) => /^plan-\d+\.json$/.test(name))
      .sort((a, b) => Number(a.slice(5, -5)) - Number(b.slice(5, -5)));
  }

  private load(): PlanResponse {
    if (!fs.existsSync(this.file)) return { plan: { version: 1, floors: [emptyFloor('floor-1', 'Ground floor')] }, revision: 0 };
    try {
      return this.read(this.file);
    } catch (error) {
      log.error('The saved plan is unreadable', error);
      for (const name of this.listBackups().reverse()) {
        try {
          const backup = this.read(path.join(this.backups, name));
          // The next save replaces the unreadable file, so set it aside first.
          const aside = path.join(this.backups, `unreadable-${Date.now()}.json`);
          fs.copyFileSync(this.file, aside);
          log.warn(`Restored the plan from ${name}, and kept the unreadable one as ${aside}`);
          return backup;
        } catch {
          // Try the one before it.
        }
      }
      throw new Error(`The saved plan is unreadable and there is no usable backup. Fix or remove ${this.file}`);
    }
  }

  get(): PlanResponse {
    return this.current;
  }

  /**
   * Save when `revision` is still the stored one, so two open windows cannot overwrite each other unseen.
   * With `replace` the user chose to drop the other window's plan, so that one always gets a backup.
   */
  save(plan: Plan, revision: number, replace = false): PlanResponse {
    if (revision !== this.current.revision) throw new RevisionConflict('The plan was changed in another window');
    this.backUp(replace);
    const next = { plan, revision: revision + 1 };
    const temp = `${this.file}.tmp`;
    fs.writeFileSync(temp, JSON.stringify(next, null, 1));
    fs.renameSync(temp, this.file);
    this.current = next;
    return next;
  }

  private backUp(always: boolean): void {
    if (!fs.existsSync(this.file)) return;
    const existing = this.listBackups();
    const newest = Number(existing.at(-1)?.slice(5, -5) ?? 0);
    const now = Math.max(Date.now(), newest + 1);
    if (!always && now - newest < BACKUP_EVERY_MS) return;
    fs.copyFileSync(this.file, path.join(this.backups, `plan-${now}.json`));
    for (const name of existing.slice(0, Math.max(0, existing.length + 1 - BACKUPS_KEPT))) {
      fs.rmSync(path.join(this.backups, name));
    }
  }
}
