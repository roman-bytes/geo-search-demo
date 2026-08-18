import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps asset paths relative so the build works from any static host
// (GitHub Pages project sites, Netlify, a subfolder, etc.).
export default defineConfig({
  plugins: [react()],
  base: './',
});
