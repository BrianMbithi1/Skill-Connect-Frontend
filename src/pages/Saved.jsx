import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getFavourites, removeFavourite } from '../api/favourites'
import { formatPrice } from '../components/catalogue/format'
import { EmptyState, ErrorMessage, Loading, PageHead } from '../components/ui/Feedback'
import Icon from '../components/ui/Icon'
import { useFetch } from '../hooks/useFetch'

export const route = {
  path: '/saved',
  access: ['customer'],
  nav: { label: 'Saved', icon: 'bookmark', order: 40, for: ['customer'] },
}

export default function Saved() {
  const favs = useFetch(() => getFavourites())
  const [tab, setTab] = useState('provider')
  const [error, setError] = useState(null)

  const remove = async (id) => {
    setError(null)
    try {
      await removeFavourite(id)
      favs.reload()
    } catch (err) {
      setError(err)
    }
  }

  const all = favs.data ?? []
  const shown = all.filter((f) => f.kind === tab)

  return (
    <>
      <PageHead eyebrow="Customer" title="Saved" />
      <div role="tablist" className="mb-4 flex gap-1 border-b border-rule">
        {[['provider', 'Providers'], ['service', 'Services']].map(([key, label]) => (
          <button key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)}
            className={`-mb-px flex gap-2 border-b-[3px] px-4 py-2 text-sm font-bold ${tab === key ? 'border-primary text-primary' : 'border-transparent text-ink-mute'}`}>
            {label}<span className="font-mono text-xs">{all.filter((f) => f.kind === key).length}</span>
          </button>
        ))}
      </div>
      <ErrorMessage error={error || favs.error} />
      {favs.loading ? <Loading /> : shown.length ? (
        <ul className="grid gap-3 md:grid-cols-2">
          {shown.map((f) => (
            <li key={f.id} className="card flex items-center gap-3 p-4">
              <Icon name="bookmark" filled className="h-5 w-5 text-accent-deep" />
              {f.kind === 'provider' ? (
                <Link to={`/providers/${f.provider.id}`} className="min-w-0 flex-1">
                  <span className="block font-bold text-primary">{f.provider.business_name}</span>
                  <span className="font-mono text-xs text-ink-mute">{f.provider.town} · {f.provider.rating_avg.toFixed(1)}/5</span>
                </Link>
              ) : (
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">{f.service.name}</span>
                  <span className="font-mono text-xs text-ink-mute">{f.service.provider_name} · {formatPrice(f.service.price, f.service.price_unit)}</span>
                </span>
              )}
              {f.kind === 'service' && <Link to={`/book/${f.service.id}`} className="btn-accent">Book</Link>}
              <button className="btn-line" onClick={() => remove(f.id)} aria-label={`Remove ${f.provider?.business_name ?? f.service.name}`}>Remove</button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={tab === 'provider' ? 'No saved providers' : 'No saved services'}>
          Tap <strong>Save</strong> on a provider or service to keep it here.
        </EmptyState>
      )}
    </>
  )
}
