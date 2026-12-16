// ISSUE F3 · Fake API for testing · OWNER Rodha · The fake API used by `npm run dev:mock`.
import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

export const worker = setupWorker(...handlers)
