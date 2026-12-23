type Level = 'info' | 'warn' | 'error';

const write = (level: Level, message: string, detail?: unknown): void => {
  const extra = detail === undefined ? '' : ` ${detail instanceof Error ? detail.message : JSON.stringify(detail)}`;
  console[level](`${new Date().toISOString()} ${level.toUpperCase()} ${message}${extra}`);
};

export const log = {
  info: (message: string, detail?: unknown) => write('info', message, detail),
  warn: (message: string, detail?: unknown) => write('warn', message, detail),
  error: (message: string, detail?: unknown) => write('error', message, detail),
};
