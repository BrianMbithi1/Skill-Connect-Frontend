import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { db } from '../mocks/data'
import { renderApp } from '../test/utils'

describe('account', () => {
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
})
