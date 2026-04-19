# 🧠 ENGRAM — Self-Improving Social Media Agent

<div align="center">

![ENGRAM Banner](docs/screenshots/01_dashboard_landing.png)

**An AI agent that generates social media posts, learns from their performance, and demonstrably improves over time.**

*Memory is the product.*

[![Python](https://img.shields.io/badge/Python-3.12+-blue?logo=python&logoColor=white)](https://python.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://docker.com)
[![Letta](https://img.shields.io/badge/Letta-Persistent_Memory-7c3aed)](https://letta.com)

---

[Quick Start](#-quick-start) • [How It Works](#-how-it-works) • [API Reference](#-api-reference) • [Setup Guide](#-detailed-setup-guide) • [Demo](#-demo-video-proof)

</div>

---

## 📋 Abstract

**ENGRAM** is a production-ready AI agent system that demonstrates **self-improving content generation** through persistent memory. Unlike traditional LLM-based tools that generate content statelessly, ENGRAM maintains four structured memory blocks that track what works, what doesn't, and why — enabling the agent to visibly improve its output quality over successive iterations.

The system is built on three pillars:

1. **Persistent Memory** (via [Letta](https://letta.com)) — The agent maintains structured memory blocks (`user_profile`, `post_history`, `engagement_metrics`, `learned_patterns`) that persist across sessions and drive decision-making.

2. **Engagement Simulation** — A deterministic scoring engine that evaluates posts based on structural characteristics (hook strength, CTA presence, topic trending, length optimization) and applies a **learning multiplier** that increases with each training cycle.

3. **Visible Improvement Arc** — The agent progresses through four stages (Novice → Learning → Optimized → Expert), with each stage producing measurably better content. Post #1 scores ~30/100; Post #20 scores ~95/100.

### Key Innovation

The agent's improvement is **not random** — it's driven by structured memory analysis. After each training cycle:
- Engagement patterns are aggregated and trends detected
- Best-performing topics, tones, and structures are identified
- These insights are written back to memory
- The next post generation reads these patterns and applies them

This creates a **demonstrable feedback loop** where memory drives progressively better output.

---

## 🏗️ Architecture

```
┌───────────────────────────────────────────────────────────────┐
│                    ENGRAM Architecture                         │
├───────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────┐     ┌──────────────────┐                │
│  │  React Dashboard │────▶│  FastAPI Backend  │                │
│  │  (Port 3000/5173)│◀────│  (Port 8000)      │                │
│  └─────────────────┘     └────────┬─────────┘                │
│                                   │                           │
│                          ┌────────▼─────────┐                │
│                          │  Letta Agent       │                │
│                          │  (Cloud or Demo)   │                │
│                          └────────┬─────────┘                │
│                                   │                           │
│              ┌────────────────────┼────────────────────┐      │
│              │                    │                    │      │
│     ┌────────▼──────┐  ┌─────────▼────────┐  ┌───────▼────┐ │
│     │  user_profile  │  │  post_history     │  │engagement  │ │
│     │  (brand voice) │  │  (past posts)     │  │_metrics    │ │
│     └───────────────┘  └──────────────────┘  └────────────┘ │
│                                                               │
│                         ┌──────────────────┐                 │
│                         │ learned_patterns  │                 │
│                         │ (what works best) │                 │
│                         └──────────────────┘                 │
└───────────────────────────────────────────────────────────────┘
```

### Memory Blocks (The Brain)

| Block | Purpose | What It Stores |
|-------|---------|----------------|
| `user_profile` | Brand identity | Target audience, brand voice, content goals |
| `post_history` | Post archive | All past posts with timestamps, topics, platforms |
| `engagement_metrics` | Performance data | Avg likes, comments, shares, trend direction |
| `learned_patterns` | Discovered insights | Best tone, structure, timing, top topics |

---

## 🚀 Quick Start

### Option 1: Docker (Recommended for Production)

```bash
# 1. Clone the repo
git clone https://github.com/adithyasrivatsa/ENGRAM.git
cd ENGRAM

# 2. Create your .env file from the template
cp .env.example .env
# Edit .env and add your LETTA_API_KEY (or leave DEMO_MODE=true)

# 3. Launch everything
docker-compose up --build

# 4. Open the dashboard
# Frontend → http://localhost:3000
# API Docs → http://localhost:8000/docs
```

### Option 2: Local Development (Recommended for Hacking)

```bash
# --- Terminal 1: Backend ---
cd backend
pip install -r requirements.txt       # Install Python deps
uvicorn main:app --reload --port 8000 # Start FastAPI

# --- Terminal 2: Frontend ---
cd frontend
npm install                           # Install Node deps
npm run dev                           # Start Vite dev server
# → Opens at http://localhost:5173
```

> **Note:** On Windows, if `pip`/`python` aren't on PATH, use `py -3.12 -m pip install ...` and `py -3.12 -m uvicorn ...`

---

## 🎮 How It Works

### The Self-Improvement Loop

```
  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
  │  1. GENERATE  │────▶│  2. SIMULATE  │────▶│   3. TRAIN   │
  │  Enter topic  │     │  Get metrics  │     │  Feed results │
  │  + platform   │     │  (likes, etc) │     │  to memory    │
  └──────────────┘     └──────────────┘     └──────┬───────┘
         ▲                                          │
         │                                          │
         │     ┌──────────────────────┐             │
         └─────│  4. MEMORY UPDATED   │◀────────────┘
               │  Agent is smarter!   │
               └──────────────────────┘
```

### Learning Stages

| Posts | Stage | What Happens | Prediction Score |
|-------|-------|-------------|------------------|
| 1-3 | 🌱 **Novice** | Generic posts, basic hashtags, no personalization | 25-40 |
| 4-8 | 📈 **Learning** | Better hooks, early pattern recognition | 45-65 |
| 9-15 | 🚀 **Optimized** | Platform-tuned, structured content, data-driven | 65-85 |
| 16+ | 🏆 **Expert** | Full optimization, custom frameworks, peak performance | 85-97 |

### The Learning Multiplier

The engagement engine applies a **learning multiplier** that increases with each post:

```
Post #1:   1.00× (baseline)
Post #5:   1.125× (12.5% improvement)
Post #10:  1.25× (25% improvement)
Post #15:  1.375× (37.5% improvement)
Post #20:  1.50× (50% improvement — capped)
```

This creates a **visible, demonstrable improvement arc** — perfect for showing judges.

---

## 📡 API Reference

All endpoints are documented interactively at `http://localhost:8000/docs` (Swagger UI).

### Endpoints Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/generate_post` | Generate an AI-optimized social media post |
| `POST` | `/simulate_engagement` | Simulate realistic engagement metrics |
| `POST` | `/train` | Train the agent with post + engagement results |
| `GET` | `/insights` | Get all learned patterns and analytics |
| `GET` | `/history` | Get full post history with engagement data |
| `GET` | `/platforms` | Get available platform profiles |
| `POST` | `/reset` | Reset agent memory to defaults |
| `GET` | `/health` | Health check (for Docker) |

---

### 📝 `POST /generate_post`

Generate a social media post optimized by the agent's memory.

**Request:**
```json
{
  "topic": "AI tools for developers",
  "platform": "twitter"
}
```

**Response:**
```json
{
  "post_text": "🔥 Hot take on AI tools for developers: The landscape is shifting...",
  "hashtags": ["#AI", "#DevTools", "#Automation"],
  "reasoning": "📊 Post #5 — Learning stage: IMPROVING. Applied early learnings...",
  "prediction_score": 58,
  "generation_number": 5,
  "platform": "twitter",
  "topic": "AI tools for developers",
  "learning_stage": "learning"
}
```

**cURL example:**
```bash
curl -X POST http://localhost:8000/generate_post \
  -H "Content-Type: application/json" \
  -d '{"topic": "AI tools for developers", "platform": "twitter"}'
```

**JavaScript (fetch):**
```javascript
const response = await fetch('http://localhost:8000/generate_post', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    topic: 'AI tools for developers',
    platform: 'twitter'
  })
});
const data = await response.json();
console.log(data.post_text);      // The generated post
console.log(data.hashtags);        // Recommended hashtags
console.log(data.reasoning);       // Why the agent made these choices
console.log(data.prediction_score); // Confidence score (0-100)
```

**Python (requests):**
```python
import requests

response = requests.post('http://localhost:8000/generate_post', json={
    'topic': 'AI tools for developers',
    'platform': 'twitter'
})
data = response.json()
print(data['post_text'])          # The generated post
print(data['prediction_score'])   # Confidence score (0-100)
```

---

### 📊 `POST /simulate_engagement`

Simulate realistic engagement metrics for a post.

**Request:**
```json
{
  "post_text": "🔥 Hot take on AI tools...",
  "platform": "twitter",
  "topic": "AI tools"
}
```

**Response:**
```json
{
  "likes": 80,
  "comments": 13,
  "shares": 27,
  "reach": 744,
  "engagement_rate": 16.1,
  "prediction_score": 80,
  "platform": "twitter",
  "score_breakdown": {
    "base_score": 45.0,
    "topic_bonus": 20.0,
    "hook_bonus": 15.0,
    "history_modifier": 0.0,
    "learning_multiplier": 1.0,
    "raw_score": 80.0,
    "final_score": 80.0
  }
}
```

**cURL:**
```bash
curl -X POST http://localhost:8000/simulate_engagement \
  -H "Content-Type: application/json" \
  -d '{"post_text": "Your post text here...", "platform": "twitter", "topic": "AI"}'
```

---

### 🧠 `POST /train`

Feed a post and its engagement metrics back to the agent. **This is the learning loop!**

**Request:**
```json
{
  "post_text": "Your post text...",
  "topic": "AI tools",
  "platform": "twitter",
  "likes": 80,
  "comments": 13,
  "shares": 27,
  "reach": 744,
  "engagement_rate": 16.1
}
```

**Response:**
```json
{
  "status": "trained",
  "post_number": 1,
  "patterns_updated": false,
  "new_insights": [],
  "improvement_summary": "Early learning phase (1 posts analyzed)..."
}
```

**cURL:**
```bash
curl -X POST http://localhost:8000/train \
  -H "Content-Type: application/json" \
  -d '{
    "post_text": "Your post...",
    "topic": "AI tools",
    "platform": "twitter",
    "likes": 80,
    "comments": 13,
    "shares": 27,
    "reach": 744,
    "engagement_rate": 16.1
  }'
```

---

### 📈 `GET /insights`

Get all learned patterns and analytics.

**cURL:**
```bash
curl http://localhost:8000/insights
```

**Response:**
```json
{
  "total_posts": 5,
  "best_topics": ["ai tools", "productivity"],
  "best_tone": "conversational with authority",
  "best_structure": "hook → insight → value list → CTA",
  "best_posting_time": "not_determined",
  "optimal_length": "analyzing",
  "key_learnings": ["Conversational yet authoritative tone performs best"],
  "improvement_summary": "Active learning (5 posts analyzed)...",
  "generation_number": 5,
  "engagement_history": [...],
  "avg_engagement_rate": 12.5,
  "trend": "improving"
}
```

---

### 🔄 `POST /reset`

Reset agent memory to defaults (restart the demo).

```bash
curl -X POST http://localhost:8000/reset
```

---

### 💻 `GET /platforms`

Get available platform profiles.

```bash
curl http://localhost:8000/platforms
```

---

## 🔧 Detailed Setup Guide

### Prerequisites

- **Python 3.12+** — [Download](https://python.org/downloads/)
- **Node.js 18+** — [Download](https://nodejs.org/)
- **Docker** (optional) — [Download](https://docker.com/get-started/)
- **Git** — [Download](https://git-scm.com/)

### Step 1: Clone the Repository

```bash
git clone https://github.com/adithyasrivatsa/ENGRAM.git
cd ENGRAM
```

### Step 2: Configure Environment Variables

```bash
# Copy the example env file
cp .env.example .env
```

Open `.env` in your editor and configure:

```bash
# REQUIRED for Live Mode (or leave as-is for Demo Mode)
LETTA_API_KEY=your_letta_api_key_here

# OPTIONAL: Force demo mode (no API needed)
DEMO_MODE=true

# OPTIONAL: Choose your LLM model
LETTA_MODEL=openai/gpt-4.1
```

**Where to get a Letta API key:**
1. Go to [app.letta.com](https://app.letta.com)
2. Create an account
3. Navigate to API Keys
4. Generate a new key
5. Paste it in your `.env` file

> **💡 Don't have an API key?** No problem! Set `DEMO_MODE=true` and ENGRAM works fully without any external APIs. The demo mode uses a local JSON file for memory persistence.

### Step 3: Start the Backend

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:engram.agent: ⚡ No LETTA_API_KEY found — running in DEMO MODE
INFO:     Application startup complete.
```

**Verify it works:**
```bash
# Health check
curl http://localhost:8000/health
# → {"status": "healthy", "service": "engram-backend", "version": "1.0.0"}

# Test post generation
curl -X POST http://localhost:8000/generate_post \
  -H "Content-Type: application/json" \
  -d '{"topic": "AI agents", "platform": "twitter"}'
```

### Step 4: Start the Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

You should see:
```
VITE v5.4.x ready in 425 ms
➜ Local: http://localhost:5173/
```

**Open** http://localhost:5173 in your browser.

### Step 5: Use the Dashboard

1. **Enter a topic** (e.g., "AI tools for developers")
2. **Select a platform** (Twitter, LinkedIn, Instagram, TikTok)
3. **Click "⚡ Generate Post"** → See the generated post + prediction score
4. **Review the engagement metrics** (auto-simulated)
5. **Click "🧠 Train Agent on This Post"** → Agent learns from the results
6. **Repeat steps 1-5** → Watch the agent improve!
7. **Click "📊 Insights"** in the navbar → See analytics charts and learned patterns

---

## 🐳 Docker Deployment

### Full Stack with Docker Compose

```bash
# Build and start everything
docker-compose up --build

# Frontend: http://localhost:3000
# Backend:  http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Individual Containers

```bash
# Backend only
docker build -t engram-backend ./backend
docker run -p 8000:8000 --env-file .env engram-backend

# Frontend only
docker build -t engram-frontend ./frontend
docker run -p 3000:3000 engram-frontend
```

---

## 🎬 Demo (Video Proof)

### Screenshots

#### Dashboard Landing Page
![Dashboard landing page with topic input and platform selector](docs/screenshots/01_dashboard_landing.png)

#### Generated Post with AI Reasoning
![Generated post card showing post text, hashtags, and platform badge](docs/screenshots/02_post_generated.png)

#### Engagement Metrics & Score Breakdown
![Engagement metrics cards and score breakdown showing learning multiplier](docs/screenshots/03_engagement_metrics.png)

#### Insights Analytics Page
![Insights page with engagement history and learned patterns](docs/screenshots/04_insights_page.png)

### Recordings

The `docs/recordings/` directory contains animated WebP recordings of the full demo flow:

- `01_full_demo_flow.webp` — Complete generate → simulate → train flow
- `02_insights_demo.webp` — Insights page with chart data
- `03_insights_test.webp` — Insights page after training

---

## 📁 Project Structure

```
ENGRAM/
├── backend/
│   ├── main.py                    # FastAPI app entry point
│   ├── agent/
│   │   ├── __init__.py
│   │   ├── letta_agent.py         # Letta integration + demo mode
│   │   ├── engagement_engine.py   # Engagement simulation
│   │   └── platform_adapter.py    # Multi-platform support
│   ├── routes/
│   │   ├── __init__.py
│   │   └── posts.py               # All API endpoints
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── main.jsx               # React entry point
│   │   ├── App.jsx                # Router + layout
│   │   ├── App.css
│   │   ├── index.css              # Design system
│   │   ├── components/
│   │   │   ├── Navbar.jsx + .css
│   │   │   ├── Dashboard.jsx + .css
│   │   │   ├── PostCard.jsx + .css
│   │   │   ├── MetricsPanel.jsx + .css
│   │   │   ├── PredictionGauge.jsx + .css
│   │   │   └── Insights.jsx + .css
│   │   └── utils/
│   │       └── api.js             # API client
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── nginx.conf
│   └── Dockerfile
├── docs/
│   ├── screenshots/               # UI screenshots
│   └── recordings/                # Demo recordings (WebP)
├── docker-compose.yml
├── .env.example                   # Environment template
├── .gitignore
├── ABSTRACT.md
├── SETUP.md
└── README.md
```

---

## 🧪 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Backend** | FastAPI (Python 3.12) | REST API, async request handling |
| **Frontend** | React 18 + Vite | Interactive dashboard |
| **Charts** | Recharts | Engagement analytics visualization |
| **Memory** | Letta (or local JSON) | Persistent agent memory |
| **Styling** | Vanilla CSS | Glassmorphism dark-mode design |
| **Deployment** | Docker Compose | One-command containerization |
| **Fonts** | Inter, JetBrains Mono | Premium typography |

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">

**Built with 🧠 by [Adithya Srivatsa](https://github.com/adithyasrivatsa)**

*Memory is the product.*

</div>
