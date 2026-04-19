# =============================================================================
# ENGRAM — Frontend Dockerfile
# =============================================================================
# Multi-stage build for optimal image size:
#   Stage 1: Build the React app with Vite (~200MB, discarded)
#   Stage 2: Serve with Nginx Alpine (~25MB, final image)
#
# Build:  docker build -t engram-frontend ./frontend
# Run:    docker run -p 3000:3000 engram-frontend
# =============================================================================

# ===========================================================================
# Stage 1: Build — Install deps and build the React app
# ===========================================================================
FROM node:20-alpine AS build

# Set working directory
WORKDIR /app

# Accept build-time argument for API URL
# This gets embedded into the built JS by Vite
ARG VITE_API_URL=http://localhost:8000
ENV VITE_API_URL=$VITE_API_URL

# Copy package files first (for Docker layer caching)
# If package.json hasn't changed, Docker skips npm install
COPY package*.json ./

# Install dependencies (ci = clean install, faster than npm install)
RUN npm ci

# Copy the rest of the source code
COPY . .

# Build the production bundle (outputs to /app/dist)
RUN npm run build

# ===========================================================================
# Stage 2: Serve — Tiny Nginx image to serve static files
# ===========================================================================
FROM nginx:alpine

# Copy the built files from stage 1
COPY --from=build /app/dist /usr/share/nginx/html

# Copy our custom Nginx config (SPA routing, gzip, caching)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 3000 (Nginx listens here per our config)
EXPOSE 3000

# Start Nginx in foreground (required for Docker)
CMD ["nginx", "-g", "daemon off;"]
