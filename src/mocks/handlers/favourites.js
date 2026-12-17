
import { http, HttpResponse } from 'msw'
import { db } from '../data'
import { fail, find, needLogin, nextId, now, url } from '../util'

function out(f) {
  if (f.provider_id) {
    const p = find(db.providers, f.provider_id)
    return { id: f.id, kind: 'provider', created_at: f.created_at, service: null,
      provider: { id: p.id, business_name: p.business_name, town: p.town, rating_avg: p.rating_avg, rating_count: p.rating_count } }
  }
  const s = find(db.services, f.service_id)
  return { id: f.id, kind: 'service', created_at: f.created_at, provider: null,
    service: { id: s.id, name: s.name, price: s.price, price_unit: s.price_unit, provider_id: s.provider_id, provider_name: find(db.providers, s.provider_id).business_name } }
}

export const handlers = [
  http.get(url('/favourites'), ({ request }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    return HttpResponse.json(db.favourites.filter((f) => f.user_id === user.id).sort((a, b) => b.id - a.id).map(out))
  }),

  http.post(url('/favourites'), async ({ request }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    const { provider_id = null, service_id = null } = await request.json()
    if (!provider_id === !service_id) return fail(422, 'Send either provider_id or service_id')
    if (provider_id ? !find(db.providers, provider_id) : !find(db.services, service_id)) return fail(404, 'Not found')
    const existing = db.favourites.find((f) => f.user_id === user.id && f.provider_id === provider_id && f.service_id === service_id)
    if (existing) return HttpResponse.json(out(existing))
    const fav = { id: nextId(db.favourites), user_id: user.id, provider_id, service_id, created_at: now() }
    db.favourites.push(fav)
    return HttpResponse.json(out(fav), { status: 201 })
  }),

  http.delete(url('/favourites/:id'), ({ request, params }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    const fav = find(db.favourites, params.id)
    if (!fav || fav.user_id !== user.id) return fail(404, 'Favourite not found')
    db.favourites = db.favourites.filter((f) => f !== fav)
    return new HttpResponse(null, { status: 204 })
  }),
]
