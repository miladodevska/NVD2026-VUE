<script setup>
// The table of contents is a bookshelf. On the cover it fills the screen;
// after that the same books shrink into the progress bar.
import { computed } from 'vue'

const props = defineProps({
  slides: { type: Array, required: true },
  index: { type: Number, required: true },
  step: { type: Number, required: true },
  big: Boolean,
  cover: Boolean,
})
const emit = defineEmits(['pick'])

const HEIGHTS = [440, 370, 470, 400, 350, 450, 390, 480, 360, 420]
const books = computed(() => {
  const list = props.slides.slice(1)
  const w = 1792 / list.length
  return list.map((s, k) => {
    const i = k + 1
    const h = Math.max(HEIGHTS[(k * 7) % HEIGHTS.length], s.spine.length * 17 + 110)
    const now = i === props.index
    const style = props.big
      ? { width: `${w - 6}px`, height: `${h}px`, left: `${64 + k * w}px`, bottom: '96px', '--d': `${props.cover ? k * 45 : 0}ms` }
      : { width: '22px', height: now ? '14px' : '5px', left: `${64 + k * 28}px`, bottom: '44px', '--d': `${k * 12}ms` }
    return { s, i, now, style, read: i < props.index, band: ['one', 'two', ''][k % 3] }
  })
})
</script>

<template>
  <nav class="shelf" :class="{ big, cover }" aria-label="Slides">
    <button
      v-for="b in books"
      :key="b.s.id"
      class="book"
      :class="[b.band, { now: b.now, read: b.read, opener: b.s.opener, other: b.s.color !== slides[0].color }]"
      :style="{ ...b.style, '--c': `var(--${b.s.color})`, '--a': `var(--${b.s.color}-ink)` }"
      :title="b.s.spine"
      :aria-label="b.s.spine"
      @click="emit('pick', b.i)"
    >
      <span>{{ b.s.spine }}</span>
    </button>
    <i class="plank"></i>
  </nav>
</template>

<style scoped>
.shelf {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 10;
}
/* small: a row of slim marks, the current one taller */
.plank {
  position: absolute;
  left: 64px;
  height: 0;
  bottom: 44px;
  width: 0;
  background: var(--ink);
  transition: all 0.8s var(--ease);
}
.big .plank {
  left: -600px;
  width: 3120px;
  bottom: 90px;
  height: 6px;
}
.book {
  position: absolute;
  pointer-events: auto;
  border: 0;
  padding: 0;
  border-radius: 3px;
  background: var(--a);
  cursor: pointer;
  overflow: hidden;
  transition:
    left 0.8s var(--ease) var(--d),
    width 0.8s var(--ease) var(--d),
    height 0.5s var(--ease) var(--d),
    bottom 0.8s var(--ease) var(--d),
    background-color 0.4s,
    border-radius 0.4s,
    transform 0.3s var(--ease);
}
.shelf:not(.big) .book {
  opacity: 0.22;
  background: var(--ink);
}
.shelf:not(.big) .book.read {
  opacity: 0.55;
}
.shelf:not(.big) .book.now {
  opacity: 1;
  background: var(--a);
}
.shelf:not(.big) .book:hover {
  opacity: 0.8;
}
/* big: real spines, white with a band in the chapter colour */
.big .book {
  background: #fff;
  border-radius: 6px 6px 0 0;
  box-shadow: inset 0 0 0 1.5px rgb(27 33 48 / 0.12);
}
.book::before {
  content: '';
  position: absolute;
  inset: 26px 0 auto;
  height: 6px;
  background: var(--a);
  opacity: 0;
}
.big .book::before {
  opacity: 1;
  transition: opacity 0.4s 0.5s;
}
.big .two::before {
  height: 22px;
  background: none;
  border-block: 4px solid var(--a);
}
.big .book.opener {
  background: var(--a);
  color: #fff;
  box-shadow: none;
}
.big .book.opener::before {
  background: #fff;
  opacity: 0.6;
}
.big .book:hover {
  transform: translateY(-26px);
}
.book span {
  position: absolute;
  left: 50%;
  bottom: 30px;
  transform-origin: 0 50%;
  transform: rotate(-90deg);
  white-space: nowrap;
  font: 600 30px/1 var(--sans);
  letter-spacing: -0.01em;
  opacity: 0;
  transition: opacity 0.2s;
}
.big .book span {
  opacity: 1;
  transition: opacity 0.5s 0.6s;
}
.cover .book {
  animation: drop 0.9s var(--d) var(--ease) backwards;
}
@keyframes drop {
  from {
    transform: translateY(-900px);
  }
}
</style>
