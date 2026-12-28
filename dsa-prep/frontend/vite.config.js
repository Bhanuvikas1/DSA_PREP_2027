import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // The Java server serves this folder, so one jar holds the whole site.
  build: { outDir: '../backend/src/main/resources/static', emptyOutDir: true, chunkSizeWarningLimit: 1200 },
  // The Java server only answers its own pages, so it must see the address that the browser asked for.
  server: { proxy: { '/api': { target: 'http://localhost:8090', changeOrigin: false } } },
});
