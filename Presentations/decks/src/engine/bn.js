// The sandbox the real BookNook gets instead of the browser's own title, storage and fetch
import { reactive } from 'vue'
import books from '../../../../week-4/public/books.json'
import { coverUri } from './covers'
import samples from './openlibrary-samples.json'

export { books }
const store = new Map()
const byCover = new Map(books.filter((b) => b.coverId).map((b) => [b.coverId, b.id]))

export const bn = reactive({ title: 'BookNook', offline: false })

globalThis.__bn = {
  get title() {
    return bn.title
  },
  set title(v) {
    bn.title = v
  },
  storage: {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  },
  fetch: async (url) => {
    if (url !== '/books.json') throw new Error(`Unexpected request: ${url}`)
    return { ok: true, json: async () => structuredClone(books) }
  },
  cover: (id, size = 'M') =>
    byCover.has(id) ? coverUri(byCover.get(id)) : `https://covers.openlibrary.org/b/id/${id}-${size}.jpg`,
}

export const resetStorage = () => store.clear()

// Searches go to the live Open Library. Without internet, saved answers step in.
export function withFallback(client) {
  const live = client.get.bind(client)
  client.defaults.timeout = 4000
  client.get = async (url, config) => {
    try {
      const res = await live(url, config)
      bn.offline = false
      return res
    } catch {
      bn.offline = true
      const q = config.params.q.toLowerCase()
      const all = Object.values(samples).flat()
      const words = q.split(/\s+/)
      const hits = all.filter((d) => words.every((w) => `${d.title} ${d.author_name?.join(' ')}`.toLowerCase().includes(w)))
      return { data: { docs: (hits.length ? hits : samples.dune).slice(0, 12) } }
    }
  }
}
