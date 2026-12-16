import { Link, Navigate, useLocation } from 'react-router-dom'
import { homeFor, useAuth } from '../../context/AuthContext'
import { Loading } from '../ui/Feedback'

const ROLE_NAMES = { customer: 'customers', provider: 'service providers', admin: 'admins' }

export default function RequireAccess({ access, children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Loading label="Checking your login" />

  if (access === 'guest') return user ? <Navigate to={homeFor(user)} replace /> : children

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />

  if (Array.isArray(access) && !access.includes(user.role)) {
    const who = access.map((r) => ROLE_NAMES[r]).join(' or ')
    return (
      <section className="py-12">
        <p className="eyebrow">Not available</p>
        <h1 className="mt-2 text-2xl">This page is for {who}.</h1>
        <Link to={homeFor(user)} className="btn-line mt-5">Go to my home page</Link>
      </section>
    )
  }
  return children
}