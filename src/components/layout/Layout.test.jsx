import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { navFor } from '../../lib/plugins'
import { renderApp } from '../../test/utils'

const tabs = () => within(screen.getByRole('navigation', { name: 'Tabs' })).queryAllByRole('link').map((l) => l.textContent)

describe('layout', () => {
  it('guests see the guest menu', () => {
    renderApp('/no-page')
    expect(tabs()).toEqual(navFor('guest').map((n) => n.label))
  })
})
