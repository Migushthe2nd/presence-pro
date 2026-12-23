import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/** One file that Home Assistant loads as a panel. It is committed, because the Marketplace installs from the repository. */
export default defineConfig({
  plugins: [react()],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    lib: { entry: 'web/src/main.tsx', formats: ['es'], fileName: () => 'presence-pro.js' },
    outDir: '../custom_components/presence_pro/frontend',
    emptyOutDir: true,
  },
});
