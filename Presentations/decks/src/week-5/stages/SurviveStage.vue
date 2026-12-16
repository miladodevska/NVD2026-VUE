<script setup>
// Two real components. One keeps the search in its own refs, one in the course's Discover store.
import { defineComponent, h, ref, watch } from 'vue'
import { createPinia, storeToRefs } from 'pinia'
import { useDiscoverStore } from '@/stores/discover'
import samples from '../../engine/openlibrary-samples.json'
const props = defineProps({ step: { type: Number, default: 0 } })
const pinia = createPinia()
const page = ref('discover')

const view = (query, results) => [
  h('div', { class: 'q' }, [
    h('input', { value: query.value, placeholder: 'Search Open Library…', 'aria-label': 'Search', onInput: (e) => (query.value = e.target.value), onKeydown: (e) => e.key === 'Enter' && find(query, results) }),
    h('button', { onClick: () => ((query.value ||= 'dune'), find(query, results)) }, 'Search'),
  ]),
  h('ul', results.value.map((r) => h('li', { key: r }, r))),
]
function find(query, results) {
  const all = Object.values(samples).flat()
  const hits = all.filter((d) => `${d.title} ${d.author_name}`.toLowerCase().includes(query.value.trim().toLowerCase()))
  results.value = hits.slice(0, 3).map((d) => `${d.title}, ${d.author_name?.[0]}`)
}
const searched = (query, results) => {
  query.value = 'dune'
  find(query, results)
}
let firstTime = true
const LocalPanel = defineComponent(() => {
  const query = ref('')
  const results = ref([])
  if (firstTime) searched(query, results)
  firstTime = false
  return () => view(query, results)
})
const StorePanel = defineComponent(() => {
  const { query, results } = storeToRefs(useDiscoverStore(pinia))
  return () => view(query, results)
})
const s = storeToRefs(useDiscoverStore(pinia))
searched(s.query, s.results)

watch(() => props.step, (n) => (page.value = n === 1 ? 'shelf' : 'discover'))
</script>

<template>
  <div class="s-tabs nav">
    <button :class="{ on: page === 'shelf' }" @click="page = 'shelf'">My shelf</button>
    <button :class="{ on: page === 'discover' }" @click="page = 'discover'">Discover</button>
  </div>
  <section v-for="(P, name) in { 'In the component': LocalPanel, 'In a store': StorePanel }" :key="name" :class="{ two: name === 'In a store' }">
    <h2>{{ name }}</h2>
    <div class="s-card">
      <Transition name="p" mode="out-in">
        <div v-if="page === 'discover'" class="panel"><component :is="P" /></div>
        <p v-else class="away">My shelf</p>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.nav {
  position: absolute;
  left: 64px;
  top: 176px;
}
section {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 270px;
}
section.two {
  top: 620px;
}
h2 {
  margin: 0 0 12px;
  font-size: 36px;
  font-weight: 800;
}
.s-card {
  height: 275px;
  padding: 24px 28px;
  overflow: hidden;
}
.panel :deep(.q) {
  display: flex;
  gap: 12px;
}
.panel :deep(input) {
  flex: 1;
  min-width: 0;
  font: 600 27px/1 'Gabarito Variable', sans-serif;
  border: 4px solid #000;
  border-radius: 12px;
  padding: 12px 16px;
}
.panel :deep(.q button) {
  border: 0;
  background: #000;
  color: #fff;
  font: 700 26px/1 'Gabarito Variable', sans-serif;
  border-radius: 12px;
  padding: 0 22px;
  cursor: pointer;
}
.panel :deep(ul) {
  list-style: none;
  margin: 16px 0 0;
  padding: 0;
}
.panel :deep(li) {
  font-size: 27px;
  line-height: 48px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.away {
  margin: 0;
  height: 100%;
  display: grid;
  place-content: center;
  font-size: 44px;
  font-weight: 800;
  color: #999;
}
.p-enter-active,
.p-leave-active {
  transition:
    transform 0.25s var(--ease),
    opacity 0.2s;
}
.p-enter-from {
  transform: translateX(60px);
  opacity: 0;
}
.p-leave-to {
  transform: translateX(-60px);
  opacity: 0;
}
</style>
