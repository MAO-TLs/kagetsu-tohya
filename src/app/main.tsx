import { createRoot } from 'react-dom/client'
import App from './components/App'
import { StrictMode } from 'react'

// Keep the public release and reader routes independent of the visual-novel
// runtime. Game storage, imported assets, translation state, audio, and input
// owners are initialized only after a game route loads GameShell.
createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>
)
