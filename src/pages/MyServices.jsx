import { useEffect, useState } from 'react'
import { getCategories } from '../api/catalogue'
import { addService, getMyProfile, saveMyProfile, updateService } from '../api/myServices'
import { formatPrice } from '../components/catalogue/format'
import { ErrorMessage, Loading, PageHead } from '../components/ui/Feedback'
import Icon from '../components/ui/Icon'
import { useAuth } from '../context/AuthContext'
import { useFetch } from '../hooks/useFetch'

export const route = {
  path: '/my-services',
  access: 'user',
  nav: { label: 'My services', icon: 'toolbox', order: 30, for: ['provider'] },
}

function ProfileForm({ profile, onSaved }) {
  const [form, setForm] = useState({ business_name: '', town: '', years_experience: 0, bio: '' })
  const [error, setError] = useState(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (profile) setForm({ business_name: profile.business_name, town: profile.town, years_experience: profile.years_experience, bio: profile.bio ?? '' })
  }, [profile])

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  return (
    <form
      aria-label="Business profile"
      className="card grid gap-4 p-5 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault()
        setError(null)
        setSaved(false)
        try {
          await saveMyProfile({ ...form, years_experience: Number(form.years_experience) })
          setSaved(true)
          onSaved()
        } catch (err) {
          setError(err)
        }
      }}
    >
      <h2 className="text-lg sm:col-span-2">Business profile</h2>
      <div>
        <label htmlFor="b-name" className="label">Business name</label>
        <input id="b-name" className="field" required minLength={2} value={form.business_name} onChange={set('business_name')} />
      </div>
      <div>
        <label htmlFor="b-town" className="label">Area you work from</label>
        <input id="b-town" className="field" required minLength={2} placeholder="e.g. Westlands" value={form.town} onChange={set('town')} />
      </div>
      <div>
        <label htmlFor="b-years" className="label">Years of experience</label>
        <input id="b-years" className="field" type="number" min="0" max="60" value={form.years_experience} onChange={set('years_experience')} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="b-bio" className="label">About your work</label>
        <textarea id="b-bio" className="field" rows={3} value={form.bio} onChange={set('bio')} />
      </div>
      <div className="flex items-center gap-3 sm:col-span-2">
        <button type="submit" className="btn-primary">{profile ? 'Save profile' : 'Create profile'}</button>
        {saved && <span className="text-sm font-bold text-ok">Profile saved</span>}
      </div>
      <div className="sm:col-span-2"><ErrorMessage error={error} /></div>
    </form>
  )
}

function ServiceRow({ service, onChanged }) {
  const [price, setPrice] = useState(service.price)
  const [error, setError] = useState(null)
  const change = async (changes) => {
    setError(null)
    try {
      await updateService(service.id, changes)
      onChanged()
    } catch (err) {
      setError(err)
    }
  }

  return (
    <li className="space-y-3 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-bold">{service.name}</p>
          <p className="font-mono text-xs text-ink-mute">{service.category.name} · {formatPrice(service.price, service.price_unit)}</p>
        </div>
        <label className="flex cursor-pointer items-center gap-2 font-mono text-xs font-semibold uppercase">
          <input
            type="checkbox"
            role="switch"
            className="peer sr-only"
            checked={service.is_active}
            onChange={(e) => change({ is_active: e.target.checked })}
            aria-label={`${service.name} can be booked`}
          />
          <span className="relative h-5 w-9 rounded-[3px] bg-rule transition-colors peer-checked:bg-primary after:absolute after:top-0.5 after:left-0.5 after:h-4 after:w-4 after:rounded-[2px] after:bg-card after:transition-transform peer-checked:after:translate-x-4" />
          {service.is_active ? 'On' : 'Off'}
        </label>
      </div>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); change({ price: Number(price) }) }}>
        <label htmlFor={`price-${service.id}`} className="sr-only">New price for {service.name}</label>
        <input id={`price-${service.id}`} className="field max-w-36" type="number" min="1" value={price} onChange={(e) => setPrice(e.target.value)} />
        <button type="submit" className="btn-line">Update price</button>
      </form>
      <ErrorMessage error={error} />
    </li>
  )
}

function AddService({ categories, onAdded }) {
  const blank = { category_id: '', name: '', price: '', price_unit: 'fixed', description: '' }
  const [form, setForm] = useState(blank)
  const [error, setError] = useState(null)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  return (
    <form
      aria-label="Add a service"
      className="card grid gap-4 border-dashed p-5 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault()
        setError(null)
        try {
          await addService({ ...form, category_id: Number(form.category_id), price: Number(form.price) })
          setForm(blank)
          onAdded()
        } catch (err) {
          setError(err)
        }
      }}
    >
      <h3 className="flex items-center gap-2 text-base sm:col-span-2"><Icon name="plus" className="h-4 w-4" />Add a service</h3>
      <div>
        <label htmlFor="s-cat" className="label">Trade</label>
        <select id="s-cat" className="field" required value={form.category_id} onChange={set('category_id')}>
          <option value="">Choose…</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="s-name" className="label">Service name</label>
        <input id="s-name" className="field" required minLength={3} placeholder="e.g. Unclog drain or toilet" value={form.name} onChange={set('name')} />
      </div>
      <div>
        <label htmlFor="s-price" className="label">Price (KES)</label>
        <input id="s-price" className="field" type="number" min="1" required value={form.price} onChange={set('price')} />
      </div>
      <div>
        <label htmlFor="s-unit" className="label">Charged</label>
        <select id="s-unit" className="field" value={form.price_unit} onChange={set('price_unit')}>
          <option value="fixed">Per job</option>
          <option value="hourly">Per hour</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="s-desc" className="label">Description</label>
        <textarea id="s-desc" className="field" rows={2} value={form.description} onChange={set('description')} />
      </div>
      <button type="submit" className="btn-accent sm:col-span-2">Add service</button>
      <div className="sm:col-span-2"><ErrorMessage error={error} /></div>
    </form>
  )
}

export default function MyServices() {
  const { refresh } = useAuth()
  // A 404 here just means they haven't made a profile yet.
  const me = useFetch(() => getMyProfile().catch((err) => (err.status === 404 ? null : Promise.reject(err))))
  const categories = useFetch(() => getCategories())
  // Only show the spinner the first time, so "Profile saved" doesn't disappear on reload.
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!me.loading) setReady(true)
  }, [me.loading])

  if (!ready) return <Loading />
  if (me.error) return <ErrorMessage error={me.error} />
  const profile = me.data

  return (
    <>
      <PageHead eyebrow={profile ? 'Provider' : 'Become a provider'} title={profile ? 'My services' : 'Offer your services'}>
        {!profile && 'Tell customers about your business. An admin checks every new provider before they appear in search.'}
      </PageHead>

      {profile && !profile.is_verified && (
        <p role="status" className="mb-5 flex gap-3 rounded-[3px] border-l-4 border-wait bg-wait-wash p-4 text-sm text-wait">
          <Icon name="clock" className="h-5 w-5" />
          <span><strong className="block">Waiting for approval</strong>You can set up your services now. Customers will see them once an admin approves you.</span>
        </p>
      )}

      <div className="space-y-6">
        <ProfileForm profile={profile} onSaved={() => { me.reload(); refresh() }} />
        {profile && (
          <section aria-labelledby="svc" className="space-y-3">
            <h2 id="svc" className="text-lg">Your services ({profile.services.length})</h2>
            {profile.services.length > 0 && (
              <ul className="divide-y divide-rule rounded-[3px] border border-rule bg-card">
                {profile.services.map((s) => <ServiceRow key={`${s.id}-${s.price}`} service={s} onChanged={me.reload} />)}
              </ul>
            )}
            <AddService categories={categories.data ?? []} onAdded={me.reload} />
          </section>
        )}
      </div>
    </>
  )
}
