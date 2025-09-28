import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['@wagmi/connectors', '@wagmi/core', 'wagmi', 'viem']
  },
  build: {
    rollupOptions: {
      external: ['@wagmi/connectors', '@wagmi/core', 'wagmi', 'viem']
    }
  }
})
