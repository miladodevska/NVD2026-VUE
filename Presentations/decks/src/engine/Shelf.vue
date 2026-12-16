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
      : { width: '20px', height: `${h / 12 + (now ? 22 : 0)}px`, left: `${64 + k * 25}px`, bottom: '24px', '--d': `${k * 12}ms` }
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
      :style="{ ...b.style, '--c': `var(--${b.s.color})` }"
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
.plank {
  position: absolute;
  left: 64px;
  height: 4px;
  bottom: 20px;
  width: calc(25px * v-bind('slides.length - 1') - 5px);
  background: #000;
  transition: all 0.8s var(--ease);
}
.big .plank {
  left: -600px;
  width: 3120px;
  bottom: 78px;
  height: 18px;
}
.book {
  position: absolute;
  pointer-events: auto;
  border: 0;
  padding: 0;
  border-radius: 4px 4px 0 0;
  background: var(--c);
  cursor: pointer;
  overflow: hidden;
  transition:
    left 0.8s var(--ease) var(--d),
    width 0.8s var(--ease) var(--d),
    height 0.5s var(--ease) var(--d),
    bottom 0.8s var(--ease) var(--d),
    background-color 0.4s,
    transform 0.25s var(--spring);
}
.shelf:not(.big) .book {
  background: #000;
  opacity: 0.18;
}
.shelf:not(.big) .book.read {
  opacity: 1;
}
.shelf:not(.big) .book.now {
  opacity: 1;
  background: #000;
}
.shelf:not(.big) .book:hover {
  opacity: 0.7;
}
.big .book {
  background: #fff;
}
.big .book.other {
  background: var(--c);
}
.book::before {
  content: '';
  position: absolute;
  inset: 22px 0 auto;
  height: 9px;
  background: currentColor;
  color: #000;
  opacity: 0;
}
.big .one::before,
.big .two::before {
  opacity: 1;
  transition: opacity 0.4s 0.5s;
}
.big .two::before {
  height: 30px;
  background: none;
  border-block: 7px solid currentColor;
}
.big .opener::before {
  color: #fff;
}
.big:not(.cover) .book {
  background: var(--c);
}
.big .book.opener {
  background: #000;
  color: #fff;
}
.big .book:hover {
  transform: translateY(-34px);
}
.book span {
  position: absolute;
  left: 50%;
  bottom: 26px;
  transform-origin: 0 50%;
  transform: rotate(-90deg);
  white-space: nowrap;
  font: 700 35px/1 'Gabarito Variable', sans-serif;
  opacity: 0;
  transition: opacity 0.2s;
}
.big .book span {
  opacity: 1;
  transition: opacity 0.5s 0.6s;
}
/* the cover's entrance: books drop onto the plank one after another */
.cover .book {
  animation: drop 0.7s var(--d) cubic-bezier(0.3, 1.3, 0.6, 1) backwards;
}
@keyframes drop {
  from {
    transform: translateY(-1100px) rotate(6deg);
  }
}
</style>
