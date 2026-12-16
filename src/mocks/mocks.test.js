// ISSUE F3 · Fake API for testing · OWNER Rodha
import { describe, expect, it } from 'vitest'
import { db, resetDb } from './data'
import { handlers } from './handlers'
import { isBookable, nextId, profileOf } from './util'

describe('fake API (F3)', () => {
  it('has unique ids and a reset', () => {
    for (const rows of Object.values(db)) {
      expect(new Set(rows.map((r) => r.id)).size).toBe(rows.length)
    }
    db.users.push({ id: 99 })
    resetDb()
    expect(db.users.find((u) => u.id === 99)).toBeUndefined()
  })

  it('collects every handler file and follows the backend rules', () => {
    expect(Array.isArray(handlers)).toBe(true)
    expect(nextId(db.services)).toBe(10)
    expect(profileOf(db.users[1]).business_name).toBe('Juma Plumbing Works')
    expect(isBookable(db.services[0])).toBe(true)
    expect(isBookable(db.services[2])).toBe(false) // switched off
    expect(isBookable(db.services[8])).toBe(false) // provider not approved
  })
})
