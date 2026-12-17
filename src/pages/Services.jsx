import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getCategories, searchServices } from '../api/catalogue'
import ServiceCard from '../components/catalogue/ServiceCard'
import { EmptyState, ErrorMessage, Loading, PageHead } from '../components/ui/Feedback'
import Icon from '../components/ui/Icon'
import { useFetch } from '../hooks/useFetch'

export const route = {
  path: ['/services', '/services/:category'],
  access: 'public',
  nav: { label: 'Find help', icon: 'search', order: 20, for: ['guest', 'customer'] },
}

const SORTS = [
  ['rating', 'Best rated'],
  ['price_low', 'Lowest price'],
  ['price_high', 'Highest price'],
  ['newest', 'Newest'],
]

export default function Services() {
  const { category = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const f = {
    q: params.get('q') ?? '',
    town: params.get('town') ?? '',
    max_price: params.get('max_price') ?? '',
    sort: params.get('sort') ?? 'rating',
  }
  const categories = useFetch(() => getCategories())
  const results = useFetch(() => searchServices({ category, ...f }), [category, f.q, f.town, f.max_price, f.sort])

  const setFilter = (key) => (e) => {
    const next = new URLSearchParams(params)
    if (e.target.value) next.set(key, e.target.value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const current = categories.data?.find((c) => c.slug === category)
  const keep = params.toString() ? `?${params}` : ''

  return (
    <>
      <PageHead eyebrow={current ? `Trade · ${current.name}` : 'All trades'} title={current ? `${current.name} services` : 'All services'} />

      <nav aria-label="Trades" className="mb-5 flex flex-wrap gap-2">
        {[{ slug: '', name: 'All', icon: 'grid' }, ...(categories.data ?? [])].map((c) => {
          const on = c.slug === category
          return (
            <Link
              key={c.slug || 'all'}
              to={`/services${c.slug ? `/${c.slug}` : ''}${keep}`}
              aria-current={on ? 'page' : undefined}
              className={`inline-flex items-center gap-2 rounded-[3px] border px-3 py-1.5 text-sm font-bold ${on ? 'border-primary bg-primary text-white' : 'border-rule bg-card text-ink-soft hover:border-primary'}`}
            >
              <Icon name={c.icon} className="h-4 w-4" />
              {c.name}
            </Link>
          )
        })}
      </nav>

      <div className="grid gap-6 lg:grid-cols-[230px_1fr]">
        <aside aria-label="Filters" className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <label htmlFor="f-q" className="label">Keyword</label>
            <input id="f-q" className="field" placeholder="e.g. drain" value={f.q} onChange={setFilter('q')} />
          </div>
          <div>
            <label htmlFor="f-town" className="label">Area</label>
            <input id="f-town" className="field" placeholder="e.g. Westlands" value={f.town} onChange={setFilter('town')} />
          </div>
          <div>
            <label htmlFor="f-max" className="label">Max price (KES)</label>
            <input id="f-max" className="field" type="number" min="0" step="100" value={f.max_price} onChange={setFilter('max_price')} />
          </div>
          <div>
            <label htmlFor="f-sort" className="label">Sort</label>
            <select id="f-sort" className="field" value={f.sort} onChange={setFilter('sort')}>
              {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
        </aside>

        <section aria-label="Results" className="space-y-3">
          <ErrorMessage error={results.error} />
          {results.loading ? <Loading /> : results.data?.length ? (
            <>
              <p className="font-mono text-xs text-ink-mute">{results.data.length} found</p>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {results.data.map((s) => <ServiceCard key={s.id} service={s} />)}
              </div>
            </>
          ) : !results.error && (
            <EmptyState title="No services match">Try another keyword, area or a higher price.</EmptyState>
          )}
        </section>
      </div>
    </>
  )
}