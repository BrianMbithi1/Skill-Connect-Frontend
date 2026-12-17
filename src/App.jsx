import { Route, Routes } from 'react-router-dom'
import RequireAccess from './components/auth/RequireAccess'
import Layout from './components/layout/Layout'
import { pages } from './lib/plugins'

export function protect(route, element) {
  if (!route.access || route.access === 'public') return element
  return <RequireAccess access={route.access}>{element}</RequireAccess>
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {pages.flatMap(({ route, Component }) =>
          [route.path].flat().map((path) => <Route key={path} path={path} element={protect(route, <Component />)} />),
        )}
      </Route>
    </Routes>
  )
}
