/**
 * =============================================================================
 * ENGRAM — React Entry Point
 * =============================================================================
 * This is where React boots up. It:
 *   1. Imports our global styles
 *   2. Creates the React root
 *   3. Renders the App component into the DOM
 * 
 * StrictMode enables extra development warnings for:
 *   - Detecting unexpected side effects
 *   - Warning about deprecated APIs
 *   - Ensuring components are resilient to re-rendering
 * =============================================================================
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Global styles — design system, CSS variables, resets
import './index.css'

// Mount React into the #root div in index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
