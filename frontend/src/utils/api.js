/**
 * =============================================================================
 * ENGRAM — API Utility Functions
 * =============================================================================
 * Centralized API communication layer. All backend calls go through here.
 * 
 * Benefits of centralizing:
 *   - Single place to change the API URL
 *   - Consistent error handling
 *   - Easy to add auth headers later
 *   - Easy to mock for testing
 * 
 * Environment:
 *   VITE_API_URL — Backend base URL (default: http://localhost:8000)
 * =============================================================================
 */

// ---------------------------------------------------------------------------
// Base URL — reads from Vite environment variable, falls back to localhost
// ---------------------------------------------------------------------------
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * Generic fetch wrapper with error handling.
 * All API functions below use this internally.
 * 
 * @param {string} endpoint - API endpoint path (e.g., "/generate_post")
 * @param {object} options - Fetch options (method, body, etc.)
 * @returns {Promise<object>} Parsed JSON response
 * @throws {Error} If the request fails
 */
async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  
  // Default headers for JSON communication
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    });

    // Handle HTTP errors
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.detail || `API Error: ${response.status} ${response.statusText}`
      );
    }

    return await response.json();
  } catch (error) {
    // Network errors (API not reachable)
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error(
        'Cannot reach the ENGRAM backend. Is it running? (docker-compose up)'
      );
    }
    throw error;
  }
}

// ===========================================================================
// API Functions — one for each backend endpoint
// ===========================================================================

/**
 * Generate an AI-optimized social media post.
 * 
 * @param {string} topic - What to post about
 * @param {string} platform - Target platform (twitter, linkedin, etc.)
 * @returns {Promise<object>} Generated post with reasoning and prediction
 */
export async function generatePost(topic, platform) {
  return apiFetch('/generate_post', {
    method: 'POST',
    body: JSON.stringify({ topic, platform }),
  });
}

/**
 * Simulate engagement metrics for a post.
 * 
 * @param {string} postText - The post content
 * @param {string} platform - Target platform
 * @param {string} topic - Post topic
 * @returns {Promise<object>} Simulated engagement metrics
 */
export async function simulateEngagement(postText, platform, topic) {
  return apiFetch('/simulate_engagement', {
    method: 'POST',
    body: JSON.stringify({
      post_text: postText,
      platform: platform,
      topic: topic,
    }),
  });
}

/**
 * Train the agent with a post and its engagement data.
 * This is the self-improvement loop!
 * 
 * @param {object} trainingData - Post text, topic, platform, and metrics
 * @returns {Promise<object>} Training results with new insights
 */
export async function trainAgent(trainingData) {
  return apiFetch('/train', {
    method: 'POST',
    body: JSON.stringify(trainingData),
  });
}

/**
 * Get the agent's learned insights and analytics.
 * 
 * @returns {Promise<object>} Patterns, metrics, and improvement summary
 */
export async function getInsights() {
  return apiFetch('/insights');
}

/**
 * Get the full post history with engagement data.
 * 
 * @returns {Promise<object>} Array of past posts
 */
export async function getHistory() {
  return apiFetch('/history');
}

/**
 * Get available platform profiles.
 * 
 * @returns {Promise<object>} Platform configurations
 */
export async function getPlatforms() {
  return apiFetch('/platforms');
}

/**
 * Reset the agent's memory to defaults.
 * Used to restart the demo.
 * 
 * @returns {Promise<object>} Reset confirmation
 */
export async function resetAgent() {
  return apiFetch('/reset', {
    method: 'POST',
  });
}

/**
 * Health check — verify the backend is running.
 * 
 * @returns {Promise<object>} Health status
 */
export async function healthCheck() {
  return apiFetch('/health');
}
