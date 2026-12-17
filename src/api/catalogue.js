import { query, request } from './client'

export const getCategories = () => request('/categories')
export const searchServices = (params) => request(`/services${query(params)}`)
export const getService = (id) => request(`/services/${id}`)
export const getProviders = (params) => request(`/providers${query(params)}`)
export const getProvider = (id) => request(`/providers/${id}`)