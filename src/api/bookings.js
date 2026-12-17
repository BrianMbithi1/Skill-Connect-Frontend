import { query, request } from './client'

export const createBooking = (data) => request('/bookings', { method: 'POST', body: data })
export const getBookings = (scope = 'all') => request(`/bookings${query({ scope })}`)
export const changeStatus = (id, status) => request(`/bookings/${id}/status`, { method: 'PATCH', body: { status } })
export const setAvailability = (isAvailable) =>
  request('/providers/me/availability', { method: 'PATCH', body: { is_available: isAvailable } })
