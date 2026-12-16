<script setup>
// File names and sizes come from `npm run build` in week-4
import { computed, ref, watch } from 'vue'
const props = defineProps({ step: { type: Number, default: 0 } })
const PAGES = {
  'My shelf': [],
  Discover: [['DiscoverView.js', 2.14]],
  'Book page': [['BookDetailView.js', 1.14], ['BookOverview.js', 1.03]],
  Notes: [['BookNotes.js', 0.6]],
}
const page = ref('My shelf')
const rows = ref([['index.js', 163.4]])
const cached = ref(false)
function visit(p) {
  page.value = p
  const fresh = PAGES[p].filter(([n]) => !rows.value.some(([m]) => m === n))
  cached.value = !fresh.length
  rows.value = [...rows.value, ...fresh]
}
watch(() => props.step, (s, old) => {
  if (s === 0 || old === undefined) {
    rows.value = [['index.js', 163.4]]
    page.value = 'My shelf'
    cached.value = false
  }
  if (s >= 1) visit('Discover')
  if (s === 2) {
    visit('My shelf')
    setTimeout(() => visit('Discover'), old === undefined ? 0 : 700)
  }
}, { immediate: true })
const total = computed(() => rows.value.reduce((n, [, s]) => n + s, 0).toFixed(1))
</script>

<template>
  <div class="s-tabs nav">
    <button v-for="(_, p) in PAGES" :key="p" :class="{ on: page === p }" @click="visit(p)">{{ p }}</button>
  </div>
  <div class="s-dark net">
    <p class="head"><span>Name</span><span>Size</span><span class="w">Waterfall</span></p>
    <TransitionGroup name="r">
      <p v-for="([n, s], i) in rows" :key="n">
        <span>{{ n }}</span><span>{{ s }} kB</span><span class="w"><i :style="{ width: `${Math.max(12, s * 1.1)}px`, '--c': i ? '#ffd02f' : '#5aa2ff' }"></i></span>
      </p>
    </TransitionGroup>
    <p class="sum">{{ rows.length }} {{ rows.length === 1 ? 'request' : 'requests' }}<span>{{ total }} kB</span></p>
  </div>
  <Transition name="say"><p v-if="cached && page !== 'My shelf'" class="note">No new request</p></Transition>
</template>

<style scoped>
.nav {
  position: absolute;
  left: 64px;
  top: 250px;
}
.nav button {
  padding-inline: 20px;
}
.net {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 350px;
  height: 480px;
  overflow: hidden;
}
.net p {
  margin: 0;
  display: grid;
  grid-template-columns: 300px 130px 1fr;
  align-items: center;
  height: 66px;
  padding: 0 28px;
  border-bottom: 1px solid #333;
}
.net .head {
  font: 500 21px/1 system-ui, sans-serif;
  color: #9d9d9d;
  height: 56px;
}
i {
  display: block;
  height: 24px;
  border-radius: 5px;
  background: var(--c);
  animation: load 0.9s var(--ease) backwards;
}
@keyframes load {
  from {
    width: 0;
  }
}
.net .sum {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  border: 0;
  border-top: 1px solid #333;
  color: #fff;
}
.r-enter-active {
  transition:
    transform 0.4s var(--ease),
    background 1.5s;
}
.r-enter-from {
  transform: translateX(-100%);
  background: #555;
}
.note {
  position: absolute;
  left: 64px;
  top: 862px;
  margin: 0;
  font-size: 46px;
  font-weight: 800;
}
.say-enter-active {
  transition: opacity 0.3s;
}
.say-enter-from {
  opacity: 0;
}
</style>
