import { request } from './client'

export const updateMe = (changes) => request('/users/me', { method: 'PATCH', body: changes })