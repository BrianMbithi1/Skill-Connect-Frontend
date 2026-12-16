// ISSUE F1 · Set up the frontend project · OWNER Godwin
// Build settings, plus the test runner settings (Vitest) and the 75% coverage rule.
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Test files that have something in them. The repo starts with every file as an
// EMPTY placeholder, and Vitest fails on an empty test file, so those are skipped
// until their owner fills them in.
function filledTestFiles(dir = 'src') {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return filledTestFiles(path)
    return /\.test\.jsx?$/.test(entry.name) && statSync(path).size > 0 ? [path] : []
  })
}

export default defineConfig({
  // Vercel serves the site from the root. (BASE_PATH is only needed for sub-folder hosting.)
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: filledTestFiles(),
    passWithNoTests: true,
    setupFiles: './src/test/setup.js',
    env: { VITE_GOOGLE_CLIENT_ID: 'test-client-id' },
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/main.jsx', 'src/mocks/**', 'src/test/**'],
      reporter: ['text', 'html'],
      thresholds: { statements: 75, branches: 75, functions: 75, lines: 75 },
    },
  },
})
