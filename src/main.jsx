import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import VanshPortfolio from '../vansh-portfolio-full.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <VanshPortfolio />
  </StrictMode>,
)
