/**
 * =============================================================================
 * ENGRAM — PredictionGauge Component
 * =============================================================================
 * A circular gauge that visually displays the AI's prediction confidence
 * score (0-100). Uses SVG for the circular arc and CSS for styling.
 * 
 * Visual design:
 *   - Circular progress ring
 *   - Color changes based on score:
 *       0-30:  Red/rose (low confidence)
 *       31-60: Amber (moderate)
 *       61-80: Cyan (good)
 *       81-100: Emerald (excellent)
 *   - Score number in the center (monospace)
 *   - Subtle glow effect
 * 
 * Props:
 *   score: Number (0-100), the prediction confidence score
 *   label: String, optional label below the gauge
 * =============================================================================
 */

import React from 'react'
import './PredictionGauge.css'

function PredictionGauge({ score = 0, label = "Prediction Score" }) {
  // --- SVG circle calculations ---
  // The gauge is a circle with a portion filled based on score
  const radius = 54               // Circle radius
  const circumference = 2 * Math.PI * radius  // Full circle circumference
  const progress = (score / 100) * circumference  // How much to fill
  const offset = circumference - progress          // Dash offset for SVG stroke

  /**
   * Determine the color based on score ranges.
   * This creates a clear visual feedback loop:
   *   - Red = bad, agent is still learning
   *   - Amber = okay, getting there
   *   - Cyan = good, patterns applied
   *   - Green = excellent, fully optimized
   */
  const getColor = () => {
    if (score >= 81) return { color: '#10b981', glow: 'rgba(16, 185, 129, 0.3)' }
    if (score >= 61) return { color: '#06b6d4', glow: 'rgba(6, 182, 212, 0.3)' }
    if (score >= 31) return { color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.3)' }
    return { color: '#f43f5e', glow: 'rgba(244, 63, 94, 0.3)' }
  }

  const { color, glow } = getColor()

  /**
   * Map score to a confidence label.
   */
  const getConfidenceLabel = () => {
    if (score >= 81) return 'Excellent'
    if (score >= 61) return 'Good'
    if (score >= 31) return 'Moderate'
    return 'Learning'
  }

  return (
    <div className="prediction-gauge" id="prediction-gauge">
      {/* SVG circular gauge */}
      <div className="gauge-ring" style={{ filter: `drop-shadow(0 0 12px ${glow})` }}>
        <svg width="128" height="128" viewBox="0 0 128 128">
          {/* Background circle (track) */}
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="8"
          />
          {/* Progress circle (filled portion) */}
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 64 64)"  /* Start from top */
            style={{ transition: 'stroke-dashoffset 0.8s ease-out, stroke 0.4s ease' }}
          />
        </svg>

        {/* Score number in the center */}
        <div className="gauge-center">
          <span className="gauge-score mono" style={{ color }}>
            {score}
          </span>
        </div>
      </div>

      {/* Label and confidence text */}
      <div className="gauge-label">{label}</div>
      <div className="gauge-confidence" style={{ color }}>
        {getConfidenceLabel()}
      </div>
    </div>
  )
}

export default PredictionGauge
