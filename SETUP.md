# 🔧 ENGRAM — Detailed Setup Guide

A step-by-step, beginner-friendly guide to get ENGRAM running from scratch.

---

## 📋 Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Clone the Repo](#2-clone-the-repo)
3. [Configure API Keys](#3-configure-api-keys)
4. [Start the Backend](#4-start-the-backend)
5. [Start the Frontend](#5-start-the-frontend)
6. [Using the Dashboard](#6-using-the-dashboard)
7. [Using the API Directly](#7-using-the-api-directly)
8. [Docker Deployment](#8-docker-deployment)
9. [Troubleshooting](#9-troubleshooting)

---

## 1. Prerequisites

Before you begin, install these tools:

| Tool | Version | Download |
|------|---------|----------|
| **Python** | 3.12+ | [python.org/downloads](https://python.org/downloads/) |
| **Node.js** | 18+ | [nodejs.org](https://nodejs.org/) |
| **Git** | Any | [git-scm.com](https://git-scm.com/) |
| **Docker** | Any (optional) | [docker.com](https://docker.com/get-started/) |

**Verify installation:**

```bash
# Check Python
python --version        # → Python 3.12.x
# or on Windows:
py -3.12 --version

# Check Node.js
node --version          # → v18.x.x or higher

# Check Git
git --version           # → git version 2.x.x
```

---

## 2. Clone the Repo

```bash
git clone https://github.com/adithyasrivatsa/ENGRAM.git
cd ENGRAM
```

---

## 3. Configure API Keys

ENGRAM works in **two modes**:

### 🎭 Demo Mode (No API keys needed)

This is the default. Just run the app — it works out of the box!

```bash
cp .env.example .env
# That's it! DEMO_MODE=true is already set
```

### 🔑 Live Mode (With Letta API)

For the full experience with a real LLM agent:

1. **Get a Letta API key:**
   - Go to [app.letta.com](https://app.letta.com)
   - Sign up / Log in
   - Go to **API Keys** section
   - Click **Generate Key**
   - Copy the key (starts with `sk-let-...`)

2. **Edit your `.env` file:**

```bash
cp .env.example .env
```

Open `.env` in any text editor and update:

```bash
# Paste your Letta key here
LETTA_API_KEY=sk-let-YOUR_KEY_HERE

# Switch to live mode
DEMO_MODE=false

# Choose your model (Letta supports many)
LETTA_MODEL=openai/gpt-4.1
```

**Available models:**
- `openai/gpt-4.1` (recommended)
- `openai/gpt-4o`
- `anthropic/claude-sonnet-4-20250514`
- See [Letta docs](https://docs.letta.com/guides/build-with-letta/models/) for full list

> ⚠️ **IMPORTANT:** Never commit your `.env` file! It's already in `.gitignore`.

---

## 4. Start the Backend

```bash
# Navigate to the backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt
# (On Windows: py -3.12 -m pip install -r requirements.txt)

# Start the server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
# (On Windows: py -3.12 -m uvicorn main:app --reload --host 0.0.0.0 --port 8000)
```

**You should see:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:engram.agent: ⚡ No LETTA_API_KEY found — running in DEMO MODE
INFO:     Application startup complete.
```

**Quick test:**
```bash
curl http://localhost:8000/health
# → {"status":"healthy","service":"engram-backend","version":"1.0.0"}
```

Or just open http://localhost:8000/docs in your browser to see the interactive API docs.

---

## 5. Start the Frontend

Open a **new terminal** (keep the backend running):

```bash
# Navigate to the frontend directory
cd frontend

# Install Node.js dependencies
npm install

# Start the development server
npm run dev
```

**You should see:**
```
VITE v5.4.x ready in 425 ms
➜ Local: http://localhost:5173/
```

Open **http://localhost:5173** in your browser. You should see the ENGRAM dashboard! 🎉

---

## 6. Using the Dashboard

### Step-by-Step Demo Flow

1. **Enter a topic** in the text field
   - Examples: "AI agents for productivity", "startup growth hacks", "future of remote work"

2. **Select a platform** from the dropdown
   - Twitter/X, LinkedIn, Instagram, or TikTok

3. **Click "⚡ Generate Post"**
   - The agent generates a platform-optimized post
   - You'll see: post text, hashtags, prediction score, and agent reasoning

4. **Review the engagement metrics**
   - These are auto-simulated after each generation
   - Shows likes, comments, shares, reach, and a score breakdown

5. **Click "🧠 Train Agent on This Post"**
   - The agent stores the post + metrics in memory
   - Extracts patterns (best topics, tone, structure)
   - Shows what it learned

6. **Generate another post** — the agent will be better!
   - Compare Post #1 vs Post #5 vs Post #15
   - Watch the prediction score climb

7. **Click "📊 Insights"** in the navbar
   - See engagement charts over time
   - View discovered patterns
   - Read key learnings

---

## 7. Using the API Directly

You can call ENGRAM's API from any programming language. Here's how:

### Using cURL (Command Line)

```bash
# Generate a post
curl -X POST http://localhost:8000/generate_post \
  -H "Content-Type: application/json" \
  -d '{"topic": "AI agents", "platform": "twitter"}'

# Simulate engagement
curl -X POST http://localhost:8000/simulate_engagement \
  -H "Content-Type: application/json" \
  -d '{"post_text": "Your post text...", "platform": "twitter", "topic": "AI"}'

# Train the agent
curl -X POST http://localhost:8000/train \
  -H "Content-Type: application/json" \
  -d '{"post_text": "Your post text...", "topic": "AI", "platform": "twitter", "likes": 80, "comments": 13, "shares": 27, "reach": 744, "engagement_rate": 16.1}'

# Get insights
curl http://localhost:8000/insights

# Get post history
curl http://localhost:8000/history

# Reset the agent
curl -X POST http://localhost:8000/reset
```

### Using JavaScript (Browser / Node.js)

```javascript
// ==========================================
// Simple JavaScript API Client
// ==========================================

const API_URL = 'http://localhost:8000';

// --- Generate a post ---
async function generatePost(topic, platform) {
  const res = await fetch(`${API_URL}/generate_post`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, platform })
  });
  return await res.json();
}

// --- Simulate engagement ---
async function simulateEngagement(postText, platform, topic) {
  const res = await fetch(`${API_URL}/simulate_engagement`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      post_text: postText,
      platform: platform,
      topic: topic
    })
  });
  return await res.json();
}

// --- Train the agent ---
async function trainAgent(data) {
  const res = await fetch(`${API_URL}/train`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return await res.json();
}

// --- Get insights ---
async function getInsights() {
  const res = await fetch(`${API_URL}/insights`);
  return await res.json();
}

// ==========================================
// Example: Full improvement loop
// ==========================================
async function runDemo() {
  console.log('=== ENGRAM Demo ===\n');

  for (let i = 1; i <= 5; i++) {
    // 1. Generate a post
    const post = await generatePost('AI tools', 'twitter');
    console.log(`Post #${post.generation_number}: ${post.post_text.substring(0, 80)}...`);
    console.log(`  Prediction: ${post.prediction_score}/100 (Stage: ${post.learning_stage})`);

    // 2. Simulate engagement
    const engagement = await simulateEngagement(
      post.post_text, 'twitter', 'AI tools'
    );
    console.log(`  Likes: ${engagement.likes} | Comments: ${engagement.comments}`);

    // 3. Train the agent
    const training = await trainAgent({
      post_text: post.post_text,
      topic: 'AI tools',
      platform: 'twitter',
      likes: engagement.likes,
      comments: engagement.comments,
      shares: engagement.shares,
      reach: engagement.reach,
      engagement_rate: engagement.engagement_rate
    });
    console.log(`  Training: ${training.improvement_summary}\n`);
  }

  // 4. Check what the agent learned
  const insights = await getInsights();
  console.log('=== Agent Insights ===');
  console.log(`Total posts: ${insights.total_posts}`);
  console.log(`Best topics: ${insights.best_topics.join(', ')}`);
  console.log(`Trend: ${insights.trend}`);
}

runDemo();
```

### Using Python (requests)

```python
"""
==========================================
ENGRAM — Python API Client Example
==========================================
Run with: python demo.py
"""

import requests

API_URL = "http://localhost:8000"


def generate_post(topic: str, platform: str) -> dict:
    """Generate a social media post."""
    response = requests.post(f"{API_URL}/generate_post", json={
        "topic": topic,
        "platform": platform
    })
    return response.json()


def simulate_engagement(post_text: str, platform: str, topic: str) -> dict:
    """Simulate engagement metrics for a post."""
    response = requests.post(f"{API_URL}/simulate_engagement", json={
        "post_text": post_text,
        "platform": platform,
        "topic": topic
    })
    return response.json()


def train_agent(data: dict) -> dict:
    """Train the agent with post + engagement data."""
    response = requests.post(f"{API_URL}/train", json=data)
    return response.json()


def get_insights() -> dict:
    """Get the agent's learned patterns."""
    response = requests.get(f"{API_URL}/insights")
    return response.json()


# ==========================================
# Demo: Run 5 improvement cycles
# ==========================================
if __name__ == "__main__":
    print("🧠 ENGRAM Demo\n")

    for i in range(5):
        # Generate
        post = generate_post("AI agents", "twitter")
        print(f"Post #{post['generation_number']}: {post['post_text'][:80]}...")
        print(f"  Score: {post['prediction_score']}/100 | Stage: {post['learning_stage']}")

        # Simulate
        metrics = simulate_engagement(post["post_text"], "twitter", "AI agents")
        print(f"  Likes: {metrics['likes']} | Comments: {metrics['comments']}")

        # Train
        result = train_agent({
            "post_text": post["post_text"],
            "topic": "AI agents",
            "platform": "twitter",
            **{k: metrics[k] for k in ["likes", "comments", "shares", "reach", "engagement_rate"]}
        })
        print(f"  Summary: {result['improvement_summary']}\n")

    # Show final insights
    insights = get_insights()
    print("=" * 50)
    print(f"📊 Final Insights after {insights['total_posts']} posts:")
    print(f"   Best Topics: {insights['best_topics']}")
    print(f"   Trend: {insights['trend']}")
    print(f"   Summary: {insights['improvement_summary']}")
```

---

## 8. Docker Deployment

### Using Docker Compose (Easiest)

```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up -d --build

# Stop everything
docker-compose down

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Ports

| Service | Port | URL |
|---------|------|-----|
| Frontend | 3000 | http://localhost:3000 |
| Backend | 8000 | http://localhost:8000 |
| API Docs | 8000 | http://localhost:8000/docs |

---

## 9. Troubleshooting

### "Cannot reach the ENGRAM backend"
- Make sure the backend is running on port 8000
- Check if another service is using port 8000: `lsof -i :8000` (Mac/Linux) or `netstat -ano | findstr :8000` (Windows)

### "ModuleNotFoundError: No module named 'pydantic_core._pydantic_core'"
- You're using Python 3.13t (free-threaded). Use Python 3.12 instead:
  ```bash
  py -3.12 -m pip install -r requirements.txt
  py -3.12 -m uvicorn main:app --reload --port 8000
  ```

### "pip/python not recognized"
- On Windows, use `py` launcher: `py -3.12 -m pip install ...`
- Or add Python to your PATH

### Frontend shows blank page
- Clear browser cache and hard refresh (Ctrl+Shift+R)
- Check browser console for errors (F12)
- Ensure the backend is running and accessible

### Docker build fails
- Ensure Docker Desktop is running
- Try `docker-compose build --no-cache`
- Check that ports 3000 and 8000 are available

---

## 📚 Further Reading

- [Letta Documentation](https://docs.letta.com)
- [FastAPI Documentation](https://fastapi.tiangolo.com)
- [React Documentation](https://react.dev)
- [Recharts Documentation](https://recharts.org)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
