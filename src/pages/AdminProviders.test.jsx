import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { db } from '../mocks/data'
import { renderApp } from '../test/utils'

// Stephen (user 6) is the admin. Kamau Motors is waiting for approval.
describe('admin approvals', () => {
  it('approves a waiting provider', async () => {
    const { user } = renderApp('/admin/providers', { as: 6 })
    await user.click(await screen.findByRole('button', { name: 'Approve Kamau Motors' }))
    expect(await screen.findByText('Nobody is waiting for approval')).toBeInTheDocument()
    expect(db.providers.find((p) => p.id === 4).is_verified).toBe(true)
    await user.click(screen.getByRole('tab', { name: 'Approved' }))
    expect(await screen.findByText('Kamau Motors')).toBeInTheDocument()
  })
})
