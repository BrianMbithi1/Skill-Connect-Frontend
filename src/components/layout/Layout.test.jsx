// ISSUE F2 · Colours, layout and shared pieces · OWNER Godwin
import { render, screen, waitFor, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { navFor } from '../../lib/plugins'
import { renderApp } from '../../test/utils'
import { EmptyState, ErrorMessage, Loading, PageHead } from '../ui/Feedback'
import Icon, { ICON_NAMES } from '../ui/Icon'

const tabs = () => within(screen.getByRole('navigation', { name: 'Tabs' })).queryAllByRole('link').map((l) => l.textContent)

describe('layout (F2)', () => {
  // The tabs come from whichever pages exist, so these checks work as pages are added.
  it('guests see the guest menu', () => {
    renderApp('/no-page')
    expect(tabs()).toEqual(navFor('guest').map((n) => n.label))
  })

  // Needs Stephen's login (F4) and Rodha's fake API (F3); skipped until both exist.
  const auth = Object.values(import.meta.glob('../../context/AuthContext.jsx', { eager: true }))[0]
  const mockApi = Object.values(import.meta.glob('../../mocks/server.js', { eager: true }))[0]
  const ready = Boolean(auth?.useAuth && mockApi?.server)
  it.skipIf(!ready).each([
    [1, 'customer'],
    [2, 'provider'],
    [6, 'admin'],
  ])('user %i sees the %s menu', async (id, role) => {
    renderApp('/no-page', { as: id })
    const expected = navFor(role).map((n) => n.label)
    await waitFor(() => expect(tabs()).toEqual(expected))
  })

  it('shared pieces render', () => {
    render(
      <>
        <PageHead eyebrow="E" title="T">Intro</PageHead>
        <Loading />
        <ErrorMessage error={new Error('Broke')} />
        <ErrorMessage error={null} />
        <EmptyState title="Nothing">Add one</EmptyState>
        {ICON_NAMES.map((n) => <Icon key={n} name={n} />)}
        <Icon name="unknown" title="Fallback" />
      </>,
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Broke')
    expect(screen.getByRole('img', { name: 'Fallback' })).toBeInTheDocument()
    expect(screen.getByText('Nothing')).toBeInTheDocument()
  })
})
