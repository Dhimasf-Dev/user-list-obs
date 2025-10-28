import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: './src/setupTests.ts',
    testTimeout: 10000,
    poolOptions: {
      threads: {
        singleThread: true,
      },
    },
    deps: {
      inline: ['@mui/material', '@mui/icons-material', '@emotion/react', '@emotion/styled'],
    },
  },
})

