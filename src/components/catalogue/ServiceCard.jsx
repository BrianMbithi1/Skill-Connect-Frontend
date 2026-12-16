import { Link } from 'react-router-dom'
import { optional } from '../../lib/plugins'
import { formatPrice } from './format'
import Score from './Score'

const SaveButton = optional(import.meta.glob('../saved/SaveButton.jsx', { eager: true }))

export default function ServiceCard({ service }) {
  const { provider } = service
  return (
    <article className="card flex flex-col">
      <div className="flex items-start justify-between gap-2 px-4 pt-4">
        <span className="tag-info">{service.category.name}</span>
        {SaveButton && <SaveButton serviceId={service.id} label={service.name} />}
      </div>
      <div className="flex flex-1 flex-col gap-2 px-4 pt-2 pb-4">
        <h3 className="text-lg leading-snug">{service.name}</h3>
        <p className="text-sm text-ink-soft">
          <Link to={`/providers/${provider.id}`} className="font-bold text-pine hover:underline">{provider.business_name}</Link>
          <span className="font-mono text-xs text-ink-mute"> · {provider.town}</span>
        </p>
        {service.description && <p className="line-clamp-2 text-sm text-ink-soft">{service.description}</p>}
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <Score avg={provider.rating_avg} count={provider.rating_count} />
          <span className="font-mono text-base font-semibold">{formatPrice(service.price, service.price_unit)}</span>
        </div>
      </div>
      <Link to={`/book/${service.id}`} className="btn-berry rounded-t-none" aria-label={`Book ${service.name} with ${provider.business_name}`}>
        Book
      </Link>
    </article>
  )
}