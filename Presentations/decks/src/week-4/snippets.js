// Code on the slides. Everything with `file` is read from the repo at build time.
export default {
  drill: { file: 'week-3/src/components/BookList.vue', lines: '1-2,10-23', path: 'src/components/BookList.vue' },
  provide: { file: 'week-4/src/App.vue', lines: '1-10' },
  inject: { file: 'week-4/src/components/BookCardGrid.vue', lines: '1-3,13-18,27-29,35-38' },
  api: { file: 'week-4/src/plugins/api.js', strip: true },
  useApi: { file: 'week-4/src/composables/useBookSearch.js', lines: '1-8' },
  main: { file: 'week-4/src/main.js' },
  mainWrong: {
    file: 'week-4/src/main.js',
    edit: (rows) => {
      const t = rows.map((r) => r.t)
      t.splice(13, 1)
      t.splice(9, 0, "app.mount('#app')", '')
      return t.slice(0, 15).map((x, i) => ({ n: i + 1, t: x }))
    },
  },
  ui: { file: 'week-4/src/plugins/ui.js' },
  search: { file: 'week-4/src/composables/useBookSearch.js', lines: '18-33' },
  dynamic: { file: 'week-4/src/components/BookList.vue', lines: '1-4,10-12,14-22' },
  mixin: {
    path: 'src/views/ShelfPage.vue',
    code: `<script>
import { shelfMixin } from '@/mixins/shelf'
import { searchMixin } from '@/mixins/search'

export default {
  mixins: [shelfMixin, searchMixin],
}
</script>

<template>
  <p>{{ books.length }} books</p>
  <p>{{ error }}</p>
</template>`,
  },
  composable: {
    path: 'src/views/ShelfPage.vue',
    code: `<script setup>
import { useBooks } from '@/composables/useBooks'
import { useBookSearch } from '@/composables/useBookSearch'

const { books, error: shelfError } = useBooks()
const { results, error: searchError } = useBookSearch()
</script>

<template>
  <p>{{ books.length }} books</p>
  <p>{{ shelfError }}</p>
</template>`,
  },
  routes: { file: 'week-4/src/router/index.js', lines: '4-27', cols: 87 },
  layout: { file: 'week-4/src/App.vue', lines: '12-26' },
  after: { file: 'week-4/src/router/index.js', lines: '29-36' },
  bookRoute: { file: 'week-4/src/router/index.js', lines: '12-20', cols: 64 },
  bookView: { file: 'week-4/src/views/BookDetailView.vue', lines: '1-11', cols: 64 },
  nestedRoute: { file: 'week-4/src/router/index.js', lines: '12-20', cols: 64 },
  nestedView: { file: 'week-4/src/views/BookDetailView.vue', lines: '13-25', cols: 64 },
  lazy: { file: 'week-4/src/router/index.js', lines: '1-11', cols: 61 },
  push: { file: 'week-4/src/views/DiscoverView.vue' },
}
