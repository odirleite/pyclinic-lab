import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// COOP/COEP headers enable SharedArrayBuffer (cross-origin isolation), which
// Pyodide uses for its interrupt buffer (infinite-loop timeout). Credentialless
// COEP still allows loading the Pyodide files from the CDN.
const isolationHeaders = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'credentialless',
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Pyodide is loaded from the official CDN at runtime (see usePythonRunner).
  optimizeDeps: { exclude: ['pyodide'] },
  server: { headers: isolationHeaders },
  preview: { headers: isolationHeaders },
})
