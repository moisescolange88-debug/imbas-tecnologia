import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  test: {
    environment: 'jsdom',
  },
  resolve: {
    alias: {
      'server-only': require.resolve('next/dist/compiled/server-only/empty'),
      '@': path.resolve(__dirname, '.'),
    },
  },
})
