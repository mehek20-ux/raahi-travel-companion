
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico'],
      manifest: {
        name: 'RAAHI - Your AI Travel Companion',
        short_name: 'RAAHI',
        description:
          'Your AI-powered local travel companion. Compare routes and explore smarter journeys.',
        theme_color: '#397b52',
        background_color: '#f7faf6',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          {
            src: '/icons/raahi-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icons/raahi-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      },
      workbox: {
        navigateFallback: 'index.html'
      }
    })
  ]
})
