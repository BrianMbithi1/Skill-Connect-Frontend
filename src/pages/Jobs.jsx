import { useEffect, useState } from 'react'
import {
  changeStatus,
  getBookings,
  setAvailability as updateAvailability,
} from '../api/bookings'
import { getMyProfile } from '../api/myServices'
import BookingCard from '../components/bookings/BookingCard'
import {
  EmptyState,
  ErrorMessage,
  Loading,
  PageHead,
} from '../components/ui/Feedback'
import { useFetch } from '../hooks/useFetch'

export const route = {
  path: '/jobs',
  access: ['provider'],
  nav: {
    label: 'My jobs',
    icon: 'clipboard',
    order: 30,
    for: ['provider'],
  },
}

const tabs = [
  ['requests', 'New requests'],
  ['active', 'Active jobs'],
  ['completed', 'Completed'],
  ['all', 'All bookings'],
]

export default function Jobs() {
  const dashboard = useFetch(
    async () => {
      const [bookings, profile] = await Promise.all([
        getBookings('all'),
        getMyProfile(),
      ])
      return { bookings, profile }
    },
    [],
  )

  const [tab, setTab] = useState('requests')
  const [availability, setAvailability] = useState(null)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(null)

  useEffect(() => {
    if (dashboard.data?.profile) {
      setAvailability(dashboard.data.profile.is_available)
    }
  }, [dashboard.data])

  const bookings = dashboard.data?.bookings ?? []

  const filtered = bookings.filter((booking) => {
    if (tab === 'requests') return booking.status === 'pending'
    if (tab === 'active') {
      return ['accepted', 'in_progress'].includes(booking.status)
    }
    if (tab === 'completed') {
      return ['completed', 'declined', 'cancelled'].includes(booking.status)
    }
    return true
  })

  const updateBooking = async (id, status) => {
    setError(null)
    setBusy(id)

    try {
      await changeStatus(id, status)
      dashboard.reload()
    } catch (err) {
      setError(err)
    } finally {
      setBusy(null)
    }
  }

  const toggleAvailability = async () => {
    setError(null)
    setBusy('availability')

    try {
      const result = await updateAvailability(!availability)
      setAvailability(result.is_available)
      dashboard.reload()
    } catch (err) {
      setError(err)
    } finally {
      setBusy(null)
    }
  }

  return (
    <>
      <PageHead eyebrow="Provider" title="My jobs" />

      <section className="card mb-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-bold">Availability</h2>
          <p className="text-sm text-ink-soft">
            {availability === null
              ? 'Loading your availability...'
              : availability
                ? 'Customers can find and book your services.'
                : 'Your services are temporarily unavailable for new bookings.'}
          </p>
        </div>

        <button
          type="button"
          className={`btn ${availability ? 'bg-ok text-white' : 'btn-line'}`}
          onClick={toggleAvailability}
          disabled={availability === null || busy !== null}
          aria-pressed={Boolean(availability)}
        >
          {busy === 'availability'
            ? 'Updating...'
            : availability
              ? 'Available · Turn off'
              : 'Unavailable · Turn on'}
        </button>
      </section>

      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="card p-3">
          <p className="text-xs font-bold text-ink-mute">New requests</p>
          <p className="font-display text-2xl font-bold">
            {bookings.filter((b) => b.status === 'pending').length}
          </p>
        </div>

        <div className="card p-3">
          <p className="text-xs font-bold text-ink-mute">Active jobs</p>
          <p className="font-display text-2xl font-bold">
            {bookings.filter((b) => ['accepted', 'in_progress'].includes(b.status)).length}
          </p>
        </div>

        <div className="card col-span-2 p-3 sm:col-span-1">
          <p className="text-xs font-bold text-ink-mute">Completed jobs</p>
          <p className="font-display text-2xl font-bold">
            {bookings.filter((b) => b.status === 'completed').length}
          </p>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Booking categories"
        className="mb-4 flex flex-wrap gap-1 border-b border-rule"
      >
        {tabs.map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`-mb-px border-b-[3px] px-3 py-2 text-sm font-bold ${
              tab === key
                ? 'border-pine text-pine'
                : 'border-transparent text-ink-mute'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <ErrorMessage error={error || dashboard.error} />

      {dashboard.loading ? (
        <Loading />
      ) : filtered.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              viewer="provider"
            >
              {booking.next_steps.includes('accepted') && (
                <button
                  type="button"
                  className="btn w-full"
                  disabled={busy !== null}
                  onClick={() => updateBooking(booking.id, 'accepted')}
                >
                  {busy === booking.id ? 'Updating...' : 'Accept request'}
                </button>
              )}

              {booking.next_steps.includes('declined') && (
                <button
                  type="button"
                  className="btn-line w-full"
                  disabled={busy !== null}
                  onClick={() => updateBooking(booking.id, 'declined')}
                >
                  Decline request
                </button>
              )}

              {booking.next_steps.includes('in_progress') && (
                <button
                  type="button"
                  className="btn w-full"
                  disabled={busy !== null}
                  onClick={() => updateBooking(booking.id, 'in_progress')}
                >
                  Start job
                </button>
              )}

              {booking.next_steps.includes('completed') && (
                <button
                  type="button"
                  className="btn w-full"
                  disabled={busy !== null}
                  onClick={() => updateBooking(booking.id, 'completed')}
                >
                  Mark as completed
                </button>
              )}
            </BookingCard>
          ))}
        </div>
      ) : (
        <EmptyState
          title={
            tab === 'requests'
              ? 'No new requests'
              : tab === 'active'
                ? 'No active jobs'
                : tab === 'completed'
                  ? 'No completed jobs yet'
                  : 'No bookings yet'
          }
        >
          <p className="text-sm text-ink-soft">
            New customer bookings will appear here.
          </p>
        </EmptyState>
      )}
    </>
  )
}
