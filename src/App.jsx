
import { Outlet, Route, Routes } from 'react-router-dom'
import { Guard, Layout, pages } from './lib/plugins'

const Shell = Layout ?? Outlet

/** Wrap a page in the guard if it has an access rule (and the guard exists yet). */
export function protect(route, element, guard = Guard) {
  if (!guard || !route.access || route.access === 'public') return element
  const RouteGuard = guard
  return <RouteGuard access={route.access}>{element}</RouteGuard>
}

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        {pages.flatMap(({ route, Component }) =>
          [route.path].flat().map((path) => (
            <Route key={path} path={path} element={protect(route, <Component />)} />
          )),
        )}
      </Route>
    </Routes>
  )
}
