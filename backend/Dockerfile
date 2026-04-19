# =============================================================================
# ENGRAM — Backend Dockerfile
# =============================================================================
# Multi-stage isn't needed here since Python doesn't have a build step.
# We use python:3.12-slim for a small image size (~150MB).
#
# Build:  docker build -t engram-backend ./backend
# Run:    docker run -p 8000:8000 --env-file .env engram-backend
# =============================================================================

# --- Base image: Python 3.12 slim (Debian-based, minimal) ---
FROM python:3.12-slim

# --- Set working directory inside the container ---
WORKDIR /app

# --- Copy requirements first (for Docker layer caching) ---
# This means if we only change code (not dependencies), Docker
# won't re-install packages — much faster rebuilds!
COPY requirements.txt .

# --- Install Python dependencies ---
# --no-cache-dir: Don't store pip's cache (smaller image)
RUN pip install --no-cache-dir -r requirements.txt

# --- Copy the rest of the application code ---
COPY . .

# --- Create the data directory for demo mode memory persistence ---
RUN mkdir -p /app/data

# --- Expose port 8000 for FastAPI ---
EXPOSE 8000

# --- Health check so Docker knows when we're ready ---
HEALTHCHECK --interval=30s --timeout=10s --retries=3 \
    CMD python -c "import httpx; httpx.get('http://localhost:8000/health')" || exit 1

# --- Start the server ---
# --host 0.0.0.0: Listen on all interfaces (required for Docker)
# --port 8000: Match the EXPOSE above
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
