import { screen, waitFor, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/utils'

// Juma (user 2) has two new requests: #5 (an emergency) and #1.
const findCard = async (id) => (await screen.findByText(`#${id}`)).closest('article')

describe('provider jobs', () => {
  it('shows new requests with emergencies first', async () => {
    renderApp('/jobs', { as: 2 })
    expect(within(await findCard(5)).getByText('Emergency')).toBeInTheDocument()
    expect(screen.getAllByText(/^#\d+$/).map((el) => el.textContent)).toEqual(['#5', '#1'])
  })

  it('accepts, starts and completes a job', async () => {
    const { user } = renderApp('/jobs', { as: 2 })
    await user.click(within(await findCard(5)).getByRole('button', { name: 'Accept request' }))
    await user.click(screen.getByRole('tab', { name: 'Active jobs' }))
    await user.click(await within(await findCard(5)).findByRole('button', { name: 'Start job' }))
    await user.click(await within(await findCard(5)).findByRole('button', { name: 'Mark as completed' }))
    await user.click(screen.getByRole('tab', { name: 'Completed' }))
    expect(await within(await findCard(5)).findByText('Completed')).toBeInTheDocument()
  })

  it('declines a request', async () => {
    const { user } = renderApp('/jobs', { as: 2 })
    await user.click(within(await findCard(1)).getByRole('button', { name: 'Decline request' }))
    await waitFor(() => expect(screen.queryByText('#1')).not.toBeInTheDocument())
  })
})
