import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { host: true, port: 5173 },
  // Anteprima condivisibile: percorsi relativi e un solo file d'ingresso (vedi src/preview.tsx).
  ...(mode === 'preview'
    ? { base: './', build: { outDir: 'dist-preview', rollupOptions: { input: 'preview.html' } } }
    : {}),
}));
