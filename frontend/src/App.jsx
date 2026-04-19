/**
 * =============================================================================
 * ENGRAM — Main App Component
 * =============================================================================
 * The root React component. Sets up:
 *   1. React Router for page navigation
 *   2. Navbar (always visible)
 *   3. Two pages: Dashboard (/) and Insights (/insights)
 * 
 * Uses BrowserRouter for clean URLs (no hash).
 * =============================================================================
 */

import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Dashboard from './components/Dashboard.jsx'
import Insights from './components/Insights.jsx'
import './App.css'

function App() {
  return (
    <Router>
      {/* App shell — navbar + content area */}
      <div className="app-shell">
        {/* Top navigation bar — always visible */}
        <Navbar />

        {/* Main content area with page routes */}
        <main className="app-main">
          <Routes>
            {/* Dashboard — post generation, training, metrics */}
            <Route path="/" element={<Dashboard />} />

            {/* Insights — analytics, charts, learned patterns */}
            <Route path="/insights" element={<Insights />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
