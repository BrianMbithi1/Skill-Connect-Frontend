// ─────────────────────────────────────────────────────────────────────────────
// ISSUE F3 · Fake API for testing · OWNER Rodha
// Helpers for writing fake endpoints in src/mocks/handlers/<yours>.js
//   url('/services')            → full API address
//   fail(404, 'Not found')      → an error response shaped like the real API's
//   whoIs(request)              → the logged-in fake user, or undefined
//   needLogin(request)          → [user] or [null, 401 response]
//   find(db.services, 3) · nextId(db.services) · profileOf(user) · isBookable(service)
// Fake login tokens look like "mock-token-<userId>".
// ─────────────────────────────────────────────────────────────────────────────
import { HttpResponse } from 'msw'
import { API_URL } from '../lib/config'
import { db } from './data'

export const url = (path) => `${API_URL}${path}`
export const fail = (status, detail) => HttpResponse.json({ detail }, { status })
export const find = (rows, id) => rows.find((r) => r.id === Number(id))
export const nextId = (rows) => Math.max(0, ...rows.map((r) => r.id)) + 1
export const now = () => new Date().toISOString()

export function whoIs(request) {
  const id = request.headers.get('Authorization')?.match(/^Bearer mock-token-(\d+)$/)?.[1]
  return id ? find(db.users, id) : undefined
}

export function needLogin(request) {
  const user = whoIs(request)
  return user ? [user] : [null, fail(401, 'Your session has expired. Please log in again.')]
}

export const profileOf = (user) => db.providers.find((p) => p.user_id === user?.id)

/** Same rule as the backend: switched on, provider approved and available. */
export function isBookable(service) {
  const p = find(db.providers, service.provider_id)
  return service.is_active && p.is_verified && p.is_available
}
