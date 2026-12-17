import { Link } from 'react-router-dom'

export const route = { path: '*', access: 'public' }

export default function NotFound() {
  return (
    <section className="py-16">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-2 text-3xl">We couldn't find that page.</h1>
      <Link to="/" className="btn-primary mt-6">Back to the start</Link>
    </section>
  )
}
