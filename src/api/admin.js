import { request } from './client'

export const getProviders = () => request('/admin/providers')
export const setApproval = (id, isVerified) =>
  request(`/admin/providers/${id}/verification`, { method: 'PATCH', body: { is_verified: isVerified } })
