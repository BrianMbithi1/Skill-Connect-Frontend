import { request } from './client'

export const register = (data) => request('/auth/register', { method: 'POST', body: data })
export const login = (email, password) => request('/auth/token', { method: 'POST', form: { username: email, password } })
export const googleLogin = (credential) => request('/auth/google', { method: 'POST', body: { id_token: credential } })
export const getMe = () => request('/auth/me')