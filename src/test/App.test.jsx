
import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { protect } from '../App'
import { navFor, optional, pages } from '../lib/plugins'
import { renderApp } from './utils'

describe('app setup (F1)', () => {
  afterEach(() => vi.unstubAllEnvs())

  it('shows the 404 page for unknown addresses', async () => {
    renderApp('/no-such-page')
    expect(await screen.findByText("We couldn't find that page.")).toBeInTheDocument()
  })

  it('finds pages automatically', () => {
    expect(pages.some(({ route }) => route.path === '*')).toBe(true)
  })

  it('builds the menu for a role, in order, using the first path', () => {
    const fake = [
      { route: { path: ['/services', '/services/:c'], nav: { label: 'Find', order: 20, for: ['guest'] } } },
      { route: { path: '/', nav: { label: 'Home', order: 10, for: ['guest', 'customer'] } } },
      { route: { path: '/hidden' } },
    ]
    expect(navFor('guest', fake).map((n) => n.to)).toEqual(['/services', '/'])
    expect(navFor('customer', fake).map((n) => n.label)).toEqual(['Home'])
    expect(navFor('nobody')).toEqual([])
  })

  it('wraps protected pages in the guard only when needed', () => {
    const Guard = ({ access, children }) => <div data-testid="guard" data-access={String(access)}>{children}</div>
    render(protect({ access: ['admin'] }, <p>page</p>, Guard))
    expect(screen.getByTestId('guard')).toHaveAttribute('data-access', 'admin')
    expect(protect({ access: 'public' }, 'plain', Guard)).toBe('plain')
    expect(protect({}, 'plain', Guard)).toBe('plain')
    expect(protect({ access: 'user' }, 'plain', null)).toBe('plain')
  })

  it('optional() returns null for files that do not exist', () => {
    expect(optional({})).toBeNull()
    expect(optional({ a: { default: 'x' } })).toBe('x')
  })

  it('reads settings from the environment with sensible defaults', async () => {
    vi.stubEnv('VITE_API_URL', '')
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', '')
    vi.stubEnv('VITE_USE_MOCKS', 'true')
    vi.resetModules()
    const config = await import('../lib/config')
    expect(config.API_URL).toBe('http://localhost:8000/api/v1')
    expect(config.GOOGLE_CLIENT_ID).toBe('')
    expect(config.USE_MOCKS).toBe(true)
  })
})
