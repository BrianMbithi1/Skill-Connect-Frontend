
import { http, HttpResponse } from 'msw'
import { db } from '../data'
import { fail, find, needLogin, url } from '../util'

function adminOnly(request) {
  const [user, error] = needLogin(request)
  if (error) return error
  return user.role === 'admin' ? null : fail(403, 'Only admins can do this')
}

const out = (p) => {
  const owner = find(db.users, p.user_id)
  return {
    id: p.id, business_name: p.business_name, town: p.town, years_experience: p.years_experience,
    full_name: owner.full_name, email: owner.email, is_verified: p.is_verified,
    service_count: db.services.filter((s) => s.provider_id === p.id).length,
  }
}

export const handlers = [
  http.get(url('/admin/providers'), ({ request }) => {
    const denied = adminOnly(request)
    if (denied) return denied
    const verified = new URL(request.url).searchParams.get('verified') === 'true'
    return HttpResponse.json(db.providers.filter((p) => p.is_verified === verified).map(out))
  }),

  http.patch(url('/admin/providers/:id/verification'), async ({ request, params }) => {
    const denied = adminOnly(request)
    if (denied) return denied
    const profile = find(db.providers, params.id)
    if (!profile) return fail(404, 'ProviderProfile not found')
    const { approved } = await request.json()
    if (approved) {
      profile.is_verified = true
      return HttpResponse.json(out(profile))
    }
    db.providers = db.providers.filter((p) => p !== profile)
    find(db.users, profile.user_id).role = 'customer'
    return new HttpResponse(null, { status: 204 })
  }),
]
