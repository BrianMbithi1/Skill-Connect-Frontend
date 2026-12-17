import { describe, expect, it } from 'vitest'
import { formatPrice, initials } from '../components/catalogue/format'

describe('browse services', () => {
  it('formats prices and initials', () => {
    expect(formatPrice(1500)).toBe('KES 1,500')
    expect(formatPrice(800, 'hourly')).toBe('KES 800 / hr')
    expect(initials('Juma Plumbing Works')).toBe('JP')
  })
})
