export function PageHead({ eyebrow, title, children }) {
  return (
    <header className="mb-6 space-y-2 border-b border-rule pb-5">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="text-3xl sm:text-4xl">{title}</h1>
      {children && <div className="max-w-2xl text-ink-soft">{children}</div>}
    </header>
  )
}

export function Loading({ label = 'Loading' }) {
  return (
    <div role="status" className="flex items-center gap-3 py-10 font-mono text-sm text-ink-mute">
      <span className="inline-flex gap-1" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2 w-2 animate-pulse bg-primary" style={{ animationDelay: `${i * 150}ms` }} />
        ))}
      </span>
      {label}…
    </div>
  )
}

export function ErrorMessage({ error }) {
  if (!error) return null
  return (
    <p role="alert" className="rounded-[3px] border-l-4 border-stop bg-stop-wash px-3 py-2 text-sm text-stop">
      {error.message || String(error)}
    </p>
  )
}

export function EmptyState({ title, children }) {
  return (
    <div className="card border-dashed px-5 py-8 text-center">
      <p className="font-display text-lg font-semibold">{title}</p>
      {children && <div className="mt-2 text-sm text-ink-soft">{children}</div>}
    </div>
  )
}
