
import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { API_URL } from '../lib/config'
import { db } from '../mocks/data'
import { server } from '../mocks/server'
import { renderApp } from '../test/utils'

describe('saving (F11)', () => {
  it('lists saved providers and removes one', async () => {
    const { user } = renderApp('/saved', { as: 1 })
    expect(await screen.findByText('Juma Plumbing Works')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Remove Juma Plumbing Works' }))
    expect(await screen.findByText('No saved providers')).toBeInTheDocument()
    await user.click(screen.getByRole('tab', { name: /services/i }))
    expect(screen.getByText('No saved services')).toBeInTheDocument()
  })

  it('saves a service from search, then books it from Saved', async () => {
    const { user } = renderApp('/services/mechanic', { as: 1 })
    const save = await screen.findByRole('button', { name: 'Save Jump start' })
    await user.click(save)
    expect(await screen.findByRole('button', { name: 'Remove Jump start' })).toHaveAttribute('aria-pressed', 'true')
    expect(db.favourites).toHaveLength(2)
  })

  it('shows saved services with a Book link', async () => {
    db.favourites.push({ id: 2, user_id: 1, provider_id: null, service_id: 4, created_at: '2026-12-15T10:00:00Z' })
    const { user } = renderApp('/saved', { as: 1 })
    await user.click(await screen.findByRole('tab', { name: /services/i }))
    const item = screen.getByText('Jump start').closest('li')
    expect(within(item).getByRole('link', { name: 'Book' })).toHaveAttribute('href', '/book/4')
  })

  it('the provider page shows the saved state and can unsave', async () => {
    const { user } = renderApp('/providers/1', { as: 1 })
    const btn = await screen.findByRole('button', { name: 'Remove Juma Plumbing Works' })
    await user.click(btn)
    expect(await screen.findByRole('button', { name: 'Save Juma Plumbing Works' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('logged-out visitors are asked to log in; providers do not see Save', async () => {
    const guest = renderApp('/services/mechanic')
    await guest.user.click(await screen.findByRole('button', { name: 'Save Jump start' }))
    expect(await screen.findByRole('heading', { name: 'Log in' })).toBeInTheDocument()
    guest.unmount()
    renderApp('/services/mechanic', { as: 2 })
    await screen.findByText('Jump start')
    expect(screen.queryByRole('button', { name: /save jump start/i })).not.toBeInTheDocument()
  })

  it('shows errors', async () => {
    server.use(http.delete(`${API_URL}/favourites/:id`, () => HttpResponse.json({ detail: 'Could not remove' }, { status: 500 })))
    const { user } = renderApp('/saved', { as: 1 })
    await user.click(await screen.findByRole('button', { name: 'Remove Juma Plumbing Works' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not remove')
  })
})
