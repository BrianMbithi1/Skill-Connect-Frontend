import { screen, within, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/utils'

const card = (id) => screen.getByText(`#${id}`).closest('article')

describe('provider jobs dashboard', () => {
  it('shows the provider requests with emergencies first', async () => {
    renderApp('/jobs', { as: 2 })

    await screen.findByText('#5')

    const ids = screen.getAllByText(/^#\d+$/).map((el) => el.textContent)

    expect(ids).toEqual(['#5', '#1'])
    expect(within(card(5)).getByText('Emergency')).toBeInTheDocument()
    expect(within(card(1)).getByText('Waiting for reply')).toBeInTheDocument()
  })

  it('accepts, starts and completes a job', async () => {
    const { user } = renderApp('/jobs', { as: 2 })

    await screen.findByText('#5')

    await user.click(
      within(card(5)).getByRole('button', { name: 'Accept request' }),
    )

    await user.click(screen.getByRole('tab', { name: 'Active jobs' }))

    await user.click(
      await within(card(5)).findByRole('button', { name: 'Start job' }),
    )

    await user.click(
      await within(card(5)).findByRole('button', {
        name: 'Mark as completed',
      }),
    )

    await user.click(screen.getByRole('tab', { name: 'Completed' }))

    expect(
      await within(card(5)).findByText('Completed'),
    ).toBeInTheDocument()
  })

  it('allows the provider to decline a request', async () => {
    const { user } = renderApp('/jobs', { as: 2 })

    await screen.findByText('#1')

    await user.click(
      within(card(1)).getByRole('button', { name: 'Decline request' }),
    )

    await waitFor(() => {
      expect(screen.queryByText('#1')).not.toBeInTheDocument()
    })

    expect(screen.getByText('#5')).toBeInTheDocument()
  })

  it('allows the provider to switch availability off and on', async () => {
    const { user } = renderApp('/jobs', { as: 2 })

    const turnOff = await screen.findByRole('button', {
      name: 'Available · Turn off',
    })

    await user.click(turnOff)

    const turnOn = await screen.findByRole('button', {
      name: 'Unavailable · Turn on',
    })

    expect(turnOn).toBeInTheDocument()

    await user.click(turnOn)

    expect(
      await screen.findByRole('button', { name: 'Available · Turn off' }),
    ).toBeInTheDocument()
  })

  it('filters completed bookings and all bookings', async () => {
    const { user } = renderApp('/jobs', { as: 2 })

    await screen.findByText('#5')

    await user.click(screen.getByRole('tab', { name: 'Completed' }))

    expect(await screen.findByText('#4')).toBeInTheDocument()
    expect(screen.getByText('#6')).toBeInTheDocument()
    expect(screen.queryByText('#5')).not.toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: 'All bookings' }))

    expect(await screen.findByText('#5')).toBeInTheDocument()
    expect(screen.getByText('#1')).toBeInTheDocument()
  })
})
