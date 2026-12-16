import { query, request } from './client'

export const getCategories = () => request('/categories')
// params: { category, q, town, max_price, sort, provider_id }
export const searchServices = (params) => request(`/services${query(params)}`)
export const getService = (id) => request(`/services/${id}`)
// params: { category, town, limit }
export const getProviders = (params) => request(`/providers${query(params)}`)
export const getProvider = (id) => request(`/providers/${id}`)