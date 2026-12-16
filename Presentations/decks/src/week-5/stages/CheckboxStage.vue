<script setup>
import { computed, ref, watch } from 'vue'
import BookCover from '../../engine/BookCover.vue'
import { demoShelf } from '../demoStore'
const props = defineProps({ step: { type: Number, default: 0 } })
const { shelf } = demoShelf(5)
const way = ref(null)
let timer
const glow = (w) => {
  way.value = w
  clearTimeout(timer)
  timer = setTimeout(() => (way.value = null), 900)
}
// the same writable computed as in ShelfView.vue
const allRead = computed({
  get: () => shelf.allRead,
  set: (value) => {
    glow('set')
    shelf.setAllRead(value)
  },
})
function flip(b) {
  shelf.setStatus(b.id, b.status === 'read' ? 'want' : 'read')
  glow('get')
}
watch(() => props.step, (s) => {
  if (s === 1) {
    shelf.setAllRead(true)
    glow('get')
  }
  if (s === 2) allRead.value = !allRead.value
})
</script>

<template>
  <label class="s-card box"><input v-model="allRead" type="checkbox" /><i></i>Mark all as read</label>
  <div class="wire get" :class="{ on: way === 'get' }"><code>get</code><svg viewBox="0 0 60 230"><path d="M30 222V14M8 38 30 14l22 24" /></svg><span>shelf.allRead</span></div>
  <div class="wire set" :class="{ on: way === 'set' }"><code>set</code><svg viewBox="0 0 60 230"><path d="M30 8v208M8 192l22 24 22-24" /></svg><span>setAllRead()</span></div>
  <div class="store">
    <b>Click a book too</b>
    <div>
      <button v-for="(b, i) in shelf.books" :key="b.id" :class="{ read: b.status === 'read' }" :style="{ '--i': i }" :aria-label="b.title" @click="flip(b)"><BookCover :id="b.id" :w="100" /></button>
    </div>
  </div>
</template>

<style scoped>
.box {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 225px;
  height: 130px;
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 0 34px;
  font-size: 42px;
  font-weight: 700;
  cursor: pointer;
}
.box input {
  position: absolute;
  opacity: 0;
}
.box i {
  width: 66px;
  height: 66px;
  border: 8px solid var(--ink);
  border-radius: 16px;
  position: relative;
  transition: background 0.2s;
}
.box i::after {
  content: '';
  position: absolute;
  left: 15px;
  top: 2px;
  width: 13px;
  height: 27px;
  border: solid #fff;
  border-width: 0 8px 8px 0;
  rotate: 42deg;
  scale: 0;
  transition: scale 0.25s var(--spring);
}
.box input:checked + i {
  background: var(--ink);
}
.box input:checked + i::after {
  scale: 1;
}
.wire {
  position: absolute;
  top: 372px;
  width: 322px;
  height: 240px;
  opacity: 0.28;
  transition: opacity 0.3s;
}
.wire.get { left: 64px; }
.wire.set { left: 414px; }
.wire.on { opacity: 1; }
.wire svg {
  position: absolute;
  left: 0;
  top: 0;
  height: 240px;
  fill: none;
  stroke: var(--ink);
  stroke-width: 11;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.wire code {
  position: absolute;
  left: 82px;
  top: 68px;
  font: 700 40px/1 var(--mono);
}
.wire span {
  position: absolute;
  left: 82px;
  top: 126px;
  font: 600 27px/1 var(--mono);
  letter-spacing: -0.03em;
}
.store {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 628px;
  height: 300px;
  background: var(--ink);
  color: #fff;
  border-radius: 22px;
  padding: 26px 34px;
}
.store b {
  font-size: 32px;
}
.store div {
  display: flex;
  justify-content: space-between;
  margin-top: 24px;
}
.store button {
  position: relative;
  border: 0;
  padding: 0;
  background: none;
  cursor: pointer;
  transition:
    transform 0.4s var(--spring) calc(var(--i) * 60ms),
    opacity 0.3s calc(var(--i) * 60ms);
}
.store .read {
  opacity: 0.35;
  transform: scale(0.9);
}
</style>
