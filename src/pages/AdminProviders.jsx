import { useState } from 'react'
import { getProviders, setApproval } from '../api/admin'
import { EmptyState, ErrorMessage, Loading, PageHead } from '../components/ui/Feedback'
import { useFetch } from '../hooks/useFetch'

export const route = {
  path: '/admin/providers',
  access: ['admin'],
  nav: { label: 'Approvals', icon: 'shield', order: 20, for: ['admin'] },
}

export default function AdminProviders() {
  const [tab, setTab] = useState('waiting')
  const list = useFetch(() => getProviders())
  const [error, setError] = useState(null)

  const approve = async (id, isVerified) => {
    setError(null)
    try {
      await setApproval(id, isVerified)
      list.reload()
    } catch (err) {
      setError(err)
    }
  }

  const shown = (list.data ?? []).filter((p) => p.is_verified === (tab === 'approved'))

  return (
    <>
      <PageHead eyebrow="Admin" title="Provider approvals">
        Check each new provider before customers can find them.
      </PageHead>
      <div role="tablist" className="mb-4 flex gap-1 border-b border-rule">
        {[['waiting', 'Waiting'], ['approved', 'Approved']].map(([key, label]) => (
          <button key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)}
            className={`-mb-px border-b-[3px] px-4 py-2 text-sm font-bold ${tab === key ? 'border-primary text-primary' : 'border-transparent text-ink-mute'}`}>
            {label}
          </button>
        ))}
      </div>
      <ErrorMessage error={error || list.error} />
      {list.loading ? <Loading /> : shown.length ? (
        <ul className="grid gap-3 md:grid-cols-2">
          {shown.map((p) => (
            <li key={p.id} className="card space-y-3 p-4">
              <div>
                <p className="font-display text-lg font-semibold">{p.business_name}</p>
                <p className="font-mono text-xs text-ink-mute">{p.town} · {p.years_experience} yrs</p>
                <p className="mt-1 text-sm text-ink-soft">{p.full_name} · {p.email}</p>
              </div>
              {p.is_verified ? (
                <button className="btn-line w-full" onClick={() => approve(p.id, false)} aria-label={`Remove approval for ${p.business_name}`}>Remove approval</button>
              ) : (
                <button className="btn-primary w-full" onClick={() => approve(p.id, true)} aria-label={`Approve ${p.business_name}`}>Approve</button>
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
