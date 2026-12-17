import { useState } from 'react'
import { createReview } from '../../api/reviews'
import { ErrorMessage } from '../ui/Feedback'
import ScoreInput from './ScoreInput'

export default function ReviewForm({ booking, onDone }) {
  const [open, setOpen] = useState(false)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [error, setError] = useState(null)

  if (!open) return <button className="btn-primary w-full" onClick={() => setOpen(true)}>Rate this job</button>

  const submit = async (e) => {
    e.preventDefault()
    if (!rating) return setError(new Error('Choose a score from 1 to 5'))
    setError(null)
    try {
      await createReview(booking.id, { rating, comment: comment || null })
      onDone()
    } catch (err) {
      setError(err)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3" aria-label={`Review booking ${booking.id}`}>
      <ScoreInput value={rating} onChange={setRating} name={`score-${booking.id}`} />
      <div>
        <label htmlFor={`comment-${booking.id}`} className="label">Comment (optional)</label>
        <textarea id={`comment-${booking.id}`} className="field" rows={2} value={comment} onChange={(e) => setComment(e.target.value)} />
      </div>
      <ErrorMessage error={error} />
      <button type="submit" className="btn-primary w-full">Send review</button>
    </form>
  )
}
