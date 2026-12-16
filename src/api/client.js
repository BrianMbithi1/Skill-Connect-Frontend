import { API_URL, TOKEN_KEY } from '../lib/config'

export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

function readableError(data, status) {
  if (typeof data?.detail === 'string') return data.detail
  if (Array.isArray(data?.detail)) return data.detail.map((d) => d.msg.replace(/^Value error, /, '')).join('. ')
  return `Something went wrong (${status}). Please try again.`
}

export async function request(path, { method = 'GET', body, form } = {}) {
  const headers = {}
  let payload
  if (form) {
    payload = new URLSearchParams(form).toString() // plain text: works with every fetch, incl. Node 22 in tests
    headers['Content-Type'] = 'application/x-www-form-urlencoded'
  } else if (body !== undefined) {
    payload = JSON.stringify(body)
    headers['Content-Type'] = 'application/json'
  }
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`${API_URL}${path}`, { method, headers, body: payload })
  if (res.status === 204) return null
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(res.status, readableError(data, res.status))
  return data
}

/** {q: 'drain', town: ''} → "?q=drain" (empty values are left out) */
export function query(params = {}) {
  const kept = Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')
  return kept.length ? `?${new URLSearchParams(kept)}` : ''
}