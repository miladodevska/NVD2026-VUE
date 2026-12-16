// Starts the finished app from week-5/, exactly like its main.js does
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from '@/App.vue'
import { router } from '@/router'
import api from '@/plugins/api'
import ui from '@/plugins/ui'
import { useShelfStore } from '@/stores/shelf'
import { resetStorage, withFallback } from '../engine/bn'

export function bootApp() {
  resetStorage()
  const app = createApp(App)
  const pinia = createPinia()
  app.use(pinia)
  app.use(router)
  app.use(api, { baseURL: 'https://openlibrary.org' })
  app.use(ui)
  withFallback(app._context.provides.api)

  useShelfStore(pinia).$subscribe((mutation, state) => {
    globalThis.__bn.storage.setItem('booknook', JSON.stringify(state.books))
  })
  return { app, router, pinia }
}
