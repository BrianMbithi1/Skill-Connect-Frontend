import { useState } from 'react'
import { changeStatus, getBookings, setAvailability } from '../api/bookings'
import { getMyProfile } from '../api/myServices'
import BookingCard from '../components/bookings/BookingCard'
import { EmptyState, ErrorMessage, Loading, PageHead } from '../components/ui/Feedback'
import { useFetch } from '../hooks/useFetch'

export const route = {
  path: '/jobs',
  access: ['provider'],
  nav: { label: 'My jobs', icon: 'clipboard', order: 30, for: ['provider'] },
}

const TABS = [
  ['requests', 'New requests', ['pending'], 'No new requests'],
  ['active', 'Active jobs', ['accepted', 'in_progress'], 'No active jobs'],
  ['completed', 'Completed', ['completed', 'declined', 'cancelled'], 'No completed jobs yet'],
  ['all', 'All bookings', null, 'No bookings yet'],
]

const ACTIONS = {
  accepted: 'Accept request',
  declined: 'Decline request',
  in_progress: 'Start job',
  completed: 'Mark as completed',
}

export default function Jobs() {
  const bookings = useFetch(() => getBookings('all'))
  const profile = useFetch(() => getMyProfile())
  const [tab, setTab] = useState('requests')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  const all = bookings.data ?? []
  const count = (statuses) => all.filter((b) => statuses.includes(b.status)).length
  const [, , statuses, emptyTitle] = TABS.find(([key]) => key === tab)
  const shown = statuses ? all.filter((b) => statuses.includes(b.status)) : all
  const available = profile.data?.is_available

  const run = async (action) => {
    setError(null)
    setBusy(true)
    try {
      await action()
    } catch (err) {
      setError(err)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageHead eyebrow="Provider" title="My jobs" />

      <section className="card mb-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-bold">Availability</h2>
          <p className="text-sm text-ink-soft">
            {available === undefined ? 'Loading…' : available ? 'Customers can find and book your services.' : 'You are not taking new bookings right now.'}
          </p>
        </div>
        <button
          type="button"
          className={`btn ${available ? 'bg-ok text-white' : 'btn-line'}`}
          onClick={() => run(async () => { await setAvailability(!available); profile.reload() })}
          disabled={available === undefined || busy}
          aria-pressed={Boolean(available)}
        >
          {available ? 'Available · Turn off' : 'Unavailable · Turn on'}
        </button>
      </section>

      <div className="mb-4 grid grid-cols-3 gap-3">
        {[['New requests', ['pending']], ['Active jobs', ['accepted', 'in_progress']], ['Completed jobs', ['completed']]].map(([label, s]) => (
          <div key={label} className="card p-3">
            <p className="text-xs font-bold text-ink-mute">{label}</p>
            <p className="font-display text-2xl font-bold">{count(s)}</p>
          </div>
        ))}
      </div>

      <div role="tablist" className="mb-4 flex flex-wrap gap-1 border-b border-rule">
        {TABS.map(([key, label]) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)}
            className={`-mb-px border-b-[3px] px-3 py-2 text-sm font-bold ${tab === key ? 'border-primary text-primary' : 'border-transparent text-ink-mute'}`}>
            {label}
          </button>
        ))}
      </div>

      <ErrorMessage error={error || bookings.error} />
      {bookings.loading ? <Loading /> : shown.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((b) => (
            <BookingCard key={b.id} booking={b} viewer="provider">
              {b.next_steps.map((step) => (
                <button key={step} type="button" disabled={busy}
                  className={`${step === 'declined' ? 'btn-line' : 'btn-primary'} w-full`}
                  onClick={() => run(async () => { await changeStatus(b.id, step); bookings.reload() })}>
                  {ACTIONS[step]}
                </button>
              ))}
            </BookingCard>
          ))}
        </div>
      ) : (
        <EmptyState title={emptyTitle}>New customer bookings will show up here.</EmptyState>
      )}
    </>
  )
}
