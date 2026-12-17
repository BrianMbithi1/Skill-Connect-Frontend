
import { request } from './client'

export const createReview = (bookingId, data) => request(`/bookings/${bookingId}/review`, { method: 'POST', body: data })
export const getProviderReviews = (providerId) => request(`/providers/${providerId}/reviews`)
