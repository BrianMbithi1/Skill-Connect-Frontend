import { request } from './client'

export const getMyProfile = () => request('/providers/me')
export const saveMyProfile = (data) => request('/providers/me', { method: 'PUT', body: data })
export const addService = (data) => request('/services', { method: 'POST', body: data })
export const updateService = (id, changes) => request(`/services/${id}`, { method: 'PATCH', body: changes })
