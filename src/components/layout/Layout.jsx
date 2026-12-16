import { Link, NavLink, Outlet } from 'react-router-dom'
import { navFor, optional } from '../../lib/plugins'
import Icon from '../ui/Icon'

const useAuth = optional(import.meta.glob('../../context/AuthContext.jsx', { eager: true }), 'useAuth') ?? (() => ({ user: null }))

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="SkillConnect home">
      <span className="grid h-8 w-8 place-items-center rounded-[3px] bg-pine font-mono text-sm font-semibold text-berry-wash">
        SC
      </span>
      <span className="font-display text-lg font-bold tracking-tight">
        Skill<span className="text-pine">Connect</span>
        <span className="ml-0.5 inline-block h-1.5 w-1.5 bg-berry align-baseline" aria-hidden="true" />
      </span>
    </Link>
  )
}

export default function Layout() {
  const { user } = useAuth()
  const items = navFor(user?.role ?? 'guest')

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b-2 border-pine bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-[3px] px-3 py-2 text-sm font-bold ${isActive ? 'bg-pine text-white' : 'text-ink-soft hover:text-pine'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-28 md:pb-12">
        <Outlet />
      </main>

      <footer className="hidden border-t border-rule py-6 text-center font-mono text-xs text-ink-mute md:block">
        SkillConnect · mechanics, plumbers and electricians you can trust
      </footer>

      {/* Phone tab bar */}
      <nav
        aria-label="Tabs"
        className="fixed inset-x-0 bottom-0 z-20 grid border-t border-rule bg-card md:hidden"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`, paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 border-t-[3px] pt-2 pb-2.5 text-[0.7rem] font-bold ${
                isActive ? 'border-pine text-pine' : 'border-transparent text-ink-mute'
              }`
            }
          >
            <Icon name={item.icon} className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
