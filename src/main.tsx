import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// The React build of Vercel Analytics: this is a Vite app, so the /next build doesn't apply.
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
)
