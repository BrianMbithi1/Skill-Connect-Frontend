export const SCORE_WORDS = ['Poor', 'Fair', 'Good', 'Very good', 'Excellent']

export default function ScoreInput({ value, onChange, name = 'score' }) {
  return (
    <fieldset>
      <legend className="label">How was the job?</legend>
      <div className="grid grid-cols-5 gap-1">
        {SCORE_WORDS.map((word, i) => {
          const n = i + 1
          const on = value >= n
          return (
            <label key={n} className={`cursor-pointer rounded-[3px] border px-1 py-2 text-center ${on ? 'border-primary bg-primary text-white' : 'border-rule bg-card text-ink-soft'}`}>
              <input type="radio" name={name} value={n} checked={value === n} onChange={() => onChange(n)} className="sr-only" aria-label={`${n} – ${word}`} />
              <span className="block font-mono text-sm font-semibold">{n}</span>
            </label>
          )
        })}
      </div>
      <p className="mt-1 font-mono text-xs text-ink-mute">{value ? `${value} / 5 · ${SCORE_WORDS[value - 1]}` : 'Choose a score'}</p>
    </fieldset>
  )
}
