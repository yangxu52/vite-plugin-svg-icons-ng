import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const bakerEntry = fileURLToPath(new URL('../svg-icon-baker/src/index.ts', import.meta.url))

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.ts'],
      exclude: ['**/*.d.ts'],
    },
    projects: [
      {
        resolve: {
          alias: {
            'svg-icon-baker': bakerEntry,
          },
        },
        test: {
          name: 'unit',
          globals: true,
          environment: 'node',
          include: ['test/unit/**/*.test.ts'],
        },
      },
      {
        resolve: {
          alias: {
            'svg-icon-baker': bakerEntry,
          },
        },
        test: {
          name: 'e2e',
          globals: true,
          environment: 'node',
          include: ['test/e2e/**/*.test.ts'],
          testTimeout: 30000,
          hookTimeout: 30000,
        },
      },
    ],
  },
})
