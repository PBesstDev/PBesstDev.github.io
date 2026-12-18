import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: '/' is required for root GitHub Pages user sites (pbesstdev.github.io)
export default defineConfig({
  plugins: [react()],
  base: '/',
});
