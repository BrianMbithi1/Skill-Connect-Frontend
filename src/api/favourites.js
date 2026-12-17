import { request } from './client'

// Every Save button on a page asks for the list at once, so they share one request.
let inFlight = null

export function getFavourites() {
  if (!inFlight) inFlight = request('/favourites').finally(() => { inFlight = null })
  return inFlight
}

export const addFavourite = (target) => request('/favourites', { method: 'POST', body: target })
export const removeFavourite = (id) => request(`/favourites/${id}`, { method: 'DELETE' })
