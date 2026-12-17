import { screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { API_URL } from '../lib/config'
import { db } from '../mocks/data'
import { server } from '../mocks/server'
import { renderApp } from '../test/utils'

describe('admin approvals (F6)', () => {
  it('approves a waiting provider', async () => {
    const { user } = renderApp('/admin/providers', { as: 6 })
    expect(await screen.findByText('Kamau Motors')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Approve Kamau Motors' }))
    expect(await screen.findByText('Nobody is waiting for approval')).toBeInTheDocument()
    expect(db.providers.find((p) => p.id === 4).is_verified).toBe(true)
    await user.click(screen.getByRole('tab', { name: 'Approved' }))
    expect(await screen.findByText('Kamau Motors')).toBeInTheDocument()
  })

  it('rejects a waiting provider', async () => {
    const { user } = renderApp('/admin/providers', { as: 6 })
    await user.click(await screen.findByRole('button', { name: 'Reject Kamau Motors' }))
    expect(await screen.findByText('Nobody is waiting for approval')).toBeInTheDocument()
    expect(db.users.find((u) => u.id === 5).role).toBe('customer')
  })

  it('shows errors', async () => {
    server.use(http.patch(`${API_URL}/admin/providers/:id/verification`, () => HttpResponse.json({ detail: 'Try again' }, { status: 500 })))
    const { user } = renderApp('/admin/providers', { as: 6 })
    await user.click(await screen.findByRole('button', { name: 'Approve Kamau Motors' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Try again')
  })
})
