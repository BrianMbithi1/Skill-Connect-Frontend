import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { db } from '../mocks/data'
import { renderApp } from '../test/utils'

describe('book a service', () => {
  it('books an emergency and lands on My bookings', async () => {
    const { user } = renderApp('/book/4', { as: 7 })
    expect(await screen.findByRole('heading', { name: 'Jump start' })).toBeInTheDocument()
    expect(screen.getByText('KES 1,000')).toBeInTheDocument()
    await user.click(screen.getByText('Emergency'))
    await user.type(screen.getByLabelText('Where are you?'), 'Mombasa Rd, near Panari')
    await user.type(screen.getByLabelText("What's the problem?"), 'Battery is dead')
    await user.click(screen.getByRole('button', { name: 'Send booking request' }))
    expect(await screen.findByRole('heading', { name: 'My bookings' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Booking sent')
    expect(db.bookings.at(-1)).toMatchObject({ customer_id: 7, service_id: 4, urgency: 'emergency', status: 'pending' })
  })
})
