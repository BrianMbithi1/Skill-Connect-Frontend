import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { addFavourite, getFavourites, removeFavourite } from '../../api/favourites'
import { useAuth } from '../../context/AuthContext'
import Icon from '../ui/Icon'

export default function SaveButton({ providerId, serviceId, label }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [favId, setFavId] = useState(null)
  const [busy, setBusy] = useState(false)
  const isCustomer = user?.role === 'customer'

  useEffect(() => {
    if (!isCustomer) return
    let cancelled = false
    getFavourites()
      .then((favs) => {
        const match = favs.find((f) => (providerId ? f.provider?.id === providerId : f.service?.id === serviceId))
        if (!cancelled) setFavId(match?.id ?? null)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [isCustomer, providerId, serviceId])

  // Only customers save things. Logged-out visitors see the button and get sent to log in.
  if (user && !isCustomer) return null

  const toggle = async () => {
    if (!user) return navigate('/login', { state: { from: location.pathname } })
    setBusy(true)
    try {
      if (favId) {
        await removeFavourite(favId)
        setFavId(null)
      } else {
        const fav = await addFavourite(providerId ? { provider_id: providerId } : { service_id: serviceId })
        setFavId(fav.id)
      }
    } finally {
      setBusy(false)
    }
  }

  const saved = Boolean(favId)
  return (
    <button
      type="button"
      onClick={toggle}
      disabled={busy}
      aria-pressed={saved}
      aria-label={`${saved ? 'Remove' : 'Save'} ${label}`}
      className={`inline-flex items-center gap-1.5 rounded-[3px] border px-2 py-1 font-mono text-xs font-semibold uppercase ${
        saved ? 'border-accent bg-accent-wash text-accent-deep' : 'border-rule bg-card text-ink-soft hover:border-accent hover:text-accent-deep'
      }`}
    >
      <Icon name="bookmark" filled={saved} className="h-4 w-4" />
      {saved ? 'Saved' : 'Save'}
    </button>
  )
}
