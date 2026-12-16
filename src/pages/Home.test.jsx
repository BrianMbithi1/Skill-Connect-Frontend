import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { API_URL } from '../lib/config'
import { server } from '../mocks/server'
import { renderApp } from '../test/utils'

describe('home (F7)', () => {
  it('shows the three trades with their service counts', async () => {
    renderApp('/')
    const trades = (await screen.findByRole('heading', { name: 'Choose a trade' })).closest('section')
    const plumbing = await within(trades).findByRole('link', { name: /plumbing/i })
    expect(plumbing).toHaveTextContent('2 services') // one switched off
    expect(plumbing).toHaveAttribute('href', '/services/plumbing')
    expect(within(trades).getByRole('link', { name: /mechanic/i })).toHaveTextContent('3 services') // Kamau not approved
  })

  it('lists highly rated providers, best first', async () => {
    renderApp('/')
    const top = (await screen.findByRole('heading', { name: 'Highly rated' })).closest('section')
    const names = (await within(top).findAllByRole('link')).map((l) => l.textContent)
    expect(names[0]).toContain('Wanjiku Electricals')
    expect(names.join()).not.toContain('Kamau')
  })

  it('searches from the home page', async () => {
    const { user } = renderApp('/')
    await user.type(screen.getByLabelText('What do you need fixed?'), 'tyre')
    await user.click(screen.getByRole('button', { name: 'Search' }))
    expect(await screen.findByRole('heading', { name: 'All services' })).toBeInTheDocument()
    expect(await screen.findByText('Flat tyre change')).toBeInTheDocument()
  })

  it('an empty search shows everything; the roadside strip goes to mechanics', async () => {
    const { user } = renderApp('/')
    expect(screen.getByRole('link', { name: /stuck on the road/i })).toHaveAttribute('href', '/services/mechanic')
    await user.click(screen.getByRole('button', { name: 'Search' }))
    expect(await screen.findByText('7 found')).toBeInTheDocument()
  })

  it('shows an error if trades fail to load', async () => {
    server.use(http.get(`${API_URL}/categories`, () => HttpResponse.json({ detail: 'Server is down' }, { status: 503 })))
    renderApp('/')
    expect(await screen.findByRole('alert')).toHaveTextContent('Server is down')
  })
})