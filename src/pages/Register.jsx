import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthFrame from '../components/auth/AuthFrame'
import GoogleButton from '../components/auth/GoogleButton'
import { ErrorMessage } from '../components/ui/Feedback'
import { useAuth } from '../context/AuthContext'
import { useAuthSubmit } from './Login'

export const route = { path: '/register', access: 'guest' }

const ROLES = [
  ['customer', 'I need help', 'Book a mechanic, plumber or electrician'],
  ['provider', 'I offer services', 'Get jobs from people near you'],
]

export default function Register() {
  const { register, googleLogin } = useAuth()
  const { error, setError, busy, run } = useAuthSubmit()
  const [form, setForm] = useState({ full_name: '', email: '', password: '', role: 'customer' })
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  return (
    <AuthFrame
      eyebrow="Join SkillConnect"
      title="Create your account"
      footer={<>Already have an account? <Link to="/login" className="font-bold text-primary underline">Log in</Link></>}
    >
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); run(() => register(form)) }}>
        <fieldset className="grid gap-2 sm:grid-cols-2">
          <legend className="label">What brings you here?</legend>
          {ROLES.map(([value, title, hint]) => (
            <label
              key={value}
              className={`cursor-pointer rounded-[3px] border p-3 ${form.role === value ? 'border-primary bg-primary-wash' : 'border-rule bg-card'}`}
            >
              <input type="radio" name="role" value={value} checked={form.role === value} onChange={set('role')} className="sr-only" />
              <span className="block font-bold">{title}</span>
              <span className="text-xs text-ink-soft">{hint}</span>
            </label>
          ))}
        </fieldset>
        <div>
          <label htmlFor="full_name" className="label">Full name</label>
          <input id="full_name" className="field" autoComplete="name" required minLength={2} value={form.full_name} onChange={set('full_name')} />
        </div>
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" type="email" className="field" autoComplete="email" required value={form.email} onChange={set('email')} />
        </div>
        <div>
          <label htmlFor="password" className="label">Password</label>
          <input id="password" type="password" className="field" autoComplete="new-password" required minLength={8} value={form.password} onChange={set('password')} />
          <p className="mt-1 font-mono text-xs text-ink-mute">At least 8 characters</p>
        </div>
        <ErrorMessage error={error} />
        <button type="submit" className="btn-accent w-full" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
      </form>
      <GoogleButton onCredential={(c) => run(() => googleLogin(c))} onError={setError} />
    </AuthFrame>
  )
}