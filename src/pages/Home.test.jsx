import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/utils'

describe('home', () => {
  it('shows the three trades with their service counts', async () => {
    renderApp('/')
    const trades = (await screen.findByRole('heading', { name: 'Choose a trade' })).closest('section')
    const plumbing = await within(trades).findByRole('link', { name: /plumbing/i })
    expect(plumbing).toHaveTextContent('2 services') // one switched off
    expect(plumbing).toHaveAttribute('href', '/services/plumbing')
    expect(within(trades).getByRole('link', { name: /mechanic/i })).toHaveTextContent('3 services') // Kamau not approved
  })
})
