import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Some test files are still empty until their issue is done, and Vitest fails on empty files.
function filledTestFiles(dir = 'src') {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return filledTestFiles(path)
    return /\.test\.jsx?$/.test(entry.name) && statSync(path).size > 0 ? [path] : []
  })
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: filledTestFiles(),
    setupFiles: './src/test/setup.js',
    env: { VITE_GOOGLE_CLIENT_ID: 'test-client-id' },
    coverage: {c:\Users\HP\AppData\Local\Temp\vite.config (1).js
      provider: 'v8',
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/main.jsx', 'src/mocks/**', 'src/test/**'],
      reporter: ['text', 'html'],
      thresholds: { statements: 75, branches: 75, functions: 75, lines: 75 },
    },
  },
})
