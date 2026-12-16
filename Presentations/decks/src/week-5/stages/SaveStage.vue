<script setup>
import { computed, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import BookCover from '../../engine/BookCover.vue'
import { books as all } from '../../engine/bn'
import { demoShelf } from '../demoStore'
const props = defineProps({ step: { type: Number, default: 0 } })

const first = all.slice(0, 2)
const disk = ref(null) // what localStorage holds
const shelf = shallowRef(demoShelf(2).shelf)
const saving = computed(() => props.step === 2)
const blank = ref(false)
const beat = ref(0)

function wire() {
  // the same call as in main.js
  shelf.value.$subscribe((mutation, state) => {
    if (!saving.value) return
    disk.value = JSON.stringify(state.books.map(({ title, status }) => ({ title, status })))
    saved = structuredClone(JSON.parse(JSON.stringify(state.books)))
    beat.value++
  }, { detached: true })
}
let saved = null
wire()
const next = computed(() => all.slice(0, 5).find((b) => !shelf.value.isOnShelf(b.id)))
let timer
function reload() {
  blank.value = true
  timer = setTimeout(() => {
    shelf.value = demoShelf(0).shelf
    shelf.value.books = structuredClone(saved ?? first)
    wire()
    blank.value = false
  }, 700)
}
watch(() => props.step, () => {
  saved = null
  disk.value = null
  shelf.value.books = structuredClone(first)
}, { flush: 'post' })
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="s-card page">
    <div v-if="blank" class="blank"><i></i></div>
    <template v-else>
      <header><b>My shelf</b><span>{{ shelf.books.length }} books</span></header>
      <TransitionGroup name="b" tag="div" class="row">
        <button v-for="b in shelf.books" :key="b.id" :aria-label="`Remove ${b.title}`" title="Remove" @click="shelf.remove(b.id)"><BookCover :id="b.id" :w="104" /></button>
      </TransitionGroup>
    </template>
  </div>
  <div class="acts">
    <button class="s-btn" :disabled="!next || blank" @click="shelf.add({ ...next })">Add a book</button>
    <button class="s-btn light" :disabled="blank" @click="reload">Reload the page</button>
  </div>
  <div class="pipe" :class="{ on: saving }"><code>$subscribe</code><i :key="beat"></i></div>
  <div class="s-dark disk" :class="{ off: !saving }">
    <em>localStorage</em>
    <p v-if="disk"><span class="t-key">booknook</span>: <span class="t-str">{{ disk }}</span></p>
    <p v-else class="t-dim">empty</p>
  </div>
</template>

<style scoped>
.page {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 190px;
  height: 285px;
  padding: 24px 30px;
  overflow: hidden;
}
header {
  display: flex;
  justify-content: space-between;
  font-size: 34px;
}
header b {
  font-weight: 800;
}
.row {
  display: flex;
  gap: 20px;
  margin-top: 22px;
}
.row button {
  border: 0;
  padding: 0;
  background: none;
  cursor: pointer;
}
.acts {
  position: absolute;
  left: 64px;
  top: 500px;
  display: flex;
  gap: 16px;
}
.pipe {
  position: absolute;
  left: 64px;
  top: 590px;
  height: 130px;
  width: 400px;
  opacity: 0.2;
  transition: opacity 0.4s;
}
.pipe::before {
  content: '';
  position: absolute;
  left: 56px;
  top: 0;
  width: 10px;
  height: 130px;
  background: var(--ink);
}
.pipe.on {
  opacity: 1;
}
.pipe code {
  position: absolute;
  left: 92px;
  top: 48px;
  font: 700 32px/1 var(--mono);
}
.pipe i {
  position: absolute;
  left: 43px;
  top: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #fff;
  border: 8px solid var(--ink);
  opacity: 0;
}
.pipe.on i {
  animation: fall 0.6s var(--ease);
}
@keyframes fall {
  0% {
    opacity: 1;
  }
  90% {
    opacity: 1;
    transform: translateY(110px);
  }
}
.disk {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 720px;
  height: 235px;
  padding: 24px 28px;
  overflow: hidden;
  font-size: 21px;
  transition: opacity 0.4s;
}
.off {
  opacity: 0.35;
}
.disk em {
  font: 500 21px/1 system-ui, sans-serif;
  color: #9d9d9d;
}
.disk p {
  margin: 12px 0 0;
  overflow-wrap: anywhere;
  line-height: 1.42;
}
.blank {
  height: 100%;
  display: grid;
  place-content: center;
}
.blank i {
  width: 62px;
  height: 62px;
  border: 9px solid #ddd;
  border-top-color: var(--ink);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin {
  to {
    rotate: 360deg;
  }
}
.b-enter-active {
  transition: transform 0.5s var(--spring);
}
.b-enter-from {
  transform: translateY(-160px) rotate(12deg);
}
</style>
