import { screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderApp, whereAmI } from '../test/utils'

// Swap Google's real button for a plain one, since tests can't reach Google.
vi.mock('@react-oauth/google', () => ({
  GoogleOAuthProvider: ({ children }) => children,
  GoogleLogin: () => <button type="button">Google</button>,
}))

async function logIn(user, email, password = 'password123') {
  await user.type(screen.getByLabelText('Email'), email)
  await user.type(screen.getByLabelText('Password'), password)
  await user.click(screen.getByRole('button', { name: 'Log in' }))
}

describe('log in', () => {
  it('a customer logs in and lands on Home', async () => {
    const { user } = renderApp('/login')
    await logIn(user, 'brian@example.com')
    await waitFor(() => expect(whereAmI()).toBe('/'))
  })
})
