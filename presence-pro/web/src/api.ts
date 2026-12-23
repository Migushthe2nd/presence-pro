import type { Plan } from '../../shared/plan';
import type { ApplyRequest, ApplyResponse, HistoryResponse, LegacyRoom, PlanResponse } from '../../shared/protocol';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

/** Home Assistant serves the app below a changing path, so every address is relative to the page. */
export const appUrl = (path: string): URL => new URL(path, document.baseURI);

const request = async <T>(method: string, path: string, body?: unknown, signal?: AbortSignal): Promise<T> => {
  let res: Response;
  try {
    res = await fetch(appUrl(path), {
      method,
      signal,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError('Presence Pro does not answer. Is the app running?', 0);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) throw new ApiError(data?.error ?? `The server answered with an error (${res.status})`, res.status);
  return data as T;
};

export const api = {
  getPlan: () => request<PlanResponse>('GET', 'api/plan'),
  savePlan: (plan: Plan, revision: number, replace = false) =>
    request<{ revision: number }>('PUT', 'api/plan', { plan, revision, replace }),
  legacyRooms: () => request<{ rooms: LegacyRoom[] }>('GET', 'api/legacy-rooms'),
  applyZones: (sensorId: string, body: ApplyRequest) =>
    request<ApplyResponse>('POST', `api/sensors/${encodeURIComponent(sensorId)}/zones`, body),
  changeSetting: (sensorId: string, key: string, value: number | string | boolean) =>
    request<{ ok: true }>('POST', `api/sensors/${encodeURIComponent(sensorId)}/settings`, { key, value }),
  history: (entities: string[], start: number, end: number, signal?: AbortSignal) =>
    request<HistoryResponse>('POST', 'api/history', { entities, start, end }, signal),
};
