<script setup>
// Asks the course's own router which route a URL matches, and points the editor at it
import { computed, inject, ref, watch } from 'vue'
import { router } from '@/router'
const props = defineProps({ step: { type: Number, default: 0 } })
const { spot } = inject('deck')

const TRY = ['/', '/discover', '/books/OL27482W', '/books/OL27482W/notes', '/pizza']
const LINES = { shelf: [5, 5], discover: [6, 11], book: [12, 20], 'book-notes': [12, 20], 'not-found': [21, 26] }
const VIEWS = {
  shelf: ['ShelfView'],
  discover: ['DiscoverView'],
  book: ['BookDetailView', 'BookOverview'],
  'book-notes': ['BookDetailView', 'BookNotes'],
  'not-found': ['NotFoundView'],
}
const url = ref('/')
const typing = ref('/')
const to = computed(() => router.resolve(url.value))
const record = computed(() => to.value.matched.at(-1).path || '/')
const params = computed(() => Object.entries(to.value.params))

function visit(u) {
  url.value = typing.value = u.startsWith('/') ? u : `/${u}`
}
watch(() => props.step, (s) => visit(TRY[s]), { immediate: true })
watch([url, () => props.step], () => (spot.value = LINES[to.value.name]), { immediate: true, flush: 'post' })
</script>

<template>
  <form class="bar" @submit.prevent="visit(typing)">
    <input v-model="typing" aria-label="URL" spellcheck="false" @input="visit(typing)" />
  </form>
  <div class="chips">
    <button v-for="u in TRY" :key="u" :class="{ on: u === url }" @click="visit(u)">{{ u }}</button>
  </div>
  <div class="out">
    <p>matches <code>{{ record }}</code></p>
    <div class="views">
      <Transition name="v" mode="out-in">
        <div :key="VIEWS[to.name].join()" class="view">
          <b>{{ VIEWS[to.name][0] }}</b>
          <div v-if="VIEWS[to.name][1]" class="view in"><b>{{ VIEWS[to.name][1] }}</b></div>
        </div>
      </Transition>
    </div>
    <p v-if="to.name.startsWith('book')" class="params">
      <template v-for="[k, v] in params" :key="k">params.{{ k }} = <mark>'{{ v }}'</mark></template>
    </p>
  </div>
</template>

<style scoped>
.bar {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 186px;
}
input {
  width: 100%;
  height: 92px;
  border: 0;
  border-radius: 46px;
  background: #fff;
  padding: 0 40px;
  font: 600 34px/1 var(--mono);
  outline: none;
}
input:focus {
  box-shadow: 0 0 0 5px var(--ink);
}
.chips {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 302px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.chips button {
  border: 0;
  border-radius: 12px;
  background: rgb(27 33 48 / 0.14);
  font: 600 23px/1 var(--mono);
  padding: 16px 18px;
  cursor: pointer;
  transition: background 0.2s;
}
.chips .on {
  background: var(--ink);
  color: #fff;
}
.out {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 480px;
}
.out p {
  margin: 0;
  font-size: 34px;
  font-weight: 600;
}
code {
  font: 700 31px/1 var(--mono);
  letter-spacing: -0.03em;
}
.views {
  height: 300px;
  margin: 24px 0 30px;
}
.view {
  height: 300px;
  border-radius: 24px;
  background: var(--ink);
  color: #fff;
  padding: 30px;
}
.view b {
  font: 600 34px/1 var(--mono);
}
.view.in {
  height: 180px;
  margin-top: 26px;
  background: #fff;
  color: var(--ink);
}
.params {
  font: 600 31px/1 var(--mono) !important;
}
mark {
  background: var(--yellow);
  padding: 7px 10px;
  border-radius: 9px;
}
.v-enter-active {
  transition: transform 0.4s var(--spring);
}
.v-leave-active {
  transition: opacity 0.1s;
}
.v-enter-from {
  transform: scale(0.9);
}
.v-leave-to {
  opacity: 0;
}
</style>
