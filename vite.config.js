import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// hxmou.github.io is a user site, so the app is served from the domain root.
export default defineConfig({
  plugins: [react()],
  base: '/',
  // The p5 chunk (~580 kB) is lazy-loaded after the page renders.
  build: { chunkSizeWarningLimit: 650 },
});
