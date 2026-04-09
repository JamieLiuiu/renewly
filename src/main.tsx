import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const REDIRECT_PATH_KEY = "renewly.redirectPath"

function restorePathFromStatic404() {
  const redirectedPath = sessionStorage.getItem(REDIRECT_PATH_KEY)
  if (!redirectedPath) return

  sessionStorage.removeItem(REDIRECT_PATH_KEY)
  if (redirectedPath === window.location.pathname) return

  window.history.replaceState({}, "", redirectedPath)
}

restorePathFromStatic404()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
