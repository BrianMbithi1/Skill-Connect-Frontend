import { screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderApp, whereAmI } from '../test/utils'

vi.mock('@react-oauth/google', () => ({
  GoogleOAuthProvider: ({ children }) => children,
  GoogleLogin: () => <button type="button">Google</button>,
}))

async function fill(user, { name = 'Wanjiru N', email = 'wanjiru@example.com', password = 'password123' } = {}) {
  await user.type(screen.getByLabelText('Full name'), name)
  await user.type(screen.getByLabelText('Email'), email)
  await user.type(screen.getByLabelText('Password'), password)
}

describe('sign up', () => {
  it('a customer signs up and lands on Home', async () => {
    const { user } = renderApp('/register')
    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    await waitFor(() => expect(whereAmI()).toBe('/'))
  })
})
