import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../../test/utils'

describe('page protection', () => {
  it('sends logged-out visitors to log in, then back to where they were', async () => {
    const { user } = renderApp('/account')
    expect(await screen.findByRole('heading', { name: 'Log in' })).toBeInTheDocument()
    await user.type(screen.getByLabelText('Email'), 'brian@example.com')
    await user.type(screen.getByLabelText('Password'), 'password123')
    await user.click(screen.getByRole('button', { name: 'Log in' }))
    expect(await screen.findByRole('heading', { name: 'Your account' })).toBeInTheDocument()
  })
})
