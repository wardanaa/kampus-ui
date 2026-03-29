import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    sourcemap: true,
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'KampusDesignSystem',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'design-system'
    }
  }
});