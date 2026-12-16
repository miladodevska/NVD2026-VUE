// Starts the finished app from week-4/, exactly like its main.js does
import { createApp } from 'vue'

import App from '@/App.vue'
import { router } from '@/router'
import api from '@/plugins/api'
import ui from '@/plugins/ui'

import { resetStorage, withFallback } from '../engine/bn'

export function bootApp() {
  resetStorage()
  const app = createApp(App)

  app.use(router)
  app.use(api, { baseURL: 'https://openlibrary.org' })
  app.use(ui)
  withFallback(app._context.provides.api)
  return { app, router }
}
