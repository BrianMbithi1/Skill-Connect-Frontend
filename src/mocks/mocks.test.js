import { describe, expect, it } from 'vitest'
import { db, resetDb } from './data'

describe('fake API', () => {
  it('has unique ids and a reset', () => {
    for (const rows of Object.values(db)) {
      expect(new Set(rows.map((r) => r.id)).size).toBe(rows.length)
    }
    db.users.push({ id: 99 })
    resetDb()
    expect(db.users.find((u) => u.id === 99)).toBeUndefined()
  })
})
