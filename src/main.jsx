// ─────────────────────────────────────────────────────────────────────────────
// ISSUE F1 · Set up the frontend project · OWNER Godwin
// Starts the app: wraps it in the router and every app-wide provider, and in
// mock mode starts the fake API first (Rodha, F3).
// ─────────────────────────────────────────────────────────────────────────────
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { USE_MOCKS } from './lib/config'
import { providers } from './lib/plugins'

// The theme (Godwin, F2). Loaded this way so the app still builds before it exists.
import.meta.glob('./index.css', { eager: true })

async function startMocks() {
  const loaders = Object.values(import.meta.glob('./mocks/browser.js'))
  if (!USE_MOCKS || !loaders.length) return
  const { worker } = await loaders[0]()
  if (!worker) return // the file exists but is still an empty placeholder
  await worker.start({ onUnhandledRequest: 'bypass', serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` } })
}

const tree = providers.reduceRight((children, Provider) => <Provider>{children}</Provider>, <App />)

startMocks().then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter basename={import.meta.env.BASE_URL}>{tree}</BrowserRouter>
    </StrictMode>,
  )
})
