import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

const rootEl = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter basename="/portfolio">
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Prerendered pages arrive with server HTML — hydrate instead of re-rendering.
// If hydration throws, fall back to a clean client render so the page
// still ends up interactive.
if (rootEl.hasChildNodes()) {
  try {
    hydrateRoot(rootEl, app)
  } catch {
    createRoot(rootEl).render(app)
  }
} else {
  createRoot(rootEl).render(app)
}
