
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'
import App from '../App'
import { TOKEN_KEY } from '../lib/config'
import { providers } from '../lib/plugins'

function Where() {
  return <output data-testid="where" hidden>{useLocation().pathname}</output>
}

export function renderApp(path = '/', { as } = {}) {
  if (as) localStorage.setItem(TOKEN_KEY, `mock-token-${as}`)
  const app = (
    <>
      <App />
      <Where />
    </>
  )
  const tree = providers.reduceRight((children, Provider) => <Provider>{children}</Provider>, app)
  return { user: userEvent.setup(), ...render(<MemoryRouter initialEntries={[path]}>{tree}</MemoryRouter>) }
}

export const whereAmI = () => screen.getByTestId('where').textContent
