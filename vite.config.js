import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// hxmou.github.io is a user site, so the app is served from the domain root.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    // The p5 chunk (~580 kB) is lazy-loaded after the page renders.
    chunkSizeWarningLimit: 650,
    // Pages built by Vite. Older case studies are static files in public/projects/.
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        cv: resolve(import.meta.dirname, 'cv/index.html'),
        qualityAudit: resolve(import.meta.dirname, 'projects/quality-audit/index.html'),
      },
    },
  },
});
