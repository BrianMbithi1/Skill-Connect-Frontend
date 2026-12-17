import { getProviderReviews } from '../../api/reviews'
import { useFetch } from '../../hooks/useFetch'
import { EmptyState, ErrorMessage, Loading } from '../ui/Feedback'
import { SCORE_WORDS } from './ScoreInput'

export default function ProviderReviews({ providerId }) {
  const reviews = useFetch(() => getProviderReviews(providerId), [providerId])
  return (
    <section aria-labelledby="reviews-h" className="space-y-3">
      <h2 id="reviews-h" className="text-lg">Reviews</h2>
      <ErrorMessage error={reviews.error} />
      {reviews.loading ? <Loading /> : reviews.data?.length ? (
        <ul className="grid gap-3 md:grid-cols-2">
          {reviews.data.map((r) => (
            <li key={r.id} className="card space-y-2 p-4">
              <p className="flex items-center gap-2">
                <span className="rounded-[2px] bg-primary px-1.5 py-0.5 font-mono text-sm font-semibold text-white">{r.rating}/5</span>
                <span className="text-sm font-bold">{SCORE_WORDS[r.rating - 1]}</span>
              </p>
              {r.comment && <p className="text-ink-soft">“{r.comment}”</p>}
              <p className="font-mono text-xs text-ink-mute">{r.customer_name} · {r.service_name} · {new Date(r.created_at).toLocaleDateString('en-KE', { day: 'numeric', month: 'short' })}</p>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title="No reviews yet" />
      )}
    </section>
  )
}
