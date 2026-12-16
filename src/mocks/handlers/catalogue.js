import { http, HttpResponse } from 'msw'
import { db } from '../data'
import { fail, find, isBookable, url } from '../util'

const categoryRef = (id) => {
  const { name, slug } = find(db.categories, id)
  return { id, name, slug }
}

export function providerOut(p) {
  const owner = find(db.users, p.user_id)
  const { user_id, created_at, ...rest } = p // eslint-disable-line no-unused-vars
  return { ...rest, full_name: owner?.full_name ?? null, avatar_url: null }
}

export function serviceOut(s) {
  const p = find(db.providers, s.provider_id)
  const { provider_id, category_id, created_at, ...rest } = s // eslint-disable-line no-unused-vars
  return {
    ...rest,
    category: categoryRef(category_id),
    provider: { id: p.id, business_name: p.business_name, town: p.town, is_verified: p.is_verified, rating_avg: p.rating_avg, rating_count: p.rating_count },
  }
}

export function providerDetail(p, includeOff) {
  return {
    ...providerOut(p),
    services: db.services
      .filter((s) => s.provider_id === p.id && (includeOff || s.is_active))
      .map((s) => {
        const { provider_id, category_id, created_at, ...rest } = s // eslint-disable-line no-unused-vars
        return { ...rest, category: categoryRef(category_id) }
      }),
  }
}

const SORTS = {
  rating: (a, b) => find(db.providers, b.provider_id).rating_avg - find(db.providers, a.provider_id).rating_avg || a.price - b.price,
  price_low: (a, b) => a.price - b.price,
  price_high: (a, b) => b.price - a.price,
  newest: (a, b) => b.id - a.id,
}

export const handlers = [
  http.get(url('/categories'), () =>
    HttpResponse.json(db.categories.map((c) => ({ ...c, service_count: db.services.filter((s) => s.category_id === c.id && isBookable(s)).length }))),
  ),

  http.get(url('/services'), ({ request }) => {
    const p = new URL(request.url).searchParams
    const cat = db.categories.find((c) => c.slug === p.get('category'))
    const q = p.get('q')?.toLowerCase()
    const town = p.get('town')?.toLowerCase()
    const rows = db.services
      .filter(isBookable)
      .filter((s) => !p.get('category') || s.category_id === cat?.id)
      .filter((s) => !q || [s.name, s.description, find(db.categories, s.category_id).name].some((x) => x?.toLowerCase().includes(q)))
      .filter((s) => !town || find(db.providers, s.provider_id).town.toLowerCase().includes(town))
      .filter((s) => !p.get('max_price') || s.price <= Number(p.get('max_price')))
      .filter((s) => !p.get('provider_id') || s.provider_id === Number(p.get('provider_id')))
      .sort(SORTS[p.get('sort') || 'rating'])
    return HttpResponse.json(rows.map(serviceOut))
  }),

  http.get(url('/services/:id'), ({ params }) => {
    const s = find(db.services, params.id)
    return s && isBookable(s) ? HttpResponse.json(serviceOut(s)) : fail(404, 'Service not found')
  }),

  http.get(url('/providers'), ({ request }) => {
    const p = new URL(request.url).searchParams
    const rows = db.providers
      .filter((x) => x.is_verified && x.is_available)
      .sort((a, b) => b.rating_avg - a.rating_avg || b.rating_count - a.rating_count)
      .slice(0, Number(p.get('limit') || 10))
    return HttpResponse.json(rows.map(providerOut))
  }),

  http.get(url('/providers/:id'), ({ params }) => {
    if (params.id === 'me') return undefined // not handled here: falls through to myServices.js
    const p = find(db.providers, params.id)
    return p?.is_verified ? HttpResponse.json(providerDetail(p, false)) : fail(404, 'Provider not found')
  }),
]