import { HttpResponse } from 'msw'
import { API_URL } from '../lib/config'
import { db } from './data'

export const url = (path) => `${API_URL}${path}`
export const fail = (status, detail) => HttpResponse.json({ detail }, { status })
export const find = (rows, id) => rows.find((r) => r.id === Number(id))
export const nextId = (rows) => Math.max(0, ...rows.map((r) => r.id)) + 1
export const now = () => new Date().toISOString()

// Fake tokens look like "mock-token-3", where 3 is the user's id.
export function whoIs(request) {
  const id = request.headers.get('Authorization')?.match(/^Bearer mock-token-(\d+)$/)?.[1]
  return id ? find(db.users, id) : undefined
}

export function needLogin(request) {
  const user = whoIs(request)
  return user ? [user] : [null, fail(401, 'Your session has expired. Please log in again.')]
}

export const profileOf = (user) => db.providers.find((p) => p.user_id === user?.id)

export function isBookable(service) {
  const p = find(db.providers, service.provider_id)
  return service.is_active && p.is_verified && p.is_available
}
