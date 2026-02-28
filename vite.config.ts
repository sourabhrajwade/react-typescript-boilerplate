/// <reference types="vitest" />
import { defineConfig, mergeConfig } from 'vite';
import { defineConfig as defineVitestConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
const ReactCompilerConfig = {
  // target: '18' // '17' | '18' | '19'
};
// https://vite.dev/config/
const viteConfig = defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          ['babel-plugin-react-compiler', ReactCompilerConfig], // Must run first!
        ],
      },
    }),
  ],
});

const vitestConfig = defineVitestConfig({
  test: {
    environment: 'jsdom',
    setupFiles: './setupTests.ts',
  },
});

export default mergeConfig(viteConfig, vitestConfig);
