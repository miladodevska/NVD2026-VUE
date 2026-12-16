<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import BookCover from '../../engine/BookCover.vue'
import Browser from '../../engine/Browser.vue'
const props = defineProps({ step: { type: Number, default: 0 } })
const STEPS = ['addBook(book)', "emit('added', book)", 'openBook(book)', 'router.push(…)']
const at = ref(-1)
const there = computed(() => at.value >= STEPS.length)
let timer
function run() {
  clearInterval(timer)
  at.value = 0
  timer = setInterval(() => {
    at.value++
    if (there.value) clearInterval(timer)
  }, 650)
}
function reset() {
  clearInterval(timer)
  at.value = -1
}
watch(() => props.step, (s, old) => (s === 1 && old !== undefined ? run() : reset()))
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <Browser class="b" :url="there ? '/books/OL468431W' : '/discover'" :title="there ? 'Book' : 'Discover'">
    <Transition name="p" mode="out-in">
      <div v-if="!there" class="found">
        <BookCover id="OL468431W" :w="112" />
        <div><b>The Great Gatsby</b><span>F. Scott Fitzgerald</span></div>
        <button class="s-btn" :disabled="at >= 0" @click="run">Add to shelf</button>
      </div>
      <div v-else class="found big">
        <BookCover id="OL468431W" :w="170" />
        <div><b>The Great Gatsby</b><span>F. Scott Fitzgerald, 1925</span><button class="s-btn" @click="reset">Back to Discover</button></div>
      </div>
    </Transition>
  </Browser>
  <ol>
    <li v-for="(s, i) in STEPS" :key="s" :class="{ on: at === i, done: at > i }">{{ s }}</li>
  </ol>
</template>

<style scoped>
.b {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 200px;
  height: 420px;
}
.found {
  position: absolute;
  inset: 0;
  padding: 0 32px;
  display: flex;
  align-items: center;
  gap: 26px;
}
b {
  display: block;
  font-size: 36px;
  line-height: 1.05;
}
.found span {
  font-size: 26px;
  display: block;
  margin-top: 6px;
}
.found > .s-btn {
  margin-left: auto;
  flex: none;
  font-size: 27px;
}
.big b {
  font-size: 48px;
}
.big .s-btn {
  margin-top: 26px;
  background: #eee;
  color: var(--ink);
  font-size: 26px;
}
ol {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 656px;
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 10px;
}
li {
  font: 600 28px/1 var(--mono);
  padding: 21px 28px;
  border-radius: 14px;
  background: rgb(27 33 48 / 0.12);
  transition:
    background 0.25s,
    color 0.25s,
    transform 0.35s var(--spring);
}
.done {
  background: #fff;
}
.on {
  background: var(--ink);
  color: #fff;
  transform: translateX(26px);
}
.p-enter-active,
.p-leave-active {
  transition:
    transform 0.25s var(--ease),
    opacity 0.2s;
}
.p-enter-from {
  transform: translateX(80px);
  opacity: 0;
}
.p-leave-to {
  transform: translateX(-80px);
  opacity: 0;
}
</style>
