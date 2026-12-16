import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Provider } from '../../context/AuthContext'
import { TOKEN_KEY } from '../../lib/config'
import { renderApp, whereAmI } from '../../test/utils'
import RequireAccess from './RequireAccess'

describe('page protection (F5)', () => {
  it('sends logged-out visitors to log in, then back to where they were', async () => {
    const { user } = renderApp('/account')
    expect(await screen.findByRole('heading', { name: 'Log in' })).toBeInTheDocument()
    await user.type(screen.getByLabelText('Email'), 'brian@example.com')
    await user.type(screen.getByLabelText('Password'), 'password123')
    await user.click(screen.getByRole('button', { name: 'Log in' }))
    expect(await screen.findByRole('heading', { name: 'Your account' })).toBeInTheDocument()
  })

  it('explains when a page is for another role', async () => {
    localStorage.setItem(TOKEN_KEY, 'mock-token-1') // Brian, a customer
    render(
      <MemoryRouter>
        <Provider>
          <RequireAccess access={['admin', 'provider']}>Secret</RequireAccess>
        </Provider>
      </MemoryRouter>,
    )
    expect(await screen.findByRole('heading', { name: 'This page is for admins or service providers.' })).toBeInTheDocument()
    expect(screen.queryByText('Secret')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Go to my home page' })).toHaveAttribute('href', '/')
  })

  it('lets the right role in', async () => {
    localStorage.setItem(TOKEN_KEY, 'mock-token-6') // admin
    render(
      <MemoryRouter>
        <Provider>
          <RequireAccess access={['admin']}>Secret</RequireAccess>
        </Provider>
      </MemoryRouter>,
    )
    expect(await screen.findByText('Secret')).toBeInTheDocument()
  })

  it('sends logged-in people away from the log-in page', async () => {
    renderApp('/login', { as: 2 })
    await waitFor(() => expect(whereAmI()).toBe('/jobs'))
  })

  it('forgets a token that no longer works', async () => {
    localStorage.setItem(TOKEN_KEY, 'mock-token-999')
    renderApp('/account')
    expect(await screen.findByRole('heading', { name: 'Log in' })).toBeInTheDocument()
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull()
  })
})