import { request } from './client'

export const getProvidersByStatus = (verified) => request(`/admin/providers?verified=${verified}`)
export const setApproval = (id, approved) =>
  request(`/admin/providers/${id}/verification`, { method: 'PATCH', body: { approved } })
