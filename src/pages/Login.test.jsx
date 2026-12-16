import { screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderApp, whereAmI } from '../test/utils'

// Replace Google's real button with one we can click in tests.
vi.mock('@react-oauth/google', () => ({
  GoogleOAuthProvider: ({ children }) => children,
  GoogleLogin: ({ onSuccess, onError }) => (
    <>
      <button type="button" onClick={() => onSuccess({ credential: 'good-wanjiru' })}>Google</button>
      <button type="button" onClick={() => onError()}>Google fails</button>
    </>
  ),
}))

async function logIn(user, email, password = 'password123') {
  await user.type(screen.getByLabelText('Email'), email)
  await user.type(screen.getByLabelText('Password'), password)
  await user.click(screen.getByRole('button', { name: 'Log in' }))
}

describe('log in (F4)', () => {
  it('a customer logs in and lands on Home', async () => {
    const { user } = renderApp('/login')
    await logIn(user, 'brian@example.com')
    await waitFor(() => expect(whereAmI()).toBe('/'))
  })

  it('a provider lands on Jobs and an admin on Approvals', async () => {
    const first = renderApp('/login')
    await logIn(first.user, 'juma@example.com')
    await waitFor(() => expect(whereAmI()).toBe('/jobs'))
    first.unmount()
    localStorage.clear()
    const second = renderApp('/login')
    await logIn(second.user, 'admin@example.com')
    await waitFor(() => expect(whereAmI()).toBe('/admin/providers'))
  })

  it('shows a clear error for a wrong password', async () => {
    const { user } = renderApp('/login')
    await logIn(user, 'brian@example.com', 'nope-nope')
    expect(await screen.findByRole('alert')).toHaveTextContent('Wrong email or password')
  })

  it('logs in with Google', async () => {
    const { user } = renderApp('/login')
    await user.click(screen.getByRole('button', { name: 'Google' }))
    await waitFor(() => expect(whereAmI()).toBe('/'))
    expect(screen.queryByRole('heading', { name: 'Log in' })).not.toBeInTheDocument()
  })

  it('explains when Google sign-in does not finish', async () => {
    const { user } = renderApp('/login')
    await user.click(screen.getByRole('button', { name: 'Google fails' }))
    expect(await screen.findByRole('alert')).toHaveTextContent("Google sign-in didn't finish")
  })
})