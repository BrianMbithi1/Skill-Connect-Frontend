import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from './utils'

describe('app setup', () => {
  it('shows the 404 page for unknown addresses', async () => {
    renderApp('/no-such-page')
    expect(await screen.findByText("We couldn't find that page.")).toBeInTheDocument()
  })
})
