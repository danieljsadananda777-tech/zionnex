import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base: './' makes every asset path relative, so the same build works on
// https://<user>.github.io/<repo>/ AND later on your own domain without changes.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    assetsDir: 'static',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
