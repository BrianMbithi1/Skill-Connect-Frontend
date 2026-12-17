import { http, HttpResponse } from 'msw'
import { db } from '../data'
import { fail, find, isBookable, needLogin, nextId, now, profileOf, url } from '../util'

const MOVES = {
  provider: { pending: ['accepted', 'declined'], accepted: ['in_progress'], in_progress: ['completed'] },
  customer: { pending: ['cancelled'], accepted: ['cancelled'] },
}
const ACTIVE = ['pending', 'accepted', 'in_progress']

function actorFor(booking, user) {
  if (profileOf(user)?.id === booking.provider_id) return 'provider'
  if (booking.customer_id === user.id) return 'customer'
  return null
}

function out(b, actor) {
  const s = find(db.services, b.service_id)
  const p = find(db.providers, b.provider_id)
  const c = find(db.users, b.customer_id)
  return {
    ...b,
    service: { id: s.id, name: s.name, price_unit: s.price_unit },
    provider: { id: p.id, business_name: p.business_name, town: p.town },
    customer: { id: c.id, full_name: c.full_name, phone: c.phone },
    reviewed: db.reviews.some((r) => r.booking_id === b.id),
    next_steps: MOVES[actor][b.status] ?? [],
  }
}

// Same status rules as the backend's booking_flow.py.
export const handlers = [
  http.post(url('/bookings'), async ({ request }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    if (user.role !== 'customer') return fail(403, 'Only customers can do this')
    const body = await request.json()
    const service = find(db.services, body.service_id)
    if (!service || !isBookable(service)) return fail(404, "This service isn't available to book right now")
    if (body.urgency === 'scheduled' && !body.scheduled_for) return fail(422, 'Pick a date and time for a scheduled booking')
    const booking = { id: nextId(db.bookings), customer_id: user.id, service_id: service.id, provider_id: service.provider_id, status: 'pending', price_at_booking: service.price, created_at: now(), scheduled_for: null, notes: null, ...body }
    delete booking.service
    db.bookings.push(booking)
    return HttpResponse.json(out(booking, 'customer'), { status: 201 })
  }),

  http.get(url('/bookings'), ({ request }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    const scope = new URL(request.url).searchParams.get('scope') || 'all'
    const profile = profileOf(user)
    const actor = profile ? 'provider' : 'customer'
    const rows = db.bookings
      .filter((b) => (profile ? b.provider_id === profile.id : b.customer_id === user.id))
      .filter((b) => scope === 'all' || ACTIVE.includes(b.status) === (scope === 'active'))
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .sort((a, b) => Number(b.urgency === 'emergency' && ACTIVE.includes(b.status)) - Number(a.urgency === 'emergency' && ACTIVE.includes(a.status)))
    return HttpResponse.json(rows.map((b) => out(b, actor)))
  }),

  http.patch(url('/bookings/:id/status'), async ({ request, params }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    const booking = find(db.bookings, params.id)
    const actor = booking && actorFor(booking, user)
    if (!actor) return fail(404, 'Booking not found')
    const { status } = await request.json()
    const allowed = MOVES[actor][booking.status] ?? []
    if (!allowed.includes(status)) return fail(400, `A ${booking.status} booking can't be changed to ${status} by the ${actor}.`)
    booking.status = status
    return HttpResponse.json(out(booking, actor))
  }),

  http.patch(url('/providers/me/availability'), async ({ request }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    const profile = profileOf(user)
    if (!profile) return fail(400, 'Set up your provider profile first')
    profile.is_available = (await request.json()).is_available
    return HttpResponse.json({ is_available: profile.is_available })
  }),
]
