<script setup>
// The finished app from week-5 next to a live look into its Pinia store
import { computed, onBeforeUnmount, ref, shallowRef } from 'vue'
import Browser from '../../engine/Browser.vue'
import RealApp from '../../engine/RealApp.vue'
import { useShelfStore } from '@/stores/shelf'
import { useDiscoverStore } from '@/stores/discover'
defineProps({ step: Number })
const router = shallowRef(null)
const shelf = shallowRef(null)
const discover = shallowRef(null)
const log = ref([])
let n = 0
let off
const NEXT = { want: 'reading', reading: 'read', read: 'want' }

function ready(b) {
  router.value = b.router
  shelf.value = useShelfStore(b.pinia)
  discover.value = useDiscoverStore(b.pinia)
  off = shelf.value.$onAction(({ name, args }) => {
    log.value = [{ id: ++n, name, args: args.map((a) => (typeof a === 'object' ? a.title : a)) }, ...log.value].slice(0, 4)
  }, true)
}
onBeforeUnmount(() => off?.())
const books = computed(() => shelf.value?.books ?? [])
</script>

<template>
  <p class="lead">Change something on either side.</p>
  <Browser class="app" :router="router"><RealApp :zoom="1.2" @ready="ready" /></Browser>
  <div class="s-dark panel">
    <header><b>shelf</b><span>{{ books.length }} books</span></header>
    <div class="list">
      <TransitionGroup name="r">
        <p v-for="b in books" :key="b.id">
          <span class="t-key">{{ b.title }}</span>
          <button @click="b.status = NEXT[b.status]">'{{ b.status }}'</button>
        </p>
      </TransitionGroup>
    </div>
    <p v-if="shelf" class="stats">stats: {{ shelf.stats.read }} read, {{ shelf.stats.reading }} reading, {{ shelf.stats.want }} to read</p>
    <header class="second"><b>discover</b><span>{{ discover?.results.length ?? 0 }} results</span></header>
    <p>query: <span class="t-str">'{{ discover?.query }}'</span></p>
    <header class="second"><b>Actions</b></header>
    <TransitionGroup name="r">
      <p v-for="l in log" :key="l.id" class="act"><span class="t-fn">{{ l.name }}</span>(<span class="t-str">{{ l.args.join(', ') }}</span>)</p>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.lead {
  position: absolute;
  left: 64px;
  top: 162px;
  margin: 0;
  font-size: 38px;
  font-weight: 600;
}
.app {
  position: absolute;
  left: 64px;
  top: 236px;
  width: 1090px;
  height: 750px;
}
.panel {
  position: absolute;
  left: 1190px;
  right: 64px;
  top: 180px;
  height: 806px;
  padding: 28px 32px;
  overflow: hidden;
  font-size: 23px;
}
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: 600 23px/1 system-ui, sans-serif;
  color: #9d9d9d;
  padding-bottom: 12px;
}
header b {
  color: var(--ink);
  background: var(--yellow);
  padding: 8px 14px;
  border-radius: 8px;
  font: 700 24px/1 var(--mono);
}
.second {
  margin-top: 18px;
}
.panel p {
  margin: 0;
  display: flex;
  gap: 12px;
  align-items: center;
  white-space: nowrap;
  height: 37px;
}
.list {
  height: 375px;
  overflow: hidden auto;
}
.list button {
  margin-left: auto;
  border: 0;
  background: #333;
  color: #ce9178;
  font: 500 22px/1 var(--mono);
  border-radius: 7px;
  padding: 6px 10px;
  cursor: pointer;
}
.list button:hover {
  background: #fff;
  color: var(--ink);
}
.panel .stats {
  color: #b5cea8;
  font-size: 22px;
  letter-spacing: -0.03em;
}
.panel .act {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 37px;
}
.r-enter-active,
.r-move {
  transition:
    transform 0.35s var(--ease),
    opacity 0.3s;
}
.r-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}
.r-leave-active {
  display: none !important;
}
</style>
