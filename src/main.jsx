import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Bootstrap styling
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

// Custom styling
import './index.css'

// Main application
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
