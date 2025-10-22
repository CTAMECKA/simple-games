import { defineConfig } from 'vite';
import wasm from 'vite-plugin-wasm';
import topLevelAwait from 'vite-plugin-top-level-await';

import { resolve } from 'node:path';

export default defineConfig({
  build: {
    emptyOutDir: true,
    outDir: resolve(__dirname, 'dist'),
    rollupOptions: {
      input: {
        solitaire: resolve(__dirname, 'src', 'solitaire', 'index.html'),
      },
    },
  },

  plugins: [topLevelAwait(), wasm()],

  resolve: {
    alias: {
      '#public/': resolve(__dirname, 'public'),
      '#src/': resolve(__dirname, 'src'),
    },
  },

  root: 'src',
});
