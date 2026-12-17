// Pages and shared pieces are picked up automatically, so a file that is still empty is simply skipped.
export function optional(modules, name = 'default') {
  const mod = Object.values(modules)[0]
  return mod?.[name] ?? null
}

const pageModules = import.meta.glob(['../pages/*.jsx', '!../pages/*.test.jsx'], { eager: true })

export const pages = Object.values(pageModules)
  .filter((m) => m.route && m.default)
  .map((m) => ({ route: m.route, Component: m.default }))
  .sort((a, b) => (a.route.nav?.order ?? 999) - (b.route.nav?.order ?? 999))

export function navFor(role, list = pages) {
  return list
    .filter(({ route }) => route.nav?.for?.includes(role))
    .map(({ route }) => ({ ...route.nav, to: [route.path].flat()[0] }))
}
