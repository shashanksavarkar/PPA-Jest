import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Get the root HTML element and create a React root to manage the DOM tree
createRoot(document.getElementById('root')).render(
  // StrictMode triggers extra checks and warnings in development to help identify potential bugs
  <StrictMode>
    {/* Render the core App component */}
    <App />
  </StrictMode>,
)
