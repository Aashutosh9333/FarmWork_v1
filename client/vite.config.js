/*
 * WHY THIS FILE EXISTS: Configures Vite dev server/build and React plugin.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: React plugin, dev port, optional /api proxy to Express during local development.
 * WHAT DOES NOT GO HERE: Business logic, secrets (use env), Tailwind theme.
 * CONNECTED TO: package.json, src/main.jsx, server API
 * BUILD PHASE / TODO ORDER: Phase 1 starter
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:5000' } },
});
