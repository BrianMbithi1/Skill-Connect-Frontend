import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/utils'

// In the fake data, Brian (user 1) has #1 pending, #2 accepted (emergency), #3 completed and #4 completed and reviewed.
const card = (id) => screen.getByText(`#${id}`).closest('article')

describe('my bookings', () => {
  it('lists active bookings, emergencies first', async () => {
    renderApp('/bookings', { as: 1 })
    await screen.findByText('#2')
    const ids = screen.getAllByText(/^#\d+$/).map((el) => el.textContent)
    expect(ids).toEqual(['#2', '#1'])
    expect(within(card(2)).getByText('Accepted')).toBeInTheDocument()
    expect(within(card(1)).getByText('Waiting for reply')).toBeInTheDocument()
  })

  it('cancels after confirming, or keeps it', async () => {
    const { user } = renderApp('/bookings', { as: 1 })
    await user.click(within(await screen.findByText('#1').then((el) => el.closest('article'))).getByRole('button', { name: 'Cancel booking' }))
    await user.click(screen.getByRole('button', { name: 'Keep it' }))
    await user.click(within(card(1)).getByRole('button', { name: 'Cancel booking' }))
    await user.click(screen.getByRole('button', { name: 'Yes, cancel' }))
    await screen.findByText('#2')
    expect(screen.queryByText('#1')).not.toBeInTheDocument()
  })
})
