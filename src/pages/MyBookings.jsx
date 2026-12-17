import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { changeStatus, getBookings } from '../api/bookings'
import BookingCard from '../components/bookings/BookingCard'
import { EmptyState, ErrorMessage, Loading, PageHead } from '../components/ui/Feedback'
import { useFetch } from '../hooks/useFetch'
import { optional } from '../lib/plugins'

export const route = {
  path: '/bookings',
  access: ['customer'],
  nav: { label: 'Bookings', icon: 'clipboard', order: 30, for: ['customer'] },
}

const ReviewForm = optional(import.meta.glob('../components/reviews/ReviewForm.jsx', { eager: true }))

function CancelButton({ onConfirm }) {
  const [asking, setAsking] = useState(false)
  if (!asking) return <button className="btn-line w-full" onClick={() => setAsking(true)}>Cancel booking</button>
  return (
    <div className="space-y-2">
      <p className="text-sm font-bold">Cancel this booking?</p>
      <div className="flex gap-2">
        <button className="btn flex-1 bg-stop text-white" onClick={onConfirm}>Yes, cancel</button>
        <button className="btn-line flex-1" onClick={() => setAsking(false)}>Keep it</button>
      </div>
    </div>
  )
}

export default function MyBookings() {
  const location = useLocation()
  const [tab, setTab] = useState('active')
  const list = useFetch(() => getBookings(tab), [tab])
  const [error, setError] = useState(null)

  const cancel = async (id) => {
    setError(null)
    try {
      await changeStatus(id, 'cancelled')
      list.reload()
    } catch (err) {
      setError(err)
    }
  }

  return (
    <>
      <PageHead eyebrow="Customer" title="My bookings" />
      {location.state?.justBooked && (
        <p role="status" className="mb-4 rounded-[3px] border-l-4 border-ok bg-ok-wash p-3 text-sm text-ok">
          <strong>Booking sent.</strong> The provider will accept or decline it soon.
        </p>
      )}
      <div role="tablist" className="mb-4 flex gap-1 border-b border-rule">
        {[['active', 'Active'], ['past', 'Past']].map(([key, label]) => (
          <button key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)}
            className={`-mb-px border-b-[3px] px-4 py-2 text-sm font-bold ${tab === key ? 'border-pine text-pine' : 'border-transparent text-ink-mute'}`}>
            {label}
          </button>
        ))}
      </div>
      <ErrorMessage error={error || list.error} />
      {list.loading ? <Loading /> : list.data?.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.data.map((b) => (
            <BookingCard key={b.id} booking={b} viewer="customer">
              {b.next_steps.includes('cancelled') && <CancelButton onConfirm={() => cancel(b.id)} />}
              {b.status === 'completed' && (b.reviewed ? <span className="tag-ok">Reviewed</span> : ReviewForm && <ReviewForm booking={b} onDone={list.reload} />)}
            </BookingCard>
          ))}
        </div>
      ) : (
        <EmptyState title={tab === 'active' ? 'No active bookings' : 'No past bookings'}>
          <Link to="/services" className="font-bold text-pine underline">Find a service</Link>
        </EmptyState>
      )}
    </>
  )
}
