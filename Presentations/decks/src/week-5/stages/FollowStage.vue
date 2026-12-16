<script setup>
// Slow motion: the real store changes at once, the slide reveals it one station at a time
import { computed, inject, onBeforeUnmount, ref, watch } from 'vue'
import BookCover from '../../engine/BookCover.vue'
import { demoShelf } from '../demoStore'
const props = defineProps({ step: { type: Number, default: 0 } })
const { spot } = inject('deck')
const { shelf } = demoShelf(4)

const snap = () => shelf.books.map(({ id, title, status }) => ({ id, title, status }))
const state = ref(snap())
const stats = ref({ ...shelf.stats })
const page = ref(snap())
const pageStats = ref({ ...shelf.stats })
const at = ref(null)
const call = ref('')
const STOPS = ['action', 'state', 'getters', 'page']
const LINES = { setStatus: [31, 34], remove: [44, 46], state: [4, 8], getters: [10, 19] }
let alive = true
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

let last = Promise.resolve()
const queue = (job) => (last = last.then(() => alive && job()))
async function run(name, ...args) {
  if (at.value) return
  const short = args.map((a) => `'${a}'`).join(', ')
  call.value = `shelf.${name}(${short})`
  at.value = 'action'
  spot.value = LINES[name]
  await wait(1100)
  if (!alive) return
  shelf[name](...args)
  at.value = 'state'
  spot.value = LINES.state
  state.value = snap()
  await wait(1100)
  if (!alive) return
  at.value = 'getters'
  spot.value = LINES.getters
  stats.value = { ...shelf.stats }
  await wait(1100)
  if (!alive) return
  at.value = 'page'
  page.value = snap()
  pageStats.value = { ...shelf.stats }
  await wait(900)
  if (!alive) return
  at.value = null
  spot.value = null
}
const toggle = (b) => run('setStatus', b.id, b.status === 'read' ? 'want' : 'read')
watch(() => props.step, (s) => {
  if (s === 1) queue(() => page.value[2] && toggle(page.value[2]))
  if (s === 2) queue(() => page.value.length > 1 && run('remove', page.value.at(-1).id))
})
onBeforeUnmount(() => (alive = false))
const readers = computed(() => `${pageStats.value.read} of ${pageStats.value.total} read`)
</script>

<template>
  <div class="s-card ui" :class="{ hot: at === 'page' }">
    <header>{{ readers }}</header>
    <TransitionGroup name="c" tag="div" class="row">
      <div v-for="b in page" :key="b.id" class="bk" :class="{ read: b.status === 'read' }">
        <BookCover :id="b.id" :w="112" />
        <button :disabled="!!at" @click="queue(() => toggle(b))">{{ b.status === 'read' ? 'Unread' : 'Read' }}</button>
        <button class="x" :disabled="!!at" @click="queue(() => run('remove', b.id))">Remove</button>
      </div>
    </TransitionGroup>
  </div>
  <div class="stops"><b v-for="s in STOPS" :key="s" :class="{ on: at === s }">{{ s }}</b></div>
  <div class="s-dark data">
    <p class="call">{{ call || 'shelf' }}</p>
    <div :class="{ flash: at === 'state' }">
      <p v-for="b in state" :key="b.id"><span class="t-key">{{ b.title }}</span>: <span class="t-str">'{{ b.status }}'</span></p>
    </div>
    <p :class="{ flash: at === 'getters' }"><span class="t-key">stats.read</span>: <span class="t-num">{{ stats.read }}</span>, <span class="t-key">stats.total</span>: <span class="t-num">{{ stats.total }}</span></p>
  </div>
</template>

<style scoped>
.ui {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 172px;
  height: 400px;
  padding: 22px 30px;
  transition: box-shadow 0.3s;
}
.hot {
  box-shadow: 0 0 0 10px var(--ink);
}
header {
  font-size: 34px;
  font-weight: 800;
}
.row {
  display: flex;
  gap: 40px;
  margin-top: 16px;
}
.bk {
  display: grid;
  gap: 8px;
}
.bk :deep(img) {
  transition: opacity 0.4s;
}
.read :deep(img) {
  opacity: 0.32;
}
.bk button {
  border: 0;
  background: var(--ink);
  color: #fff;
  font: 700 22px/1 var(--sans);
  border-radius: 9px;
  padding: 12px 0;
  width: 112px;
  cursor: pointer;
}
.bk .x {
  background: #eee;
  color: var(--ink);
}
.bk button:disabled {
  opacity: 0.35;
}
.c-leave-active {
  position: absolute;
  opacity: 0;
}
.c-move {
  transition: transform 0.5s var(--ease);
}
.stops {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 600px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}
.stops b {
  text-align: center;
  font-size: 30px;
  line-height: 1;
  padding: 21px 0 23px;
  border-radius: 14px;
  background: rgb(27 33 48 / 0.12);
  transition:
    background 0.25s,
    color 0.25s,
    transform 0.3s var(--spring);
}
.stops .on {
  background: var(--ink);
  color: #fff;
  transform: scale(1.06);
}
.data {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 698px;
  height: 282px;
  padding: 20px 24px;
  font-size: 23px;
}
.data p {
  margin: 0;
  line-height: 1.55;
  white-space: nowrap;
}
.call {
  color: #dcdcaa;
}
.flash {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 0 0 7px #fff;
}
.flash * {
  color: var(--ink);
}
</style>
