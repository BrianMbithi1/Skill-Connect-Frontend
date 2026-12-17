import { http, HttpResponse } from 'msw'
import { db } from '../data'
import { fail, needLogin, nextId, now, profileOf, url } from '../util'

const token = (user) => ({ access_token: `mock-token-${user.id}`, token_type: 'bearer' })

export function meOut(user) {
  const { password, ...rest } = user // eslint-disable-line no-unused-vars
  return { ...rest, has_provider_profile: Boolean(profileOf(user)) }
}

export const handlers = [
  http.post(url('/auth/register'), async ({ request }) => {
    const body = await request.json()
    const email = body.email.toLowerCase()
    if (db.users.some((u) => u.email === email)) return fail(409, 'An account with this email already exists')
    const user = { id: nextId(db.users), full_name: body.full_name, email, role: body.role ?? 'customer', password: body.password, phone: null, avatar_url: null, auth_provider: 'local', created_at: now() }
    db.users.push(user)
    return HttpResponse.json(token(user), { status: 201 })
  }),

  http.post(url('/auth/token'), async ({ request }) => {
    const form = new URLSearchParams(await request.text())
    const user = db.users.find((u) => u.email === form.get('username')?.toLowerCase())
    if (!user || !user.password || user.password !== form.get('password')) return fail(401, 'Wrong email or password')
    return HttpResponse.json(token(user))
  }),

  http.post(url('/auth/google'), async ({ request }) => {
    const { id_token: credential } = await request.json()
    if (!credential?.startsWith('good-')) return fail(401, 'Google sign-in failed. Please try again.')
    const name = credential.slice(5)
    let user = db.users.find((u) => u.email === `${name}@gmail.com`)
    if (!user) {
      user = { id: nextId(db.users), full_name: name[0].toUpperCase() + name.slice(1), email: `${name}@gmail.com`, role: 'customer', password: null, phone: null, avatar_url: null, auth_provider: 'google', created_at: now() }
      db.users.push(user)
    }
    return HttpResponse.json(token(user))
  }),

  http.get(url('/auth/me'), ({ request }) => {
    const [user, error] = needLogin(request)
    return error ?? HttpResponse.json(meOut(user))
  }),
]