// Lets the real BookNook (week-N/src) run inside a slide. The course code is used as is;
// only its browser globals are swapped, so it can't touch the deck's URL, title or storage.
import path from 'node:path'
import fs from 'node:fs'

export default function booknook(app) {
  const src = path.join(app, 'src')
  return {
    name: 'booknook-in-a-slide',
    enforce: 'pre',
    resolveId: (id) => (id === 'virtual:booknook.css' ? '\0booknook.css' : null),
    load(id) {
      if (id !== '\0booknook.css') return
      const css = fs.readFileSync(path.join(src, 'assets/main.css'), 'utf8')
      return `.booknook {\n${css
        .replace(':root {', '& {')
        .replace('body {', '& .bn-body {')
        .replace('#app {', '& .bn-app {')}\n}`
    },
    transform(code, id) {
      const file = id.split('?')[0]
      if (!file.startsWith(src)) return
      if (file.endsWith('utils/cover.js')) {
        return 'export const coverUrl = (id, size) => globalThis.__bn.cover(id, size)'
      }
      if (file.endsWith('.js')) {
        return code
          .replaceAll('createWebHistory', 'createMemoryHistory')
          .replaceAll('document.title', 'globalThis.__bn.title')
          .replaceAll('localStorage', 'globalThis.__bn.storage')
          .replaceAll('fetch(', 'globalThis.__bn.fetch(')
      }
    },
  }
}
