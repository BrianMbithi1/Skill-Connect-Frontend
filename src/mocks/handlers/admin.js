import { http, HttpResponse } from 'msw'
import { db } from '../data'
import { fail, find, needLogin, url } from '../util'
import { providerOut } from './catalogue'

function adminOnly(request) {
  const [user, error] = needLogin(request)
  if (error) return error
  return user.role === 'admin' ? null : fail(403, 'You do not have permission to access this resource.')
}

const out = (p) => ({
  ...providerOut(p),
  user_id: p.user_id,
  email: find(db.users, p.user_id).email,
  created_at: p.created_at,
})

export const handlers = [
  http.get(url('/admin/providers'), ({ request }) => adminOnly(request) ?? HttpResponse.json(db.providers.map(out))),

  http.patch(url('/admin/providers/:id/verification'), async ({ request, params }) => {
    const denied = adminOnly(request)
    if (denied) return denied
    const profile = find(db.providers, params.id)
    if (!profile) return fail(404, 'Provider not found')
    profile.is_verified = (await request.json()).is_verified
    return HttpResponse.json(out(profile))
  }),
]
