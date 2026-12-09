import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const rootElement = document.getElementById('root')
const app = (
  <StrictMode>
    <App initialLanguage={rootElement.dataset.lang === 'es'} />
  </StrictMode>
)

// In production the HTML is pre-rendered (see prerender.js), so attach to it;
// in dev the root is empty, so render from scratch.
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
