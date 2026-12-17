import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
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
