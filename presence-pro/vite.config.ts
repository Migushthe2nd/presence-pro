import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'web',
  // Home Assistant serves the app below a path that changes per session.
  base: './',
  plugins: [react()],
  build: { outDir: '../dist/web', emptyOutDir: true },
  server: { port: 5174, proxy: { '/api': { target: 'http://localhost:8099', ws: true } } },
});
