export default function Score({ avg = 0, count = 0, size = 'sm' }) {
  if (!count) return <span className="tag-mute">New</span>
  const filled = Math.round(avg)
  return (
    <span className="inline-flex items-center gap-2" aria-label={`Rated ${avg.toFixed(1)} out of 5 from ${count} reviews`}>
      <span className={`font-mono font-semibold ${size === 'lg' ? 'text-lg' : 'text-sm'}`}>{avg.toFixed(1)}</span>
      <span className="inline-flex gap-[2px]" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={`${size === 'lg' ? 'h-2 w-4' : 'h-1.5 w-2.5'} ${n <= filled ? 'bg-primary' : 'bg-rule'}`} />
        ))}
      </span>
      <span className="font-mono text-xs text-ink-mute">{count}</span>
    </span>
  )
}