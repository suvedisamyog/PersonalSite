import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from the custom apex domain (samyogsubedi.com.np), so the base path is "/".
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
