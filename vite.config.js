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
    // Two pages: the homepage and the CV page at /cv/.
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        cv: resolve(import.meta.dirname, 'cv/index.html'),
      },
    },
  },
});
