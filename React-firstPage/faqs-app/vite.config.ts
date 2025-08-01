import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    globals: true, // habilita describe, test, expect sin importarlos
    environment: 'jsdom', // simula navegador
    setupFiles: './src/setupTest.ts' // archivo de configuración global
  },
});
