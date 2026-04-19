/**
 * =============================================================================
 * ENGRAM — PostCard Component
 * =============================================================================
 * Displays a generated post in a beautiful card format:
 *   - Post text with proper formatting
 *   - Hashtag chips (clickable-look)
 *   - Agent reasoning (collapsible panel)
 *   - Generation number badge
 *   - Learning stage indicator
 *   - Copy-to-clipboard button
 * 
 * Props:
 *   post: Object with { post_text, hashtags, reasoning, prediction_score,
 *         generation_number, platform, topic, learning_stage }
 * =============================================================================
 */

import React, { useState } from 'react'
import './PostCard.css'

function PostCard({ post }) {
  // Track whether reasoning panel is expanded
  const [reasoningOpen, setReasoningOpen] = useState(false)
  // Track copy-to-clipboard state
  const [copied, setCopied] = useState(false)

  // Don't render if no post data
  if (!post) return null;

  /**
   * Copy the post text to clipboard.
   * Shows a "Copied!" confirmation for 2 seconds.
   */
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(post.post_text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  /**
   * Map learning stage to display properties (color, icon, label).
   */
  const stageConfig = {
    novice: { icon: '🌱', label: 'Novice', color: 'badge-amber' },
    learning: { icon: '📈', label: 'Learning', color: 'badge' },
    optimized: { icon: '🚀', label: 'Optimized', color: 'badge-cyan' },
    expert: { icon: '🏆', label: 'Expert', color: 'badge-emerald' },
  }

  const stage = stageConfig[post.learning_stage] || stageConfig.novice

  /**
   * Map platform names to display icons.
   */
  const platformIcons = {
    twitter: '𝕏',
    linkedin: '💼',
    instagram: '📸',
    tiktok: '🎵',
  }

  return (
    <div className="post-card glass-card fade-in" id="generated-post-card">
      {/* --- Card Header --- */}
      <div className="post-card-header">
        {/* Platform badge */}
        <span className="post-platform-badge">
          <span className="platform-icon">{platformIcons[post.platform] || '📱'}</span>
          {post.platform}
        </span>

        {/* Generation number + learning stage */}
        <div className="post-meta">
          <span className="post-gen-badge mono">
            Post #{post.generation_number}
          </span>
          <span className={`post-stage-badge ${stage.color}`}>
            {stage.icon} {stage.label}
          </span>
        </div>
      </div>

      {/* --- Post Content --- */}
      <div className="post-content">
        {/* Render post text with preserved line breaks */}
        <p className="post-text">
          {post.post_text}
        </p>
      </div>

      {/* --- Hashtags --- */}
      {post.hashtags && post.hashtags.length > 0 && (
        <div className="post-hashtags">
          {post.hashtags.map((tag, index) => (
            <span key={index} className="hashtag-chip badge-cyan">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* --- Action Buttons --- */}
      <div className="post-actions">
        {/* Copy button */}
        <button
          className="btn-secondary post-action-btn"
          onClick={handleCopy}
          id="copy-post-btn"
        >
          {copied ? '✅ Copied!' : '📋 Copy Post'}
        </button>

        {/* Toggle reasoning panel */}
        <button
          className="btn-secondary post-action-btn"
          onClick={() => setReasoningOpen(!reasoningOpen)}
          id="toggle-reasoning-btn"
        >
          🧠 {reasoningOpen ? 'Hide' : 'Show'} Reasoning
        </button>
      </div>

      {/* --- Agent Reasoning Panel (collapsible) --- */}
      {reasoningOpen && (
        <div className="post-reasoning fade-in">
          <div className="reasoning-header">
            <span className="reasoning-icon">🧠</span>
            <span className="reasoning-title">Agent Reasoning</span>
          </div>
          <p className="reasoning-text">{post.reasoning}</p>
          <div className="reasoning-meta">
            <span className="mono">Prediction Score: {post.prediction_score}/100</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default PostCard
