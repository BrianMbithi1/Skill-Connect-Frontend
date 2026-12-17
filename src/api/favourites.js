
import { request } from './client'

let inFlight = null

export function getFavourites() {
  if (!inFlight) inFlight = request('/favourites').finally(() => { inFlight = null })
  return inFlight
}

// target: { provider_id } or { service_id }
export const addFavourite = (target) => request('/favourites', { method: 'POST', body: target })
export const removeFavourite = (id) => request(`/favourites/${id}`, { method: 'DELETE' })
