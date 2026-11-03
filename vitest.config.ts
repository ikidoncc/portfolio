import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['src/tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
    },
  },
  resolve: {
    alias: {
      '@core': path.resolve(import.meta.dirname, './src/core'),
      '@infrastructure': path.resolve(import.meta.dirname, './src/infrastructure'),
      '@presentation': path.resolve(import.meta.dirname, './src/presentation'),
      '@tests': path.resolve(import.meta.dirname, './src/tests'),
    },
  },
});
