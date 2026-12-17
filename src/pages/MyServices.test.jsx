import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { db } from '../mocks/data'
import { renderApp } from '../test/utils'

// Joy (user 8) is a customer with no provider profile yet.
describe('my services', () => {
  it('a customer becomes a provider and waits for approval', async () => {
    const { user } = renderApp('/my-services', { as: 8 })
    expect(await screen.findByRole('heading', { name: 'Offer your services' })).toBeInTheDocument()
    await user.type(screen.getByLabelText('Business name'), 'Achieng Electric')
    await user.type(screen.getByLabelText('Area you work from'), 'Rongai')
    await user.click(screen.getByRole('button', { name: 'Create profile' }))
    expect(await screen.findByRole('heading', { name: 'My services' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Waiting for approval')
    expect(db.users[7].role).toBe('provider')
  })
})
