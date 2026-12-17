import { useState } from 'react'
import { getProvidersByStatus, setApproval } from '../api/admin'
import { EmptyState, ErrorMessage, Loading, PageHead } from '../components/ui/Feedback'
import { useFetch } from '../hooks/useFetch'

export const route = {
  path: '/admin/providers',
  access: ['admin'],
  nav: { label: 'Approvals', icon: 'shield', order: 20, for: ['admin'] },
}

export default function AdminProviders() {
  const [tab, setTab] = useState('waiting')
  const list = useFetch(() => getProvidersByStatus(tab === 'approved'), [tab])
  const [error, setError] = useState(null)

  const decide = async (id, approved) => {
    setError(null)
    try {
      await setApproval(id, approved)
      list.reload()
    } catch (err) {
      setError(err)
    }
  }

  return (
    <>
      <PageHead eyebrow="Admin" title="Provider approvals">
        Check each new provider before customers can find them.
      </PageHead>
      <div role="tablist" className="mb-4 flex gap-1 border-b border-rule">
        {[['waiting', 'Waiting'], ['approved', 'Approved']].map(([key, label]) => (
          <button
            key={key}
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`-mb-px border-b-[3px] px-4 py-2 text-sm font-bold ${tab === key ? 'border-pine text-pine' : 'border-transparent text-ink-mute'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <ErrorMessage error={error || list.error} />
      {list.loading ? (
        <Loading />
      ) : list.data?.length ? (
        <ul className="grid gap-3 md:grid-cols-2">
          {list.data.map((p) => (
            <li key={p.id} className="card space-y-3 p-4">
              <div>
                <p className="font-display text-lg font-semibold">{p.business_name}</p>
                <p className="font-mono text-xs text-ink-mute">{p.town} · {p.years_experience} yrs · {p.service_count} services</p>
                <p className="mt-1 text-sm text-ink-soft">{p.full_name} · {p.email}</p>
              </div>
              {!p.is_verified && (
                <div className="flex gap-2">
                  <button className="btn-pine flex-1" onClick={() => decide(p.id, true)} aria-label={`Approve ${p.business_name}`}>Approve</button>
                  <button className="btn-line flex-1" onClick={() => decide(p.id, false)} aria-label={`Reject ${p.business_name}`}>Reject</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={tab === 'waiting' ? 'Nobody is waiting for approval' : 'No approved providers yet'} />
      )}
    </>
  )
}
