import { http, HttpResponse } from 'msw'
import { db } from '../data'
import { fail, find, needLogin, nextId, now, profileOf, url } from '../util'
import { providerDetail, serviceOut } from './catalogue'

export const handlers = [
  http.get(url('/providers/me'), ({ request }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    const profile = profileOf(user)
    return profile ? HttpResponse.json(providerDetail(profile, true)) : fail(404, 'You have not set up a provider profile yet')
  }),

  http.put(url('/providers/me'), async ({ request }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    let profile = profileOf(user)
    let status = 200
    if (!profile) {
      profile = { id: nextId(db.providers), user_id: user.id, bio: null, years_experience: 0, is_verified: false, is_available: true, rating_avg: 0, rating_count: 0, created_at: now() }
      db.providers.push(profile)
      if (user.role === 'customer') user.role = 'provider'
      status = 201
    }
    Object.assign(profile, await request.json())
    return HttpResponse.json(providerDetail(profile, true), { status })
  }),

  http.post(url('/services'), async ({ request }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    if (user.role !== 'provider') return fail(403, 'Only service providers can do this')
    const profile = profileOf(user)
    if (!profile) return fail(400, 'Set up your provider profile before adding services')
    const service = { id: nextId(db.services), provider_id: profile.id, description: null, price_unit: 'fixed', is_active: true, created_at: now(), ...(await request.json()) }
    db.services.push(service)
    return HttpResponse.json(serviceOut(service), { status: 201 })
  }),

  http.patch(url('/services/:id'), async ({ request, params }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    const service = find(db.services, params.id)
    if (!service) return fail(404, 'Service not found')
    if (service.provider_id !== profileOf(user)?.id) return fail(403, 'You can only edit your own services')
    Object.assign(service, await request.json())
    return HttpResponse.json(serviceOut(service))
  }),
]
