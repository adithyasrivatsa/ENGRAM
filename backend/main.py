"""
=============================================================================
ENGRAM — Self-Improving Social Media Agent
=============================================================================
Main FastAPI application entry point.

This file bootstraps the entire backend:
  1. Creates the FastAPI app instance with metadata for docs
  2. Configures CORS so the React frontend can talk to us
  3. Mounts all route modules (posts, insights, etc.)
  4. Provides a health-check endpoint for Docker healthchecks

Run locally:
    uvicorn main:app --reload --host 0.0.0.0 --port 8000

Environment variables (set in .env):
    LETTA_API_KEY      — Your Letta platform API key (optional for demo mode)
    LETTA_MODEL        — LLM model to use (default: openai/gpt-4.1)
    LETTA_BASE_URL     — Letta API base URL (default: https://api.letta.com)
    DEMO_MODE          — Set to "true" to use mock Letta (no API key needed)
=============================================================================
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# ---------------------------------------------------------------------------
# Load environment variables from .env file at startup
# This lets us keep secrets out of source code
# ---------------------------------------------------------------------------
load_dotenv()

# ---------------------------------------------------------------------------
# Import our route modules
# These contain all the API endpoints for post generation, training, etc.
# ---------------------------------------------------------------------------
from routes.posts import router as posts_router

# ---------------------------------------------------------------------------
# Create the FastAPI application
# ---------------------------------------------------------------------------
app = FastAPI(
    title="ENGRAM API",
    description=(
        "🧠 ENGRAM — Self-Improving Social Media Agent. "
        "An AI agent that learns from past posts, adapts strategy, "
        "and improves outputs over time using Letta's persistent memory."
    ),
    version="1.0.0",
    docs_url="/docs",       # Swagger UI at /docs
    redoc_url="/redoc",     # ReDoc at /redoc
)

# ---------------------------------------------------------------------------
# CORS Middleware Configuration
# ---------------------------------------------------------------------------
# We need CORS so the React frontend (running on port 3000) can make
# requests to this backend (running on port 8000). Without this,
# browsers will block cross-origin requests.
app.add_middleware(
    CORSMiddleware,
    # Allow requests from these origins (frontend URLs)
    allow_origins=[
        "http://localhost:3000",       # Docker frontend
        "http://localhost:5173",       # Vite dev server
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173",
        "*",                           # Allow all for hackathon demo
    ],
    allow_credentials=True,            # Allow cookies/auth headers
    allow_methods=["*"],               # Allow all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],               # Allow all headers
)

# ---------------------------------------------------------------------------
# Mount Route Modules
# ---------------------------------------------------------------------------
# All post-related endpoints (generate, train, simulate, insights)
# are grouped under the posts router with no prefix (they define their own)
app.include_router(posts_router, tags=["Posts & Agent"])

# ---------------------------------------------------------------------------
# Health Check Endpoint
# ---------------------------------------------------------------------------
# Used by Docker healthchecks and monitoring to verify the service is alive
@app.get(
    "/health",
    tags=["System"],
    summary="Health check",
    description="Returns OK if the backend is running. Used by Docker healthchecks.",
)
async def health_check():
    """
    Simple health check — if this responds, the server is up.
    Docker uses this to know when the container is ready.
    """
    return {
        "status": "healthy",
        "service": "engram-backend",
        "version": "1.0.0"
    }


# ---------------------------------------------------------------------------
# Root Endpoint
# ---------------------------------------------------------------------------
@app.get(
    "/",
    tags=["System"],
    summary="API root",
)
async def root():
    """
    Welcome message and API overview.
    Useful for quick verification that the API is reachable.
    """
    return {
        "name": "🧠 ENGRAM API",
        "tagline": "Memory is the product.",
        "version": "1.0.0",
        "docs": "/docs",
        "endpoints": {
            "generate_post": "POST /generate_post",
            "simulate_engagement": "POST /simulate_engagement",
            "train": "POST /train",
            "insights": "GET /insights",
            "history": "GET /history",
            "health": "GET /health",
        }
    }
