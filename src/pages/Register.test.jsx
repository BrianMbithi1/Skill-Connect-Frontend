import { screen, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it, vi } from 'vitest'
import { API_URL } from '../lib/config'
import { server } from '../mocks/server'
import { renderApp, whereAmI } from '../test/utils'

vi.mock('@react-oauth/google', () => ({
  GoogleOAuthProvider: ({ children }) => children,
  GoogleLogin: ({ onSuccess }) => <button type="button" onClick={() => onSuccess({ credential: 'good-wanjiru' })}>Google</button>,
}))

async function fill(user, { name = 'Wanjiru N', email = 'wanjiru@example.com', password = 'password123' } = {}) {
  await user.type(screen.getByLabelText('Full name'), name)
  await user.type(screen.getByLabelText('Email'), email)
  await user.type(screen.getByLabelText('Password'), password)
}

describe('sign up (F4)', () => {
  it('a customer signs up and lands on Home', async () => {
    const { user } = renderApp('/register')
    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    await waitFor(() => expect(whereAmI()).toBe('/'))
  })

  it('a provider is sent to set up their services', async () => {
    const { user } = renderApp('/register')
    await user.click(screen.getByText('I offer services'))
    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    await waitFor(() => expect(whereAmI()).toBe('/my-services'))
  })

  it('refuses an email that is already used', async () => {
    const { user } = renderApp('/register')
    await fill(user, { email: 'brian@example.com' })
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('already exists')
  })

  it('shows field errors from the API as a sentence', async () => {
    server.use(http.post(`${API_URL}/auth/register`, () => HttpResponse.json({ detail: [{ msg: 'Value error, Bad email' }, { msg: 'Too short' }] }, { status: 422 })))
    const { user } = renderApp('/register')
    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Bad email. Too short')
  })

  it('signs up with Google', async () => {
    const { user } = renderApp('/register')
    await user.click(screen.getByRole('button', { name: 'Google' }))
    await waitFor(() => expect(whereAmI()).toBe('/'))
  })

  it('shows a generic message when the server fails without details', async () => {
    server.use(http.post(`${API_URL}/auth/register`, () => new HttpResponse('oops', { status: 500 })))
    const { user } = renderApp('/register')
    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong (500)')
  })
})