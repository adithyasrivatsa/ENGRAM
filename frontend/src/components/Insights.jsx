/**
 * =============================================================================
 * ENGRAM — Insights Page
 * =============================================================================
 * Analytics dashboard showing the agent's learning progress:
 * 
 * Layout:
 *   ┌──────────────────────────────────────────────┐
 *   │  Header: "Learning Insights"                  │
 *   ├──────────────────────────────────────────────┤
 *   │  Stats Row: Total Posts | Avg Engagement | Trend │
 *   ├──────────────────────────────────────────────┤
 *   │  Engagement Over Time (Line Chart)            │
 *   ├──────────────────────────────────────────────┤
 *   │  Learned Patterns (cards)                     │
 *   │    - Best Tone     - Best Structure           │
 *   │    - Best Time     - Optimal Length           │
 *   ├──────────────────────────────────────────────┤
 *   │  Key Learnings (list of insights)             │
 *   ├──────────────────────────────────────────────┤
 *   │  Improvement Summary                          │
 *   └──────────────────────────────────────────────┘
 * 
 * All data comes from GET /insights endpoint.
 * Charts powered by Recharts.
 * =============================================================================
 */

import React, { useState, useEffect } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, AreaChart, Area
} from 'recharts'
import { getInsights } from '../utils/api.js'
import './Insights.css'

function Insights() {
  // =========================================================================
  // State
  // =========================================================================
  const [insights, setInsights] = useState(null)   // API response data
  const [loading, setLoading] = useState(true)      // Loading state
  const [error, setError] = useState(null)          // Error message

  // =========================================================================
  // Load insights on mount
  // =========================================================================
  useEffect(() => {
    loadInsights()
  }, [])

  /**
   * Fetch insights from the backend API.
   */
  const loadInsights = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getInsights()
      setInsights(data)
    } catch (err) {
      setError(err.message || 'Failed to load insights. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  // =========================================================================
  // Prepare chart data from engagement history
  // =========================================================================

  /**
   * Transform raw engagement history into chart-friendly format.
   * Each point gets a post number label and engagement rate value.
   */
  const chartData = insights?.engagement_history?.map((entry, index) => ({
    name: `Post ${index + 1}`,       // X-axis label
    engagement: entry.engagement_rate, // Y-axis value
    likes: entry.likes,
    comments: entry.comments,
    shares: entry.shares,
    reach: entry.reach,
  })) || []

  /**
   * Custom tooltip for the engagement chart.
   * Shows all metrics for the hovered data point.
   */
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{label}</p>
          <p className="tooltip-value">
            <span className="tooltip-dot" style={{ background: '#7c3aed' }}></span>
            Engagement: {data.engagement}%
          </p>
          <p className="tooltip-detail">❤️ {data.likes} | 💬 {data.comments} | 🔄 {data.shares}</p>
        </div>
      )
    }
    return null
  }

  // =========================================================================
  // Trend indicator helper
  // =========================================================================
  const getTrendDisplay = (trend) => {
    switch (trend) {
      case 'improving': return { icon: '📈', label: 'Improving', color: '#10b981' }
      case 'declining': return { icon: '📉', label: 'Declining', color: '#f43f5e' }
      case 'stable': return { icon: '➡️', label: 'Stable', color: '#f59e0b' }
      default: return { icon: '🔍', label: 'Analyzing...', color: '#64748b' }
    }
  }

  // =========================================================================
  // Loading State
  // =========================================================================
  if (loading) {
    return (
      <div className="insights-page">
        <div className="insights-loading">
          <span className="spinner"></span>
          <span>Loading agent insights...</span>
        </div>
      </div>
    )
  }

  // =========================================================================
  // Error State
  // =========================================================================
  if (error) {
    return (
      <div className="insights-page">
        <div className="error-banner fade-in">
          <span className="error-icon">⚠️</span>
          <span>{error}</span>
        </div>
      </div>
    )
  }

  // =========================================================================
  // Empty State (no data yet)
  // =========================================================================
  if (!insights || insights.total_posts === 0) {
    return (
      <div className="insights-page">
        <header className="insights-header fade-in">
          <h1 className="insights-title">
            <span className="gradient-text">Learning Insights</span>
          </h1>
        </header>
        <div className="empty-state glass-card fade-in">
          <span className="empty-icon">🧠</span>
          <h2>No Data Yet</h2>
          <p>
            Generate posts and train the agent on the Dashboard to see
            learning insights and improvement trends here.
          </p>
          <a href="/" className="btn-primary">⚡ Go to Dashboard</a>
        </div>
      </div>
    )
  }

  // =========================================================================
  // Render Full Insights
  // =========================================================================
  const trend = getTrendDisplay(insights.trend)

  return (
    <div className="insights-page" id="insights-page">
      {/* --- Header --- */}
      <header className="insights-header fade-in">
        <h1 className="insights-title">
          <span className="gradient-text">Learning Insights</span>
        </h1>
        <p className="insights-subtitle">
          Track how ENGRAM improves its social media strategy over time.
        </p>

        {/* Refresh button */}
        <button className="btn-secondary" onClick={loadInsights}>
          🔄 Refresh
        </button>
      </header>

      {/* --- Stats Row --- */}
      <div className="stats-row fade-in">
        {/* Total posts */}
        <div className="stat-card glass-card" id="stat-total-posts">
          <span className="stat-icon">📝</span>
          <span className="stat-value mono">{insights.total_posts}</span>
          <span className="stat-label">Posts Analyzed</span>
        </div>

        {/* Average engagement */}
        <div className="stat-card glass-card" id="stat-avg-engagement">
          <span className="stat-icon">📊</span>
          <span className="stat-value mono">{insights.avg_engagement_rate}%</span>
          <span className="stat-label">Avg Engagement</span>
        </div>

        {/* Trend */}
        <div className="stat-card glass-card" id="stat-trend">
          <span className="stat-icon">{trend.icon}</span>
          <span className="stat-value" style={{ color: trend.color }}>{trend.label}</span>
          <span className="stat-label">Performance Trend</span>
        </div>

        {/* Learning generation */}
        <div className="stat-card glass-card" id="stat-generation">
          <span className="stat-icon">🧬</span>
          <span className="stat-value mono">Gen {insights.generation_number}</span>
          <span className="stat-label">Learning Cycle</span>
        </div>
      </div>

      {/* --- Engagement Over Time Chart --- */}
      {chartData.length > 0 && (
        <div className="chart-section glass-card fade-in" id="engagement-chart">
          <h2 className="section-title">
            <span>📈</span> Engagement Over Time
          </h2>
          <p className="section-desc">
            Watch the engagement rate climb as the agent learns from each post.
          </p>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                {/* Gradient fill under the line */}
                <defs>
                  <linearGradient id="engagementGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>

                {/* Grid lines */}
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.05)"
                  vertical={false}
                />

                {/* Axes */}
                <XAxis
                  dataKey="name"
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  unit="%"
                />

                {/* Custom tooltip */}
                <Tooltip content={<CustomTooltip />} />

                {/* The engagement line with gradient fill */}
                <Area
                  type="monotone"
                  dataKey="engagement"
                  stroke="#7c3aed"
                  strokeWidth={3}
                  fill="url(#engagementGradient)"
                  dot={{ r: 4, fill: '#7c3aed', strokeWidth: 2, stroke: '#0c0c14' }}
                  activeDot={{ r: 6, fill: '#a78bfa', stroke: '#7c3aed', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* --- Learned Patterns Grid --- */}
      <div className="patterns-section fade-in" id="learned-patterns">
        <h2 className="section-title">
          <span>🧠</span> Learned Patterns
        </h2>
        <p className="section-desc">
          What the agent has discovered about creating high-performing content.
        </p>

        <div className="patterns-grid">
          {/* Best Tone */}
          <div className="pattern-card glass-card">
            <span className="pattern-icon">🎯</span>
            <span className="pattern-label">Best Tone</span>
            <span className="pattern-value">
              {insights.best_tone === 'not_determined' ? 'Still analyzing...' : insights.best_tone}
            </span>
          </div>

          {/* Best Structure */}
          <div className="pattern-card glass-card">
            <span className="pattern-icon">📐</span>
            <span className="pattern-label">Best Structure</span>
            <span className="pattern-value">
              {insights.best_structure === 'not_determined' ? 'Still analyzing...' : insights.best_structure}
            </span>
          </div>

          {/* Best Time */}
          <div className="pattern-card glass-card">
            <span className="pattern-icon">⏰</span>
            <span className="pattern-label">Best Posting Time</span>
            <span className="pattern-value">
              {insights.best_posting_time === 'not_determined' ? 'Still analyzing...' : insights.best_posting_time}
            </span>
          </div>

          {/* Optimal Length */}
          <div className="pattern-card glass-card">
            <span className="pattern-icon">📏</span>
            <span className="pattern-label">Optimal Length</span>
            <span className="pattern-value">
              {insights.optimal_length === 'analyzing' ? 'Still analyzing...' : insights.optimal_length}
            </span>
          </div>
        </div>
      </div>

      {/* --- Best Topics --- */}
      {insights.best_topics && insights.best_topics.length > 0 && (
        <div className="topics-section glass-card fade-in" id="best-topics">
          <h2 className="section-title">
            <span>🏆</span> Top Performing Topics
          </h2>
          <div className="topics-list">
            {insights.best_topics.map((topic, i) => (
              <span key={i} className="topic-chip badge-emerald">
                #{i + 1} {topic}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* --- Key Learnings Timeline --- */}
      {insights.key_learnings && insights.key_learnings.length > 0 && (
        <div className="learnings-section glass-card fade-in" id="key-learnings">
          <h2 className="section-title">
            <span>💡</span> Key Learnings
          </h2>
          <ul className="learnings-list">
            {insights.key_learnings.map((learning, i) => (
              <li key={i} className="learning-item">
                <span className="learning-bullet">→</span>
                <span>{learning}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* --- Improvement Summary --- */}
      <div className="summary-section glass-card fade-in" id="improvement-summary">
        <h2 className="section-title">
          <span>📋</span> Improvement Summary
        </h2>
        <p className="summary-text">{insights.improvement_summary}</p>
      </div>
    </div>
  )
}

export default Insights
