import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'
import App from '../App'
import { Provider } from '../context/AuthContext'
import { TOKEN_KEY } from '../lib/config'

function Where() {
  return <output data-testid="where" hidden>{useLocation().pathname}</output>
}

// Pass { as: userId } to open the page already logged in as one of the fake users.
export function renderApp(path = '/', { as } = {}) {
  if (as) localStorage.setItem(TOKEN_KEY, `mock-token-${as}`)
  const app = (
    <MemoryRouter initialEntries={[path]}>
      <Provider>
        <App />
        <Where />
      </Provider>
    </MemoryRouter>
  )
  return { user: userEvent.setup(), ...render(app) }
}

export const whereAmI = () => screen.getByTestId('where').textContent
