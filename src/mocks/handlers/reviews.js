
import { http, HttpResponse } from 'msw'
import { db } from '../data'
import { fail, find, needLogin, nextId, now, url } from '../util'

const out = (r) => ({
  id: r.id, rating: r.rating, comment: r.comment, created_at: r.created_at,
  customer_name: find(db.users, r.customer_id).full_name,
  service_name: find(db.services, find(db.bookings, r.booking_id).service_id).name,
})

export const handlers = [
  http.post(url('/bookings/:id/review'), async ({ request, params }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    const booking = find(db.bookings, params.id)
    if (!booking || booking.customer_id !== user.id) return fail(404, 'Booking not found')
    if (booking.status !== 'completed') return fail(400, "You can review a job once it's completed")
    if (db.reviews.some((r) => r.booking_id === booking.id)) return fail(409, "You've already reviewed this job")
    const body = await request.json()
    const review = { id: nextId(db.reviews), booking_id: booking.id, customer_id: user.id, provider_id: booking.provider_id, created_at: now(), ...body }
    db.reviews.push(review)
    const mine = db.reviews.filter((r) => r.provider_id === booking.provider_id)
    Object.assign(find(db.providers, booking.provider_id), {
      rating_count: mine.length,
      rating_avg: Math.round((mine.reduce((sum, r) => sum + r.rating, 0) / mine.length) * 10) / 10,
    })
    return HttpResponse.json(out(review), { status: 201 })
  }),

  http.get(url('/providers/:id/reviews'), ({ params }) => {
    if (!find(db.providers, params.id)) return fail(404, 'ProviderProfile not found')
    const rows = db.reviews.filter((r) => r.provider_id === Number(params.id)).sort((a, b) => b.created_at.localeCompare(a.created_at))
    return HttpResponse.json(rows.map(out))
  }),
]
