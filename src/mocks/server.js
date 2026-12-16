// ISSUE F3 · Fake API for testing · OWNER Rodha · The fake API used by the tests.
import { setupServer } from 'msw/node'
import { resetDb } from './data'
import { handlers } from './handlers'

export const server = setupServer(...handlers)
export const resetMocks = resetDb
