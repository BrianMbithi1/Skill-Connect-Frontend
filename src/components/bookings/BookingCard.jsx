import { formatPrice } from '../catalogue/format'
import Icon from '../ui/Icon'

export const STATUS = {
  pending: ['tag-wait', 'Waiting for reply'],
  accepted: ['tag-info', 'Accepted'],
  in_progress: ['tag-info', 'In progress'],
  completed: ['tag-ok', 'Completed'],
  declined: ['tag-stop', 'Declined'],
  cancelled: ['tag-mute', 'Cancelled'],
}

const URGENCY = { emergency: 'Emergency', today: 'Today', scheduled: 'Scheduled' }

export function when(b) {
  if (b.urgency === 'scheduled' && b.scheduled_for) {
    return new Date(b.scheduled_for).toLocaleString('en-KE', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
  }
  return URGENCY[b.urgency]
}

export default function BookingCard({ booking: b, viewer = 'customer', children }) {
  const [cls, label] = STATUS[b.status]
  const other = viewer === 'customer' ? b.provider.business_name : b.customer.full_name
  return (
    <article className={`card flex flex-col ${b.urgency === 'emergency' && ['pending', 'accepted'].includes(b.status) ? 'border-accent' : ''}`}>
      <div className="flex items-center justify-between gap-2 border-b border-rule px-4 py-2">
        <span className={cls}>{label}</span>
        <span className="font-mono text-xs text-ink-mute">#{b.id}</span>
      </div>
      <div className="space-y-2 p-4">
        <h3 className="text-lg leading-snug">{b.service.name}</h3>
        <p className="text-sm font-bold text-primary">{other}</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
          <dt className="text-ink-mute"><Icon name={b.urgency === 'emergency' ? 'siren' : 'clock'} className={`h-4 w-4 ${b.urgency === 'emergency' ? 'text-accent-deep' : ''}`} /></dt>
          <dd className={b.urgency === 'emergency' ? 'font-bold text-accent-deep' : ''}>{when(b)}</dd>
          <dt className="text-ink-mute"><Icon name="target" className="h-4 w-4" /></dt>
          <dd>{b.address}</dd>
          {viewer === 'provider' && b.customer.phone && b.status !== 'pending' && (
            <>
              <dt className="font-mono text-xs text-ink-mute">TEL</dt>
              <dd className="font-mono">{b.customer.phone}</dd>
            </>
          )}
        </dl>
        {b.notes && <p className="border-l-2 border-rule pl-3 text-sm text-ink-soft">“{b.notes}”</p>}
        <p className="font-mono text-sm font-semibold">{formatPrice(b.price_at_booking, b.service.price_unit)}</p>
      </div>
      {children && <div className="mt-auto space-y-3 border-t border-rule p-4">{children}</div>}
    </article>
  )
}
