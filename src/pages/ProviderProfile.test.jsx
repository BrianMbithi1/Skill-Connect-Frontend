import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/utils'

describe('provider page', () => {
  it('shows the provider and their switched-on services', async () => {
    renderApp('/providers/1')
    expect(await screen.findByRole('heading', { name: 'Juma Plumbing Works' })).toBeInTheDocument()
    expect(screen.getByText('Approved')).toBeInTheDocument()
    expect(screen.getByText('Run by Juma Mwangi')).toBeInTheDocument()
    expect(screen.getByLabelText(/rated 4.5 out of 5 from 2 reviews/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Book Unclog drain or toilet' })).toHaveAttribute('href', '/book/1')
    expect(screen.queryByText('Pipe installation')).not.toBeInTheDocument()
  })
})
