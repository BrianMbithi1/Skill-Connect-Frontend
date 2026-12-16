// ISSUE F1 · Set up the frontend project · OWNER Godwin
// Runs before every test file. Starts Rodha's fake API (F3) when it exists and
// resets everything between tests.
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll } from 'vitest'

// The file may exist but still be empty, so check what it exports.
const mocks = Object.values(import.meta.glob('../mocks/server.js', { eager: true }))[0]
const server = mocks?.server

beforeAll(() => server?.listen({ onUnhandledRequest: 'error' }))
afterEach(() => {
  cleanup()
  server?.resetHandlers()
  mocks?.resetMocks?.()
  localStorage.clear()
})
afterAll(() => server?.close())
