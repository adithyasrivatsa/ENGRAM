/**
 * =============================================================================
 * ENGRAM — Navbar Component
 * =============================================================================
 * Fixed top navigation bar with:
 *   - ENGRAM logo/brand (left)
 *   - Navigation links: Dashboard, Insights (center)
 *   - Status indicator: learning stage badge (right)
 * 
 * Uses glassmorphism for the frosted glass look.
 * Active link is highlighted with a gradient underline.
 * =============================================================================
 */

import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar" id="main-navbar">
      {/* --- Brand / Logo --- */}
      <div className="navbar-brand">
        {/* Brain emoji as logo */}
        <span className="navbar-logo">🧠</span>
        {/* Brand name with gradient */}
        <span className="navbar-title gradient-text">ENGRAM</span>
        {/* Tagline — hidden on mobile */}
        <span className="navbar-tagline">Memory is the product</span>
      </div>

      {/* --- Navigation Links --- */}
      <div className="navbar-links">
        {/* NavLink auto-adds "active" class when route matches */}
        <NavLink 
          to="/" 
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          id="nav-dashboard"
        >
          <span className="nav-icon">⚡</span>
          Dashboard
        </NavLink>

        <NavLink 
          to="/insights" 
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          id="nav-insights"
        >
          <span className="nav-icon">📊</span>
          Insights
        </NavLink>
      </div>

      {/* --- Status Badge --- */}
      <div className="navbar-status">
        <div className="status-dot"></div>
        <span className="status-text mono">DEMO MODE</span>
      </div>
    </nav>
  )
}

export default Navbar
