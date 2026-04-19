/**
 * =============================================================================
 * ENGRAM — Dashboard Component (Main Page)
 * =============================================================================
 * The primary interface. Users interact with ENGRAM through this page:
 * 
 * Layout:
 *   ┌──────────────────────────────────────────────┐
 *   │  Header: "Self-Improving Social Media Agent" │
 *   ├──────────────────────────────────────────────┤
 *   │  Input Section:                               │
 *   │    [Topic Input]  [Platform Dropdown]         │
 *   │    [Generate Post] [Reset Agent]              │
 *   ├──────────────────────────────────────────────┤
 *   │  Results Section (after generation):          │
 *   │    ┌─────────────────┐  ┌─────────────────┐  │
 *   │    │   Post Card      │  │ Prediction Gauge│  │
 *   │    └─────────────────┘  └─────────────────┘  │
 *   │    ┌─────────────────────────────────────┐    │
 *   │    │   Metrics Panel (5 metric cards)    │    │
 *   │    └─────────────────────────────────────┘    │
 *   │    [Train Agent]  [Training Results]          │
 *   └──────────────────────────────────────────────┘
 * 
 * State Flow:
 *   1. User enters topic + platform
 *   2. Clicks "Generate" → calls /generate_post
 *   3. Post card + prediction gauge appear
 *   4. Auto-simulates engagement → metrics panel appears
 *   5. User clicks "Train Agent" → calls /train
 *   6. Training insights appear
 *   7. Repeat → agent improves each cycle!
 * =============================================================================
 */

import React, { useState } from 'react'
import PostCard from './PostCard.jsx'
import MetricsPanel from './MetricsPanel.jsx'
import PredictionGauge from './PredictionGauge.jsx'
import { generatePost, simulateEngagement, trainAgent, resetAgent } from '../utils/api.js'
import './Dashboard.css'

function Dashboard() {
  // =========================================================================
  // State Management
  // =========================================================================

  // Input state — what the user types/selects
  const [topic, setTopic] = useState('')
  const [platform, setPlatform] = useState('twitter')

  // Output state — results from the API
  const [generatedPost, setGeneratedPost] = useState(null)      // Generated post data
  const [engagement, setEngagement] = useState(null)             // Simulated metrics
  const [trainingResult, setTrainingResult] = useState(null)     // Training response

  // UI state — loading indicators and errors
  const [isGenerating, setIsGenerating] = useState(false)        // Generating post?
  const [isSimulating, setIsSimulating] = useState(false)        // Simulating engagement?
  const [isTraining, setIsTraining] = useState(false)            // Training agent?
  const [error, setError] = useState(null)                       // Error message

  // =========================================================================
  // Event Handlers
  // =========================================================================

  /**
   * Generate a new post through the ENGRAM agent.
   * Then automatically simulate engagement for it.
   */
  const handleGenerate = async () => {
    // Validate input
    if (!topic.trim()) {
      setError('Please enter a topic for your post.')
      return
    }

    // Clear previous results
    setError(null)
    setGeneratedPost(null)
    setEngagement(null)
    setTrainingResult(null)
    setIsGenerating(true)

    try {
      // --- Step 1: Generate the post ---
      const postResult = await generatePost(topic.trim(), platform)
      setGeneratedPost(postResult)

      // --- Step 2: Auto-simulate engagement ---
      setIsSimulating(true)
      const engagementResult = await simulateEngagement(
        postResult.post_text,
        platform,
        topic.trim()
      )
      setEngagement(engagementResult)
      setIsSimulating(false)

    } catch (err) {
      setError(err.message || 'Failed to generate post. Is the backend running?')
    } finally {
      setIsGenerating(false)
      setIsSimulating(false)
    }
  }

  /**
   * Train the agent with the current post + engagement data.
   * This is THE self-improvement loop!
   */
  const handleTrain = async () => {
    if (!generatedPost || !engagement) return

    setIsTraining(true)
    setError(null)

    try {
      const result = await trainAgent({
        post_text: generatedPost.post_text,
        topic: generatedPost.topic,
        platform: generatedPost.platform,
        likes: engagement.likes,
        comments: engagement.comments,
        shares: engagement.shares,
        reach: engagement.reach,
        engagement_rate: engagement.engagement_rate,
      })
      setTrainingResult(result)
    } catch (err) {
      setError(err.message || 'Training failed.')
    } finally {
      setIsTraining(false)
    }
  }

  /**
   * Reset the agent's memory to defaults.
   * Clears all learned patterns and post history.
   */
  const handleReset = async () => {
    try {
      await resetAgent()
      // Clear all state
      setGeneratedPost(null)
      setEngagement(null)
      setTrainingResult(null)
      setError(null)
      setTopic('')
    } catch (err) {
      setError(err.message || 'Reset failed.')
    }
  }

  /**
   * Handle Enter key on topic input
   */
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !isGenerating) {
      handleGenerate()
    }
  }

  // =========================================================================
  // Render
  // =========================================================================

  return (
    <div className="dashboard" id="dashboard-page">
      {/* --- Hero Header --- */}
      <header className="dashboard-header fade-in">
        <div className="header-badge badge">
          <span>🧠</span> AI-Powered Agent
        </div>
        <h1 className="dashboard-title">
          Self-Improving <span className="gradient-text">Social Media</span> Agent
        </h1>
        <p className="dashboard-subtitle">
          Generate posts, simulate engagement, and watch the agent learn and improve over time.
          Every post makes the next one better.
        </p>
      </header>

      {/* --- Input Section --- */}
      <section className="input-section glass-card fade-in" id="input-section">
        <div className="input-row">
          {/* Topic input */}
          <div className="input-group topic-input">
            <label htmlFor="topic-input" className="input-label">Topic</label>
            <input
              id="topic-input"
              type="text"
              className="input-field"
              placeholder="e.g., AI tools for developers, startup growth hacks..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isGenerating}
            />
          </div>

          {/* Platform dropdown */}
          <div className="input-group platform-input">
            <label htmlFor="platform-select" className="input-label">Platform</label>
            <select
              id="platform-select"
              className="select-field"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              disabled={isGenerating}
            >
              <option value="twitter">𝕏 Twitter/X</option>
              <option value="linkedin">💼 LinkedIn</option>
              <option value="instagram">📸 Instagram</option>
              <option value="tiktok">🎵 TikTok</option>
            </select>
          </div>
        </div>

        {/* Action buttons */}
        <div className="input-actions">
          {/* Generate button */}
          <button
            className="btn-primary generate-btn"
            onClick={handleGenerate}
            disabled={isGenerating || !topic.trim()}
            id="generate-btn"
          >
            {isGenerating ? (
              <>
                <span className="spinner"></span>
                Generating...
              </>
            ) : (
              <>⚡ Generate Post</>
            )}
          </button>

          {/* Reset button */}
          <button
            className="btn-secondary reset-btn"
            onClick={handleReset}
            id="reset-btn"
          >
            🔄 Reset Agent
          </button>
        </div>
      </section>

      {/* --- Error Display --- */}
      {error && (
        <div className="error-banner fade-in" id="error-banner">
          <span className="error-icon">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {/* --- Results Section (appears after generation) --- */}
      {generatedPost && (
        <section className="results-section fade-in" id="results-section">
          {/* Top row: Post card + Prediction gauge */}
          <div className="results-top">
            {/* Generated post card (takes most space) */}
            <div className="results-post">
              <PostCard post={generatedPost} />
            </div>

            {/* Prediction gauge (side panel) */}
            <div className="results-gauge glass-card">
              <PredictionGauge
                score={generatedPost.prediction_score}
                label="AI Confidence"
              />

              {/* Generation info */}
              <div className="gauge-info">
                <div className="gauge-info-item">
                  <span className="gauge-info-label">Post Number</span>
                  <span className="gauge-info-value mono">
                    #{generatedPost.generation_number}
                  </span>
                </div>
                <div className="gauge-info-item">
                  <span className="gauge-info-label">Learning Stage</span>
                  <span className="gauge-info-value">
                    {generatedPost.learning_stage === 'novice' && '🌱 Novice'}
                    {generatedPost.learning_stage === 'learning' && '📈 Learning'}
                    {generatedPost.learning_stage === 'optimized' && '🚀 Optimized'}
                    {generatedPost.learning_stage === 'expert' && '🏆 Expert'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Engagement metrics (simulated) */}
          {isSimulating ? (
            <div className="loading-state">
              <span className="spinner"></span>
              <span>Simulating engagement...</span>
            </div>
          ) : (
            engagement && <MetricsPanel metrics={engagement} />
          )}

          {/* Train Agent button + results */}
          {engagement && (
            <div className="training-section fade-in">
              <button
                className="btn-primary train-btn"
                onClick={handleTrain}
                disabled={isTraining || !!trainingResult}
                id="train-btn"
              >
                {isTraining ? (
                  <>
                    <span className="spinner"></span>
                    Training...
                  </>
                ) : trainingResult ? (
                  <>✅ Trained!</>
                ) : (
                  <>🧠 Train Agent on This Post</>
                )}
              </button>

              {/* Training results */}
              {trainingResult && (
                <div className="training-results glass-card fade-in" id="training-results">
                  <h3 className="training-header">
                    <span>🎓</span> Training Complete
                  </h3>

                  <div className="training-summary">
                    <p>{trainingResult.improvement_summary}</p>
                  </div>

                  {/* New insights discovered */}
                  {trainingResult.new_insights && trainingResult.new_insights.length > 0 && (
                    <div className="training-insights">
                      <h4 className="insights-title">💡 New Insights Discovered</h4>
                      <ul className="insights-list">
                        {trainingResult.new_insights.map((insight, i) => (
                          <li key={i} className="insight-item">
                            <span className="insight-bullet">→</span>
                            {insight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Prompt to generate another */}
                  <div className="training-cta">
                    <p>
                      Generate another post to see the improvement! 
                      Post #{(trainingResult.post_number || 0) + 1} will be even better. 🚀
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  )
}

export default Dashboard
