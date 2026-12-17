import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { updateMe } from '../api/account'
import { ErrorMessage, PageHead } from '../components/ui/Feedback'
import { useAuth } from '../context/AuthContext'

export const route = {
  path: '/account',
  access: 'user',
  nav: { label: 'Account', icon: 'badge', order: 90, for: ['customer', 'provider', 'admin'] },
}

const ROLE_LABEL = { customer: 'Customer', provider: 'Service provider', admin: 'Admin' }

export default function Account() {
  const { user, refresh, logout } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ full_name: user.full_name, phone: user.phone ?? '' })
  const [error, setError] = useState(null)
  const [saved, setSaved] = useState(false)

  const save = async (e) => {
    e.preventDefault()
    setError(null)
    setSaved(false)
    try {
      await updateMe({ full_name: form.full_name, ...(form.phone ? { phone: form.phone } : {}) })
      await refresh()
      setSaved(true)
    } catch (err) {
      setError(err)
    }
  }

  return (
    <>
      <PageHead eyebrow={ROLE_LABEL[user.role]} title="Your account" />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={save} className="card space-y-4 p-5" aria-label="Your details">
          <div>
            <label htmlFor="full_name" className="label">Full name</label>
            <input id="full_name" className="field" required minLength={2} value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          </div>
          <div>
            <label htmlFor="phone" className="label">Phone number</label>
            <input id="phone" className="field" inputMode="tel" placeholder="+254 7…" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <p className="mt-1 font-mono text-xs text-ink-mute">Shared with a provider only when you book them</p>
          </div>
          <div>
            <span className="label">Email</span>
            <p className="font-mono text-sm">{user.email}{user.auth_provider === 'google' && ' · signed in with Google'}</p>
          </div>
          <ErrorMessage error={error} />
          <div className="flex items-center gap-3">
            <button type="submit" className="btn-primary">Save changes</button>
            {saved && <span role="status" className="text-sm font-bold text-ok">Saved</span>}
          </div>
        </form>

        <aside className="space-y-4">
          {user.role === 'customer' && (
            <div className="card space-y-2 p-5">
              <h2 className="text-lg">Do you fix things for a living?</h2>
              <p className="text-sm text-ink-soft">Set up a provider profile and start getting jobs from people near you.</p>
              <Link to="/my-services" className="btn-accent">Offer your services</Link>
            </div>
          )}
          <button
            type="button"
            className="btn-line w-full"
            onClick={() => {
              logout()
              navigate('/')
            }}
          >
            Log out
          </button>
        </aside>
      </div>
    </>
  )
}