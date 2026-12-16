import { screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { formatPrice, initials } from '../components/catalogue/format'
import { API_URL } from '../lib/config'
import { server } from '../mocks/server'
import { renderApp } from '../test/utils'

const titles = () => screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)

describe('browse services (F7)', () => {
  it('shows only bookable services in a trade, with prices and links', async () => {
    renderApp('/services/plumbing')
    expect(await screen.findByRole('heading', { name: 'Plumbing services' })).toBeInTheDocument()
    await screen.findByText('2 found')
    expect(titles()).toEqual(['Water heater repair', 'Unclog drain or toilet'])
    expect(screen.getByText('KES 800 / hr')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /book unclog drain/i })).toHaveAttribute('href', '/book/1')
    expect(screen.getAllByRole('link', { name: 'Juma Plumbing Works' })[0]).toHaveAttribute('href', '/providers/1')
  })

  it('filters by keyword, area and price', async () => {
    const { user } = renderApp('/services')
    await screen.findByText('7 found')
    await user.type(screen.getByLabelText('Keyword'), 'jump')
    await screen.findByText('1 found')
    expect(titles()).toEqual(['Jump start'])
    await user.clear(screen.getByLabelText('Keyword'))
    await user.type(screen.getByLabelText('Area'), 'kilimani')
    await screen.findByText('2 found')
    await user.clear(screen.getByLabelText('Area'))
    await user.type(screen.getByLabelText('Max price (KES)'), '800')
    await screen.findByText('3 found')
  })

  it('sorts and switches trade, keeping the other filters', async () => {
    const { user } = renderApp('/services/mechanic?sort=price_low')
    await screen.findByText('3 found')
    expect(titles()).toEqual(['Flat tyre change', 'Jump start', 'Towing within Nairobi'])
    await user.selectOptions(screen.getByLabelText('Sort'), 'price_high')
    await screen.findByText('3 found')
    expect(titles()[0]).toBe('Towing within Nairobi')
    await user.click(screen.getByRole('link', { name: 'Electrical' }))
    expect(await screen.findByRole('heading', { name: 'Electrical services' })).toBeInTheDocument()
    expect(screen.getByLabelText('Sort')).toHaveValue('price_high')
  })

  it('explains when nothing matches, and shows errors', async () => {
    renderApp('/services?q=helicopter')
    expect(await screen.findByText('No services match')).toBeInTheDocument()
  })

  it('shows API errors', async () => {
    server.use(http.get(`${API_URL}/services`, () => HttpResponse.json({ detail: 'Search is down' }, { status: 503 })))
    renderApp('/services')
    expect(await screen.findByRole('alert')).toHaveTextContent('Search is down')
  })

  it('formats prices and initials', () => {
    expect(formatPrice(1500)).toBe('KES 1,500')
    expect(formatPrice(800, 'hourly')).toBe('KES 800 / hr')
    expect(initials('Juma Plumbing Works')).toBe('JP')
    expect(initials()).toBe('')
  })
})