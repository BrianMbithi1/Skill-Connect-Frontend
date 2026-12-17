import Icon from '../ui/Icon'

const TRADES = [
  ['tyre', 'Roadside mechanics'],
  ['pipe', 'Plumbers'],
  ['plug', 'Electricians'],
]

export default function AuthFrame({ eyebrow, title, children, footer }) {
  return (
    <div className="grid overflow-hidden rounded-[3px] border border-rule md:grid-cols-[1fr_1.1fr]">
      <aside className="hidden flex-col justify-between bg-primary p-8 text-primary-wash md:flex">
        <p className="font-display text-3xl leading-tight font-semibold text-white">
          The right hands for the job, when you need them.
        </p>
        <ul className="space-y-3">
          {TRADES.map(([icon, label]) => (
            <li key={icon} className="flex items-center gap-3 font-mono text-sm">
              <Icon name={icon} className="h-6 w-6 text-accent" />
              {label}
            </li>
          ))}
        </ul>
      </aside>
      <section className="space-y-5 bg-card p-6 sm:p-8">
        <header className="space-y-1">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="text-3xl">{title}</h1>
        </header>
        {children}
        <p className="border-t border-rule pt-4 text-sm text-ink-soft">{footer}</p>
      </section>
    </div>
  )
}