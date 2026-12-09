import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteLayout } from './components/SiteLayout'
import { HomePage } from './pages/HomePage'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteLayout>
      <HomePage />
    </SiteLayout>
  </StrictMode>,
)
