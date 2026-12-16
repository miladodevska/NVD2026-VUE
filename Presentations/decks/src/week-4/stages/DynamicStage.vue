<script setup>
import { h, ref, watch } from 'vue'
import BookCover from '../../engine/BookCover.vue'
import { books as all } from '../../engine/bn'
const props = defineProps({ step: { type: Number, default: 0 } })
const books = all.slice(0, 6)
const layout = ref('grid')

// the slide uses <component :is> itself, with two small stand-ins for the real cards
const BookCardGrid = (p) => h('div', { class: 'g' }, [h(BookCover, { id: p.book.id, w: 128 })])
const BookCardRow = (p) => h('div', { class: 'r' }, [h(BookCover, { id: p.book.id, w: 38 }), h('b', p.book.title), h('span', p.book.author)])
BookCardGrid.props = BookCardRow.props = ['book']
const layouts = { grid: BookCardGrid, row: BookCardRow }
const NAMES = { grid: 'BookCardGrid', row: 'BookCardRow' }
watch(() => props.step, (s, old) => old !== undefined && s === 2 && setTimeout(() => (layout.value = layout.value === 'grid' ? 'row' : 'grid'), 350))
</script>

<template>
  <p class="s-dark tag">
    <span class="t-dim">&lt;</span>component <span class="t-key">:is</span>="<span class="slot"><Transition name="flip" mode="out-in"><b :key="layout">{{ NAMES[layout] }}</b></Transition></span>" <span class="t-dim">/&gt;</span>
  </p>
  <div class="s-tabs">
    <button :class="{ on: layout === 'grid' }" @click="layout = 'grid'">Grid</button>
    <button :class="{ on: layout === 'row' }" @click="layout = 'row'">List</button>
  </div>
  <TransitionGroup name="m" tag="div" class="s-card list" :class="layout">
    <div v-for="b in books" :key="b.id" class="cell">
      <Transition name="c" mode="out-in"><component :is="layouts[layout]" :key="layout" :book="b" /></Transition>
    </div>
  </TransitionGroup>
</template>

<style scoped>
.tag {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 225px;
  margin: 0;
  padding: 28px;
  font-size: 27px;
  white-space: nowrap;
}
.slot {
  display: inline-block;
  color: var(--ink);
  width: 250px;
  text-align: center;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  vertical-align: bottom;
}
.slot b {
  display: block;
}
.s-tabs {
  position: absolute;
  left: 64px;
  top: 342px;
}
.list {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 430px;
  height: 500px;
  padding: 36px;
  display: grid;
  align-content: center;
}
.list.grid {
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  justify-items: center;
}
.list.row {
  grid-template-columns: 1fr;
  gap: 9px;
}
.list :deep(.r) {
  display: flex;
  align-items: center;
  gap: 22px;
  font-size: 28px;
}
.list :deep(.r span) {
  color: #666;
  margin-left: auto;
  font-size: 25px;
}
.m-move {
  transition: transform 0.6s var(--ease);
}
.c-enter-active,
.c-leave-active {
  transition:
    opacity 0.18s,
    transform 0.25s var(--ease);
}
.c-enter-from,
.c-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
.flip-enter-active,
.flip-leave-active {
  transition: transform 0.2s var(--ease);
}
.flip-enter-from {
  transform: translateY(100%);
}
.flip-leave-to {
  transform: translateY(-100%);
}
</style>
