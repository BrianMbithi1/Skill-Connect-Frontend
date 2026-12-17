import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/utils'

// Brian (user 1) has saved Juma Plumbing Works.
describe('saving', () => {
  it('lists saved providers and removes one', async () => {
    const { user } = renderApp('/saved', { as: 1 })
    expect(await screen.findByText('Juma Plumbing Works')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Remove Juma Plumbing Works' }))
    expect(await screen.findByText('No saved providers')).toBeInTheDocument()
    await user.click(screen.getByRole('tab', { name: /services/i }))
    expect(screen.getByText('No saved services')).toBeInTheDocument()
  })
})
