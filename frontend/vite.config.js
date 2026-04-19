// =============================================================================
// ENGRAM — Vite Configuration
// =============================================================================
// Vite is our build tool. It provides:
//   - Lightning-fast HMR (Hot Module Replacement) in dev
//   - Optimized production builds
//   - Built-in env variable handling (VITE_ prefix)
// =============================================================================

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // React plugin for JSX support and Fast Refresh
  plugins: [react()],

  // Dev server configuration
  server: {
    port: 5173,         // Dev server port
    host: true,         // Listen on all interfaces (for Docker)
    strictPort: true,   // Fail if port is in use (don't auto-increment)
  },

  // Build configuration
  build: {
    outDir: 'dist',     // Output directory for production build
    sourcemap: false,   // No sourcemaps in production (smaller bundle)
  },

  // Environment variable prefix
  // Only variables starting with VITE_ are exposed to the frontend
  // This prevents accidentally leaking sensitive env vars
  envPrefix: 'VITE_',
})
