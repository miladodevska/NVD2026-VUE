import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import snippets from './plugins/snippets.js'
import booknook from './plugins/booknook.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(here, '../..')
const week = process.env.DECK ?? '4'

export default defineConfig({
  plugins: [
    booknook(path.join(root, `week-${week}`)),
    snippets(root, path.join(here, `src/week-${week}/snippets.js`)),
    vue(),
  ],
  resolve: {
    alias: {
      '#deck': path.join(here, `src/week-${week}/slides.js`),
      '#app': path.join(here, `src/week-${week}/app.js`),
      '@': path.join(root, `week-${week}/src`),
    },
    dedupe: ['vue', 'vue-router', 'pinia', 'axios'],
  },
  server: { fs: { allow: [root] } },
  build: {
    outDir: `dist/week-${week}`,
    assetsInlineLimit: 1e9,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: { output: { codeSplitting: false } },
  },
})
