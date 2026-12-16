
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll } from 'vitest'

const mocks = Object.values(import.meta.glob('../mocks/server.js', { eager: true }))[0]

beforeAll(() => mocks?.server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => {
  cleanup()
  mocks?.server.resetHandlers()
  mocks?.resetMocks()
  localStorage.clear()
})
afterAll(() => mocks?.server.close())
