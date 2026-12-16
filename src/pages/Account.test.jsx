import { screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { db } from '../mocks/data'
import { renderApp, whereAmI } from '../test/utils'

describe('account (F5)', () => {
  it('saves name and phone', async () => {
    const { user } = renderApp('/account', { as: 1 })
    const name = await screen.findByLabelText('Full name')
    await user.clear(name)
    await user.type(name, 'Brian M.')
    await user.clear(screen.getByLabelText('Phone number'))
    await user.type(screen.getByLabelText('Phone number'), '+254 711 000 000')
    await user.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(await screen.findByRole('status')).toHaveTextContent('Saved')
    expect(db.users[0]).toMatchObject({ full_name: 'Brian M.', phone: '+254 711 000 000' })
  })

  it('shows errors', async () => {
    const { user } = renderApp('/account', { as: 1 })
    await user.clear(await screen.findByLabelText('Phone number'))
    await user.type(screen.getByLabelText('Phone number'), 'call me')
    await user.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('valid phone')
  })

  it('customers are invited to offer services; providers are not', async () => {
    renderApp('/account', { as: 1 })
    expect(await screen.findByRole('link', { name: 'Offer your services' })).toHaveAttribute('href', '/my-services')
  })

  it('logs out', async () => {
    const { user } = renderApp('/account', { as: 2 })
    expect(await screen.findByText('Service provider')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Offer your services' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Log out' }))
    await waitFor(() => expect(whereAmI()).toBe('/'))
    expect(localStorage.getItem('skillconnect_token')).toBeNull()
  })
})