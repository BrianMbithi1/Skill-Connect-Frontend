import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { db } from '../../mocks/data'
import { renderApp } from '../../test/utils'

async function openReview(user) {
  await user.click(await screen.findByRole('tab', { name: 'Past' }))
  const card = (await screen.findByText('#3')).closest('article')
  await user.click(within(card).getByRole('button', { name: 'Rate this job' }))
  return card
}

describe('reviews', () => {
  it('rates a finished job', async () => {
    const { user } = renderApp('/bookings', { as: 1 })
    const card = await openReview(user)
    await user.click(within(card).getByLabelText('4 – Very good'))
    expect(within(card).getByText('4 / 5 · Very good')).toBeInTheDocument()
    await user.type(within(card).getByLabelText('Comment (optional)'), 'Neat wiring')
    await user.click(within(card).getByRole('button', { name: 'Send review' }))
    expect(await within((await screen.findByText('#3')).closest('article')).findByText('Reviewed')).toBeInTheDocument()
    expect(db.providers[2].rating_count).toBe(1)
  })
})
