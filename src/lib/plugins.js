export function optional(modules, name = 'default') {
  const mod = Object.values(modules)[0]
  return mod?.[name] ?? null
}

const pageModules = import.meta.glob(['../pages/*.jsx', '!../pages/*.test.jsx'], { eager: true })

/** [{ route, Component }] for every page, sorted by nav order. */
export const pages = Object.values(pageModules)
  .filter((m) => m.route && m.default)
  .map((m) => ({ route: m.route, Component: m.default }))
  .sort((a, b) => (a.route.nav?.order ?? 999) - (b.route.nav?.order ?? 999))

export const providers = Object.values(import.meta.glob('../context/*.jsx', { eager: true }))
  .map((m) => m.Provider)
  .filter(Boolean)

export const Layout = optional(import.meta.glob('../components/layout/Layout.jsx', { eager: true }))
export const Guard = optional(import.meta.glob('../components/auth/RequireAccess.jsx', { eager: true }))

/** Items for the navigation, for a given role ('guest' when logged out). */
export function navFor(role, list = pages) {
  return list.filter(({ route }) => route.nav?.for?.includes(role)).map(({ route }) => ({
    ...route.nav,
    to: Array.isArray(route.path) ? route.path[0] : route.path,
  }))
}
