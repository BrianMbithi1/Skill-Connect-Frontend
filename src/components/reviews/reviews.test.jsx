
import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { API_URL } from '../../lib/config'
import { db } from '../../mocks/data'
import { server } from '../../mocks/server'
import { renderApp } from '../../test/utils'

async function openReview(user) {
  await user.click(await screen.findByRole('tab', { name: 'Past' }))
  const card = (await screen.findByText('#3')).closest('article')
  await user.click(within(card).getByRole('button', { name: 'Rate this job' }))
  return card
}

describe('reviews (F11)', () => {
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

  it('asks for a score first, and shows API errors', async () => {
    server.use(http.post(`${API_URL}/bookings/:id/review`, () => HttpResponse.json({ detail: "You've already reviewed this job" }, { status: 409 })))
    const { user } = renderApp('/bookings', { as: 1 })
    const card = await openReview(user)
    await user.click(within(card).getByRole('button', { name: 'Send review' }))
    expect(within(card).getByRole('alert')).toHaveTextContent('Choose a score')
    await user.click(within(card).getByLabelText('5 – Excellent'))
    await user.click(within(card).getByRole('button', { name: 'Send review' }))
    expect(await within(card).findByRole('alert')).toHaveTextContent('already reviewed')
  })

  it('shows reviews on the provider page', async () => {
    renderApp('/providers/1')
    const section = (await screen.findByRole('heading', { name: 'Reviews' })).closest('section')
    expect(await within(section).findByText('5/5')).toBeInTheDocument()
    expect(within(section).getByText(/Came within 30 minutes/)).toBeInTheDocument()
  })

  it('a provider with no reviews', async () => {
    renderApp('/providers/3')
    expect(await screen.findByText('No reviews yet')).toBeInTheDocument()
  })
})
