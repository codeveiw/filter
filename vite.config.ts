import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Path aliases for clean imports: import { Button } from '@/components/ui'
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    host: true, // Expose to network for device testing
  },
  build: {
    // Capacitor requires assets in dist/
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        // Split vendor chunks for better caching
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router'],
          forms: ['react-hook-form', 'zod', '@hookform/resolvers'],
          dates: ['date-fns'],
          icons: ['react-icons'],
        },
      },
    },
  },
})
