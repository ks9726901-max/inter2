import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // Ensure absolute asset paths work correctly on Cloudflare Pages
  base: '/',

  build: {
    // Output directory (must match Cloudflare Pages "Output Directory" setting)
    outDir: 'dist',

    // Disable source maps in production (smaller bundle, hides source)
    sourcemap: false,

    // Raise chunk warning threshold to suppress warnings for vendor bundles
    chunkSizeWarningLimit: 600,

    // All hashed assets go into /assets/
    assetsDir: 'assets',

    rollupOptions: {
      output: {
        /**
         * Rolldown (Vite 8) requires manualChunks to be a *function*.
         * The function receives a module id and returns a chunk name (string)
         * or undefined (to let Rolldown decide).
         */
        manualChunks(id) {
          // Put React + React-DOM into their own vendor chunk
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'vendor-react';
          }
          // Framer Motion gets its own chunk (it's large)
          if (id.includes('node_modules/framer-motion/')) {
            return 'vendor-motion';
          }
          // Lucide React icons get their own chunk
          if (id.includes('node_modules/lucide-react/')) {
            return 'vendor-icons';
          }
        },

        // Deterministic, content-hashed filenames (great for CDN caching)
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },

  // Development server
  server: {
    port: 5173,
    strictPort: false,
  },

  // `vite preview` server (mimics static host, useful for local CF Pages testing)
  preview: {
    port: 4173,
    strictPort: false,
  },
})
