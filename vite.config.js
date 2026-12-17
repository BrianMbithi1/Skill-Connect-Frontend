
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // On GitHub Pages the site lives at /Skill-Connect-Frontend/, set by the deploy workflow.
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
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
