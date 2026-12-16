// Code on the slides. Everything with `file` is read from the repo at build time.
const renumber = (texts) => texts.map((t, i) => ({ n: i + 1, t }))

export default {
  askParent: { file: 'week-3/src/components/BookCard.vue', lines: '1-2,15-19,27,33-36', path: 'src/components/BookCard.vue' },
  askApp: { file: 'week-4/src/components/BookCardGrid.vue', lines: '1-2,14-18,29,35-38' },
  askStore: { file: 'week-5/src/components/BookCardGrid.vue', lines: '1-2,14-18,29,35-38' },
  inside: { file: 'week-4/src/composables/useBooks.js', lines: '1-15', cols: 66 },
  outside: {
    file: 'week-4/src/composables/useBooks.js',
    lines: '1-16',
    edit: (rows) => {
      const t = rows.map((r) => r.t)
      t.splice(3, 1)
      t.splice(2, 0, 'const books = ref([])', '')
      return renumber(t)
    },
  },
  options: {
    path: 'src/App.vue',
    code: `<script>
export default {
  data() {
    return { books: [] }
  },

  computed: {
    allRead() {
      return this.books.every((book) => book.status === 'read')
    },
  },

  methods: {
    removeBook(id) {
      this.books = this.books.filter((book) => book.id !== id)
    },
  },
}
</script>`,
  },
  store: { file: 'week-5/src/stores/shelf.js', lines: '1-5,8-10,20-21,24-26,44-46,61-62', cols: 73 },
  main: { file: 'week-5/src/main.js', lines: '10-22', cols: 73 },
  follow: { file: 'week-5/src/stores/shelf.js', lines: '3-5,8,10-11,14,17-19,24,26,31-34,44-46,61-62', cols: 73 },
  refsRight: { file: 'week-5/src/App.vue', lines: '1-11' },
  refsWrong: {
    file: 'week-5/src/App.vue',
    lines: '1-10',
    edit: (rows) => {
      const t = rows.map((r) => r.t)
      t[7] = '  const { stats } = shelf'.trim()
      t.splice(2, 1)
      return renumber(t)
    },
  },
  allRead: { file: 'week-5/src/views/ShelfView.vue', lines: '10-23', cols: 61 },
  discover: { file: 'week-5/src/stores/discover.js', cols: 73 },
  panel: { file: 'week-5/src/components/DiscoverPanel.vue', lines: '1-12', cols: 73 },
  guard: { file: 'week-5/src/router/index.js', lines: '13-23', cols: 67 },
}
