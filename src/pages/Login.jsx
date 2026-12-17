import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthFrame from '../components/auth/AuthFrame'
import GoogleButton from '../components/auth/GoogleButton'
import { ErrorMessage } from '../components/ui/Feedback'
import { homeFor, useAuth } from '../context/AuthContext'

export const route = {
  path: '/login',
  access: 'guest',
  nav: { label: 'Log in', icon: 'badge', order: 90, for: ['guest'] },
}

// Login and Register both use this to log someone in and send them to the right page.
export function useAuthSubmit() {
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  const run = async (action) => {
    setError(null)
    setBusy(true)
    try {
      const user = await action()
      navigate(location.state?.from || homeFor(user), { replace: true })
    } catch (err) {
      setError(err)
      setBusy(false)
    }
  }
  return { error, setError, busy, run }
}

export default function Login() {
  const { login, googleLogin } = useAuth()
  const { error, setError, busy, run } = useAuthSubmit()
  const [form, setForm] = useState({ email: '', password: '' })

  return (
    <AuthFrame
      eyebrow="Welcome back"
      title="Log in"
      footer={<>New here? <Link to="/register" className="font-bold text-primary underline">Create an account</Link></>}
    >
      <GoogleButton onCredential={(c) => run(() => googleLogin(c))} onError={setError} />
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          run(() => login(form.email, form.password))
        }}
      >
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" type="email" className="field" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label htmlFor="password" className="label">Password</label>
          <input id="password" type="password" className="field" autoComplete="current-password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>
        <ErrorMessage error={error} />
        <button type="submit" className="btn-primary w-full" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
      </form>
    </AuthFrame>
  )
}