import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { createBooking } from '../api/bookings'
import { getService } from '../api/catalogue'
import { formatPrice } from '../components/catalogue/format'
import { ErrorMessage, Loading, PageHead } from '../components/ui/Feedback'
import Icon from '../components/ui/Icon'
import { useFetch } from '../hooks/useFetch'

export const route = { path: '/book/:serviceId', access: ['customer'] }

const URGENCY = [
  ['emergency', 'Emergency', 'Right now', 'siren'],
  ['today', 'Today', 'In the next few hours', 'clock'],
  ['scheduled', 'Pick a time', 'Choose a date', 'clipboard'],
]

export default function BookService() {
  const { serviceId } = useParams()
  const navigate = useNavigate()
  const service = useFetch(() => getService(serviceId), [serviceId])
  const [form, setForm] = useState({ urgency: 'today', scheduled_for: '', address: '', notes: '' })
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  if (service.loading) return <Loading />
  if (service.error) {
    return (
      <div className="space-y-4 py-8">
        <ErrorMessage error={service.error} />
        <Link to="/services" className="btn-line">Find another service</Link>
      </div>
    )
  }
  const s = service.data

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      const booking = await createBooking({
        service_id: s.id,
        urgency: form.urgency,
        scheduled_for: form.urgency === 'scheduled' && form.scheduled_for ? new Date(form.scheduled_for).toISOString() : null,
        address: form.address,
        notes: form.notes || null,
      })
      navigate('/bookings', { state: { justBooked: booking.id } })
    } catch (err) {
      setError(err)
      setBusy(false)
    }
  }

  return (
    <>
      <PageHead eyebrow="New booking" title={s.name} />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <form onSubmit={submit} className="space-y-5" aria-label="Booking details">
          <fieldset>
            <legend className="label">How urgent is it?</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {URGENCY.map(([value, title, hint, icon]) => {
                const on = form.urgency === value
                const red = value === 'emergency'
                return (
                  <label
                    key={value}
                    className={`flex cursor-pointer gap-3 rounded-[3px] border p-3 ${on ? (red ? 'border-accent bg-accent-wash' : 'border-primary bg-primary-wash') : 'border-rule bg-card'}`}
                  >
                    <input type="radio" name="urgency" value={value} checked={on} onChange={set('urgency')} className="sr-only" />
                    <Icon name={icon} className={`h-5 w-5 ${red ? 'text-accent-deep' : 'text-primary'}`} />
                    <span>
                      <span className="block font-bold">{title}</span>
                      <span className="text-xs text-ink-soft">{hint}</span>
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
          {form.urgency === 'scheduled' && (
            <div>
              <label htmlFor="when" className="label">Date and time</label>
              <input id="when" type="datetime-local" className="field" required value={form.scheduled_for} onChange={set('scheduled_for')} />
            </div>
          )}
          <div>
            <label htmlFor="address" className="label">Where are you?</label>
            <input id="address" className="field" required minLength={5} placeholder="Street, estate or landmark" value={form.address} onChange={set('address')} />
          </div>
          <div>
            <label htmlFor="notes" className="label">What's the problem?</label>
            <textarea id="notes" className="field" rows={3} placeholder="e.g. The kitchen sink is completely blocked" value={form.notes} onChange={set('notes')} />
          </div>
          <ErrorMessage error={error} />
          <button type="submit" className="btn-accent w-full sm:w-auto" disabled={busy}>{busy ? 'Sending…' : 'Send booking request'}</button>
        </form>

        <aside className="card h-fit space-y-3 p-5">
          <p className="eyebrow">Summary</p>
          <p className="font-display text-lg font-semibold">{s.name}</p>
          <p className="text-sm">
            <Link to={`/providers/${s.provider.id}`} className="font-bold text-primary hover:underline">{s.provider.business_name}</Link>
            <span className="font-mono text-xs text-ink-mute"> · {s.provider.town}</span>
          </p>
          <p className="flex items-baseline justify-between border-t border-rule pt-3">
            <span className="text-sm text-ink-soft">Price</span>
            <span className="font-mono text-lg font-semibold">{formatPrice(s.price, s.price_unit)}</span>
          </p>
          <p className="text-xs text-ink-mute">You pay the provider when the job is done.</p>
        </aside>
      </div>
    </>
  )
}
