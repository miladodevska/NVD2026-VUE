<script setup>
// Both logs are real: a deep watcher on a shared ref, and Pinia's own $onAction
import { ref, watch, onBeforeUnmount } from 'vue'
import { demoShelf } from '../demoStore'
defineProps({ step: Number })
const { shelf } = demoShelf(4)
const loose = ref(shelf.books.map((b) => ({ ...b })))
const left = ref([])
const right = ref([])
let n = 0
const push = (list, text) => (list.value = [{ id: ++n, text }, ...list.value].slice(0, 5))

watch(loose, () => push(left, 'books changed'), { deep: true })
const off = shelf.$onAction(({ name, args, store }) => push(right, { name, args, store: store.$id }))
onBeforeUnmount(off)

const ids = () => shelf.books.map((b) => b.id)
const ACTS = {
  'A card': () => [['setStatus', ids()[0], shelf.books[0]?.status === 'read' ? 'want' : 'read']],
  'The header': () => [['setAllRead', !shelf.allRead]],
  'A book page': () => [['updateNotes', ids()[1], 'Great!']],
}
const times = ref(0)
function act(who) {
  times.value++
  for (const [name, ...args] of ACTS[who]()) {
    if (name === 'updateNotes') args[1] = 'Great' + '!'.repeat(times.value)
    shelf[name](...args)
  }
  // the same change on the shared ref, done the direct way
  loose.value = shelf.books.map((b) => ({ ...b }))
}
</script>

<template>
  <div class="acts">
    <button v-for="(_, who) in ACTS" :key="who" class="s-btn" @click="act(who)">{{ who }} changes a book</button>
  </div>
  <div class="cols">
    <section>
      <h2>Shared ref</h2>
      <div class="s-dark log">
        <TransitionGroup name="l"><p v-for="l in left" :key="l.id"><span class="t-dim">?</span> {{ l.text }}</p></TransitionGroup>
        <p v-if="!left.length" class="t-dim">Press a button</p>
      </div>
      <p class="note">Something changed. That is all you know.</p>
    </section>
    <section>
      <h2>Pinia store</h2>
      <div class="s-dark log">
        <TransitionGroup name="l">
          <p v-for="l in right" :key="l.id"><span class="t-key">{{ l.text.store }}</span>.<span class="t-fn">{{ l.text.name }}</span>(<span class="t-str">{{ l.text.args.map((a) => JSON.stringify(a)).join(', ') }}</span>)</p>
        </TransitionGroup>
        <p v-if="!right.length" class="t-dim">Press a button</p>
      </div>
      <p class="note">Every change has a name, and Vue Devtools shows them all.</p>
    </section>
  </div>
</template>

<style scoped>
.acts {
  position: absolute;
  left: 64px;
  top: 200px;
  display: flex;
  gap: 20px;
}
.cols {
  position: absolute;
  inset: 320px 64px 100px;
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 48px;
}
h2 {
  margin: 0 0 18px;
  font-size: 46px;
  font-weight: 800;
}
.log {
  height: 430px;
  padding: 34px;
  overflow: hidden;
  font-size: 28px;
}
.log p {
  margin: 0;
  height: 72px;
  white-space: nowrap;
}
.note {
  margin: 24px 0 0;
  font-size: 36px;
  font-weight: 600;
}
.l-enter-active,
.l-move {
  transition:
    transform 0.4s var(--ease),
    opacity 0.3s;
}
.l-enter-from {
  transform: translateY(-50px);
  opacity: 0;
}
.l-leave-active {
  display: none;
}
</style>
