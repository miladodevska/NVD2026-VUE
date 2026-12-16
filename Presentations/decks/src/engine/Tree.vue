<script setup>
// One click, three ways to reach the shelf. The ball follows the path the data really takes.
import { ref, reactive, computed, watch, onBeforeUnmount } from 'vue'

const props = defineProps({ mode: { type: String, default: 'drill' }, auto: Number, names: { type: Array, default: () => ['App', 'BookList', 'BookCard'] } })
const emit = defineEmits(['touched'])

const BOOKS = [
  { id: 1, c: '#e7843b' },
  { id: 2, c: '#54408a' },
  { id: 3, c: '#d0202e' },
]
const X = [140, 400, 660]
const books = ref([...BOOKS])
const lit = reactive(new Set())
const note = ref('')
const ball = ref(null)
const running = ref(false)
let stop = false

const store = computed(() => props.mode === 'store')
const hopUp = (k) => [`M${X[k]} 470L400 285`, 'M400 285V70']
const PATH = {
  inject: (k) => ['M140 470C-60 380 -40 70 400 70', 'M400 470C640 440 640 130 400 70', 'M660 470C860 380 840 70 400 70'][k],
  store: (k) => `M${X[k]} 470L${X[k]} 660`,
}

async function fly(d, ms) {
  const el = ball.value
  if (!el || stop) return
  el.style.offsetPath = `path('${d}')`
  el.style.opacity = 1
  await el.animate([{ offsetDistance: '0%' }, { offsetDistance: '100%' }], { duration: ms, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }).finished.catch(() => {})
}
async function remove(id) {
  if (running.value) return
  running.value = true
  const k = BOOKS.findIndex((b) => b.id === id)
  const [app, list, card] = ['app', 'list', `card${id}`]
  lit.clear()
  lit.add(card)
  if (props.mode === 'drill') {
    const [a, b] = hopUp(k)
    note.value = "emit('remove', id)"
    await fly(a, 700)
    lit.add(list)
    note.value = "emit('remove', id) again"
    await fly(b, 700)
    lit.add(app)
    note.value = 'App removes the book'
    books.value = books.value.filter((x) => x.id !== id)
    await new Promise((r) => setTimeout(r, 450))
    note.value = ':books="results"'
    await fly('M400 70V285', 600)
  } else {
    note.value = props.mode === 'inject' ? 'removeBook(id)' : 'shelf.remove(id)'
    await fly(PATH[props.mode](k), 850)
    lit.add(props.mode === 'inject' ? app : 'store')
    books.value = books.value.filter((x) => x.id !== id)
    await new Promise((r) => setTimeout(r, 350))
  }
  if (stop) return
  ball.value.style.opacity = 0
  emit('touched', lit.size)
  running.value = false
}
function reset() {
  books.value = [...BOOKS]
  lit.clear()
  note.value = ''
}
watch(() => props.mode, () => running.value || reset())
watch(() => props.auto, (n, o) => n && n !== o && books.value.length && remove(books.value[Math.floor(books.value.length / 2)].id), { immediate: true, flush: 'post' })
onBeforeUnmount(() => (stop = true))
defineExpose({ reset })
</script>

<template>
  <div class="tree" :class="mode">
    <svg viewBox="0 0 800 760">
      <path d="M400 70V285" class="wire" />
      <path v-for="b in books" :key="b.id" :d="`M400 285L${X[b.id - 1]} 470`" class="wire" />
      <g v-if="mode === 'inject'"><path v-for="b in books" :key="b.id" :d="PATH.inject(b.id - 1)" class="beam" /></g>
      <g v-if="store"><path v-for="b in books" :key="b.id" :d="PATH.store(b.id - 1)" class="beam" /></g>
    </svg>

    <div class="node" :class="{ lit: lit.has('app') }" style="left: 400px; top: 70px">
      {{ names[0] }}
      <span v-if="!store" class="state">
        <i v-for="b in BOOKS" :key="b.id" :style="{ background: b.c }" :class="{ gone: !books.some((x) => x.id === b.id) }"></i>
      </span>
    </div>
    <div class="node" :class="{ lit: lit.has('list'), idle: mode !== 'drill' }" style="left: 400px; top: 285px">{{ names[1] }}</div>
    <TransitionGroup name="card">
      <div v-for="b in books" :key="b.id" class="node card" :class="{ lit: lit.has(`card${b.id}`) }" :style="{ left: `${X[b.id - 1]}px`, top: '470px' }">
        <i :style="{ background: b.c }"></i>
        <button :disabled="running" @click="remove(b.id)">Remove</button>
      </div>
    </TransitionGroup>
    <div v-if="store" class="hub" :class="{ lit: lit.has('store') }">
      store
      <span class="state">
        <i v-for="b in BOOKS" :key="b.id" :style="{ background: b.c }" :class="{ gone: !books.some((x) => x.id === b.id) }"></i>
      </span>
    </div>
    <div ref="ball" class="ball"></div>
    <p v-if="note" class="note">{{ note }}</p>
    <button v-if="!books.length" class="s-btn again" @click="reset">Put the books back</button>
  </div>
</template>

<style scoped>
.tree {
  position: absolute;
  left: 0;
  top: 285px;
  width: 800px;
  height: 760px;
}
svg {
  position: absolute;
  inset: 0;
  overflow: visible;
}
.wire {
  stroke: var(--ink);
  stroke-width: 6;
  fill: none;
}
.inject .wire,
.store .wire {
  stroke-opacity: 0.2;
}
.beam {
  fill: none;
  stroke: #fff;
  stroke-width: 7;
  stroke-dasharray: 2 17;
  stroke-linecap: round;
  animation: run 0.9s linear infinite;
}
@keyframes run {
  to {
    stroke-dashoffset: -19;
  }
}
.node,
.hub {
  position: absolute;
  translate: -50% -50%;
  min-width: 210px;
  padding: 22px 24px;
  background: #fff;
  border-radius: 16px;
  font: 600 27px/1 var(--mono);
  text-align: center;
  transition:
    background 0.3s,
    color 0.3s,
    opacity 0.3s;
}
.lit {
  background: var(--ink);
  color: #fff;
}
.idle {
  opacity: 0.45;
}
.state {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
}
.state i {
  width: 26px;
  height: 52px;
  border-radius: 4px;
  transition:
    transform 0.5s var(--ease),
    opacity 0.5s;
}
.state .gone {
  transform: translateY(-46px) rotate(20deg);
  opacity: 0;
}
.card {
  display: grid;
  justify-items: center;
  gap: 16px;
  padding: 20px;
}
.card i {
  width: 62px;
  height: 90px;
  border-radius: 5px;
}
.card button {
  border: 0;
  border-radius: 10px;
  background: var(--ink);
  color: #fff;
  font: 700 23px/1 var(--sans);
  padding: 13px 18px;
  cursor: pointer;
}
.lit button {
  background: #fff;
  color: var(--ink);
}
.card-leave-active {
  transition:
    transform 0.45s var(--ease),
    opacity 0.4s;
}
.card-leave-to {
  transform: scale(0.6);
  opacity: 0;
}
.hub {
  left: 400px;
  top: 642px;
  width: 720px;
}
.ball {
  position: absolute;
  left: 0;
  top: 0;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: #fff;
  border: 9px solid var(--ink);
  opacity: 0;
  pointer-events: none;
  z-index: 3;
  offset-rotate: 0deg;
}
.note {
  position: absolute;
  left: 60px;
  top: 618px;
  margin: 0;
  font: 600 27px/1 var(--mono);
  background: var(--ink);
  color: #fff;
  padding: 17px 20px;
  border-radius: 12px;
  white-space: nowrap;
}
.store .note {
  top: 152px;
  left: auto;
  right: 40px;
}
.again {
  position: absolute;
  left: 400px;
  top: 470px;
  translate: -50% -50%;
}
</style>
