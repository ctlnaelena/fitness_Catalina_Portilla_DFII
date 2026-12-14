import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { iniciarBackendMock } from './mocks/browser.js'

// Primero se levanta el backend simulado (REST + GraphQL) y luego React.
iniciarBackendMock().finally(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
