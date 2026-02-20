import dns from 'node:dns'

import type { UserConfig } from 'vite'
import { defineConfig } from 'vite'

import redwood from '@redwoodjs/vite'

// So that Vite will load on localhost instead of `127.0.0.1`.
// See: https://vitejs.dev/config/server-options.html#server-host.
dns.setDefaultResultOrder('verbatim')

console.log('building vite config')

const viteConfig: UserConfig = {
  plugins: [redwood()],
  build: {
    rollupOptions: {
      output: {
        chunkFileNames: (chunkInfo) => {
          console.log('chunkInfo', chunkInfo)

          if (chunkInfo.name.endsWith('Page')) {
            return 'assets/page-[name]-[hash].js'
          }

          return 'assets/not-a-page-[name]-[hash].js'
        },
      },
    },
  },
}

export default defineConfig(viteConfig)
