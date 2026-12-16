<script setup>
import { computed, ref, watch } from 'vue'
import BookCover from '../../engine/BookCover.vue'
import { books as all } from '../../engine/bn'
const props = defineProps({ step: { type: Number, default: 0 } })
const books = all.slice(0, 5)
const id = ref(books[1].id)
const book = computed(() => books.find((b) => b.id === id.value))
watch(() => props.step, (s) => (id.value = books[[1, 0, 2][s]].id))
</script>

<template>
  <div class="shelf">
    <button v-for="b in books" :key="b.id" :class="{ on: b.id === id }" :aria-label="b.title" @click="id = b.id"><BookCover :id="b.id" :w="112" /></button>
  </div>
  <p class="url">/books/<Transition name="roll" mode="out-in"><mark :key="id">{{ id }}</mark></Transition></p>
  <svg class="drop" viewBox="0 0 60 120" :class="{ show: step >= 1 }"><path d="M30 4v104M8 86l22 24 22-24" /></svg>
  <div class="page" :class="{ show: step >= 1 }">
    <code>props.id</code>
    <Transition name="roll" mode="out-in"><mark :key="id">'{{ id }}'</mark></Transition>
    <Transition name="page" mode="out-in">
      <div v-if="step >= 2" :key="id" class="found">
        <BookCover :id="id" :w="150" />
        <div><b>{{ book.title }}</b><span>{{ book.author }}, {{ book.year }}</span></div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.shelf {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 190px;
  height: 200px;
  display: flex;
  align-items: end;
  justify-content: space-between;
  border-bottom: 14px solid var(--ink);
}
.shelf button {
  border: 0;
  background: none;
  padding: 0;
  cursor: pointer;
  transition: transform 0.3s var(--spring);
}
.shelf button:hover,
.shelf .on {
  transform: translateY(-16px);
}
.url {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 424px;
  margin: 0;
  height: 92px;
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 46px;
  padding: 0 40px;
  font: 600 35px/1 var(--mono);
}
mark {
  display: inline-block;
  background: var(--yellow);
  padding: 10px 14px;
  border-radius: 11px;
  font: 600 35px/1 var(--mono);
}
.drop {
  position: absolute;
  left: 290px;
  top: 524px;
  width: 50px;
  fill: none;
  stroke: var(--ink);
  stroke-width: 9;
  stroke-linecap: round;
  stroke-linejoin: round;
  clip-path: inset(0 0 100% 0);
  transition: clip-path 0.5s var(--ease);
}
.drop.show {
  clip-path: inset(0);
}
.page {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 636px;
  height: 330px;
  background: var(--ink);
  color: #fff;
  border-radius: 24px;
  padding: 28px 34px;
  opacity: 0.12;
  transition: opacity 0.5s 0.3s;
}
.page.show {
  opacity: 1;
}
code {
  font: 600 30px/1 var(--mono);
  margin-right: 18px;
}
.page mark {
  color: var(--ink);
  font-size: 29px;
}
.page:not(.show) mark {
  visibility: hidden;
}
.found {
  position: absolute;
  left: 34px;
  top: 98px;
  display: flex;
  gap: 28px;
  align-items: center;
}
.found :deep(img) {
  width: 136px !important;
  height: 204px !important;
}
.found b {
  display: block;
  font-size: 48px;
  line-height: 1.05;
}
.found span {
  display: block;
  margin-top: 12px;
  font-size: 30px;
}
.roll-enter-active,
.roll-leave-active {
  transition:
    transform 0.18s var(--ease),
    opacity 0.15s;
}
.roll-enter-from {
  transform: translateY(-26px);
  opacity: 0;
}
.roll-leave-to {
  transform: translateY(26px);
  opacity: 0;
}
.page-enter-active,
.page-leave-active {
  transition:
    transform 0.25s var(--ease),
    opacity 0.2s;
}
.page-enter-from,
.page-leave-to {
  transform: translateX(40px);
  opacity: 0;
}
</style>
