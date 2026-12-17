import { Link } from 'react-router-dom'
import { initials } from './format'
import Score from './Score'

export default function ProviderCard({ provider }) {
  return (
    <Link to={`/providers/${provider.id}`} className="card flex items-center gap-3 p-3 hover:border-primary">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[3px] bg-primary-wash font-mono text-sm font-semibold text-primary-deep">
        {initials(provider.business_name)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-bold">{provider.business_name}</span>
        <span className="font-mono text-xs text-ink-mute">{provider.town}</span>
      </span>
      <Score avg={provider.rating_avg} count={provider.rating_count} />
    </Link>
  )
}