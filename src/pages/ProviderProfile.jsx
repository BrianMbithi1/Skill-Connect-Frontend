import { Link, useParams } from 'react-router-dom'
import { getProvider } from '../api/catalogue'
import { formatPrice, initials } from '../components/catalogue/format'
import Score from '../components/catalogue/Score'
import { EmptyState, ErrorMessage, Loading } from '../components/ui/Feedback'
import Icon from '../components/ui/Icon'
import { useFetch } from '../hooks/useFetch'
import { optional } from '../lib/plugins'

export const route = { path: '/providers/:id', access: 'public' }

const SaveButton = optional(import.meta.glob('../components/saved/SaveButton.jsx', { eager: true }))
const ProviderReviews = optional(import.meta.glob('../components/reviews/ProviderReviews.jsx', { eager: true }))

export default function ProviderProfile() {
  const { id } = useParams()
  const provider = useFetch(() => getProvider(id), [id])

  if (provider.loading) return <Loading />
  if (provider.error) {
    return (
      <div className="space-y-4 py-8">
        <ErrorMessage error={provider.error} />
        <Link to="/services" className="btn-line">Browse services</Link>
      </div>
    )
  }

  const p = provider.data
  return (
    <div className="space-y-8">
      <header className="grid gap-4 border-b border-rule pb-6 sm:grid-cols-[auto_1fr_auto] sm:items-center">
        <span className="grid h-20 w-20 place-items-center rounded-[3px] bg-pine font-mono text-2xl font-semibold text-berry-wash">
          {initials(p.business_name)}
        </span>
        <div className="space-y-1">
          <p className="eyebrow">{p.town} · {p.years_experience} years</p>
          <h1 className="text-3xl sm:text-4xl">{p.business_name}</h1>
          <div className="flex flex-wrap items-center gap-3">
            {p.is_verified && <span className="tag-ok"><Icon name="seal" className="h-3.5 w-3.5" />Approved</span>}
            <Score avg={p.rating_avg} count={p.rating_count} size="lg" />
          </div>
        </div>
        {SaveButton && <SaveButton providerId={p.id} label={p.business_name} />}
      </header>

      {(p.bio || p.full_name) && (
        <section className="max-w-2xl space-y-1">
          <h2 className="text-lg">About</h2>
          {p.bio && <p className="text-ink-soft">{p.bio}</p>}
          {p.full_name && <p className="font-mono text-xs text-ink-mute">Run by {p.full_name}</p>}
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-lg">Services</h2>
        {p.services.length ? (
          <ul className="divide-y divide-rule rounded-[3px] border border-rule bg-card">
            {p.services.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-bold">{s.name}</p>
                  <p className="font-mono text-xs text-ink-mute">{s.category.name}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono font-semibold">{formatPrice(s.price, s.price_unit)}</span>
                  <Link to={`/book/${s.id}`} className="btn-berry" aria-label={`Book ${s.name}`}>Book</Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No services listed yet" />
        )}
      </section>

      {ProviderReviews && <ProviderReviews providerId={p.id} />}
    </div>
  )
}
