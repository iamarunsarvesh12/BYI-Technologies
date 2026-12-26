import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { LetsTalkProvider } from './context/LetsTalkContext'
import './index.css'
import App from './App.tsx'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found in index.html')
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <LetsTalkProvider>
        <App />
      </LetsTalkProvider>
    </BrowserRouter>
  </StrictMode>,
)
