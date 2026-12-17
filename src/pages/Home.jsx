import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getCategories, getProviders } from '../api/catalogue'
import ProviderCard from '../components/catalogue/ProviderCard'
import { ErrorMessage, Loading } from '../components/ui/Feedback'
import Icon from '../components/ui/Icon'
import { useFetch } from '../hooks/useFetch'

export const route = {
  path: '/',
  access: 'public',
  nav: { label: 'Home', icon: 'grid', order: 10, for: ['guest', 'customer', 'provider', 'admin'] },
}

const STEPS = [
  ['Find', 'Search by trade, area and price, and compare ratings.'],
  ['Book', 'Say how urgent it is and where you are.'],
  ['Rate', 'When the job is done, score it to help others.'],
]

export default function Home() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const categories = useFetch(() => getCategories())
  const top = useFetch(() => getProviders({ limit: 4 }))

  return (
    <div className="space-y-10">
      <section className="grid gap-6 border-b border-rule pb-8 md:grid-cols-[1.3fr_1fr] md:items-end">
        <div className="space-y-4">
          <p className="eyebrow">Nairobi · mechanics, plumbers, electricians</p>
          <h1 className="text-4xl leading-[1.05] sm:text-5xl">
            Something broken? <span className="text-primary">Get it fixed today.</span>
          </h1>
          <form
            role="search"
            className="flex max-w-xl gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              navigate(q.trim() ? `/services?q=${encodeURIComponent(q.trim())}` : '/services')
            }}
          >
            <label htmlFor="home-q" className="sr-only">What do you need fixed?</label>
            <input id="home-q" className="field" placeholder='Try "blocked drain" or "flat tyre"' value={q} onChange={(e) => setQ(e.target.value)} />
            <button type="submit" className="btn-primary"><Icon name="search" className="h-4 w-4" />Search</button>
          </form>
        </div>
        <Link to="/services/mechanic" className="flex items-center gap-4 rounded-[3px] border border-accent/30 bg-accent-wash p-4 text-accent-deep hover:border-accent">
          <Icon name="siren" className="h-9 w-9" />
          <span>
            <span className="block font-display text-lg font-semibold">Stuck on the road?</span>
            <span className="text-sm">Mechanics who'll come to you now</span>
          </span>
          <Icon name="arrow" className="ml-auto h-5 w-5" />
        </Link>
      </section>

      <section aria-labelledby="trades" className="space-y-3">
        <h2 id="trades" className="text-xl">Choose a trade</h2>
        <ErrorMessage error={categories.error} />
        {categories.loading ? <Loading /> : (
          <div className="grid gap-3 sm:grid-cols-3">
            {categories.data?.map((c) => (
              <Link key={c.id} to={`/services/${c.slug}`} className="card group flex items-center gap-4 p-4 hover:border-primary">
                <span className="grid h-14 w-14 place-items-center rounded-[3px] bg-primary-wash text-primary group-hover:bg-primary group-hover:text-white">
                  <Icon name={c.icon} className="h-8 w-8" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold">{c.name}</span>
                  <span className="font-mono text-xs text-ink-mute">{c.service_count} services</span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="top" className="space-y-3">
        <h2 id="top" className="text-xl">Highly rated</h2>
        <ErrorMessage error={top.error} />
        {top.loading ? <Loading /> : (
          <div className="grid gap-3 md:grid-cols-2">
            {top.data?.map((p) => <ProviderCard key={p.id} provider={p} />)}
          </div>
        )}
      </section>

      <section aria-labelledby="how" className="space-y-3">
        <h2 id="how" className="text-xl">How it works</h2>
        <ol className="grid gap-px overflow-hidden rounded-[3px] border border-rule bg-rule sm:grid-cols-3">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="bg-card p-4">
              <span className="font-mono text-xs text-accent-deep">0{i + 1}</span>
              <p className="font-display text-lg font-semibold">{title}</p>
              <p className="text-sm text-ink-soft">{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}