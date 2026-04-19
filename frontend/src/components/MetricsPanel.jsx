/**
 * =============================================================================
 * ENGRAM — MetricsPanel Component
 * =============================================================================
 * Displays engagement metrics in a row of beautiful metric cards:
 *   - Likes (heart icon)
 *   - Comments (chat icon) 
 *   - Shares (arrow icon)
 *   - Reach (eye icon)
 *   - Engagement Rate (chart icon)
 * 
 * Each card has:
 *   - Icon + label at top
 *   - Large metric value (monospace font)
 *   - Subtle accent color per metric
 * 
 * Props:
 *   metrics: Object with { likes, comments, shares, reach, engagement_rate }
 * =============================================================================
 */

import React from 'react'
import './MetricsPanel.css'

function MetricsPanel({ metrics }) {
  // Don't render if no metrics
  if (!metrics) return null;

  /**
   * Format large numbers with K/M suffixes for readability.
   * 1000 → 1.0K, 1000000 → 1.0M
   */
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toString()
  }

  // Define the metrics to display with their properties
  const metricCards = [
    {
      id: 'metric-likes',
      icon: '❤️',
      label: 'Likes',
      value: formatNumber(metrics.likes || 0),
      accent: 'rose',
    },
    {
      id: 'metric-comments',
      icon: '💬',
      label: 'Comments',
      value: formatNumber(metrics.comments || 0),
      accent: 'cyan',
    },
    {
      id: 'metric-shares',
      icon: '🔄',
      label: 'Shares',
      value: formatNumber(metrics.shares || 0),
      accent: 'violet',
    },
    {
      id: 'metric-reach',
      icon: '👁️',
      label: 'Reach',
      value: formatNumber(metrics.reach || 0),
      accent: 'emerald',
    },
    {
      id: 'metric-engagement',
      icon: '📈',
      label: 'Engagement',
      value: (metrics.engagement_rate || 0).toFixed(1) + '%',
      accent: 'amber',
    },
  ]

  return (
    <div className="metrics-panel fade-in" id="engagement-metrics">
      <h3 className="metrics-title">
        <span>📊</span> Simulated Engagement
      </h3>

      <div className="metrics-grid">
        {metricCards.map((card) => (
          <div
            key={card.id}
            className={`metric-card glass-card metric-${card.accent}`}
            id={card.id}
          >
            {/* Metric icon */}
            <span className="metric-icon">{card.icon}</span>
            {/* Metric value — large, monospace */}
            <span className="metric-value mono">{card.value}</span>
            {/* Metric label */}
            <span className="metric-label">{card.label}</span>
          </div>
        ))}
      </div>

      {/* Score breakdown (if available) */}
      {metrics.score_breakdown && (
        <div className="score-breakdown">
          <div className="breakdown-header">Score Breakdown</div>
          <div className="breakdown-items">
            <div className="breakdown-item">
              <span>Base Score</span>
              <span className="mono">{metrics.score_breakdown.base_score}</span>
            </div>
            <div className="breakdown-item">
              <span>Topic Bonus</span>
              <span className="mono">+{metrics.score_breakdown.topic_bonus}</span>
            </div>
            <div className="breakdown-item">
              <span>Hook Bonus</span>
              <span className="mono">+{metrics.score_breakdown.hook_bonus}</span>
            </div>
            <div className="breakdown-item">
              <span>History Modifier</span>
              <span className="mono">{metrics.score_breakdown.history_modifier >= 0 ? '+' : ''}{metrics.score_breakdown.history_modifier}</span>
            </div>
            <div className="breakdown-item highlight">
              <span>Learning Multiplier</span>
              <span className="mono">{metrics.score_breakdown.learning_multiplier}×</span>
            </div>
            <div className="breakdown-item total">
              <span>Final Score</span>
              <span className="mono">{metrics.score_breakdown.final_score}/100</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MetricsPanel
