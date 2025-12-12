import { defineConfig } from 'electron-vite';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import version from 'vite-plugin-package-version';
import injectHTML from 'vite-plugin-html-inject';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  main: {
    // Main process configuration
    build: {
      outDir: 'out/main',
      rollupOptions: {
        external: ['electron'],
      },
    },
  },
  preload: {
    // Preload script configuration
    build: {
      outDir: 'out/preload',
      rollupOptions: {
        external: ['electron'],
      },
    },
  },
  renderer: {
    // Renderer process - reuse existing Vite config
    root: '.',
    build: {
      outDir: 'out/renderer',
      rollupOptions: {
        input: {
          index: resolve(__dirname, 'index.html'),
        },
      },
    },
    // Import existing plugins
    plugins: [version(), injectHTML()],
    // Use relative base URL for Electron (not GitHub Pages)
    base: './',
    test: {
      environment: 'jsdom',
    },
  },
});
