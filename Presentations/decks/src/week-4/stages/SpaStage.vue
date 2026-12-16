<script setup>
// The same click on two sites. The clock shows which page survived it.
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import Browser from '../../engine/Browser.vue'
import BookCover from '../../engine/BookCover.vue'
defineProps({ step: Number })

const PAGES = {
  '/': { name: 'My shelf', ids: ['OL893414W', 'OL27482W', 'OL1168083W', 'OL66554W'] },
  '/discover': { name: 'Discover', ids: ['OL468431W', 'OL103123W', 'OL1095427W', 'OL3140822W'] },
}
const page = ref('/')
const old = reactive({ page: '/', blank: false, sec: 0, files: 4 })
const spa = reactive({ sec: 0, files: 4 })
let tick
let reload

function visit(p) {
  if (p === page.value || old.blank) return
  page.value = p
  old.blank = true
  clearTimeout(reload)
  reload = setTimeout(() => Object.assign(old, { page: p, blank: false, sec: 0, files: old.files + 4 }), 1300)
}
onMounted(() => (tick = setInterval(() => (old.blank || old.sec++, spa.sec++), 1000)))
onBeforeUnmount(() => (clearInterval(tick), clearTimeout(reload)))
</script>

<template>
  <div class="pair">
    <div v-for="side in ['old', 'spa']" :key="side" class="side">
      <h2>{{ side === 'old' ? 'Classic website' : 'Vue Router' }}</h2>
      <Browser :url="side === 'old' ? old.page : page" :title="PAGES[side === 'old' ? old.page : page].name" class="b" @go="visit($event in PAGES ? $event : '/')">
        <div v-if="side === 'old' && old.blank" class="blank"><i></i></div>
        <div v-else class="site">
          <nav>
            <b>BookNook</b>
            <button v-for="(p, path) in PAGES" :key="path" :class="{ on: (side === 'old' ? old.page : page) === path }" @click="visit(path)">{{ p.name }}</button>
          </nav>
          <Transition :name="side === 'spa' ? 'slide' : ''" mode="out-in">
            <div :key="side === 'old' ? old.page : page" class="row">
              <BookCover v-for="id in PAGES[side === 'old' ? old.page : page].ids" :id="id" :key="id" :w="158" />
            </div>
          </Transition>
        </div>
      </Browser>
      <p>
        This page is <b>{{ (side === 'old' ? old : spa).sec }} s</b> old and downloaded <b>{{ (side === 'old' ? old : spa).files }}</b> files
      </p>
    </div>
  </div>
</template>

<style scoped>
.pair {
  position: absolute;
  inset: 190px 64px 100px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
}
h2 {
  margin: 0 0 22px;
  font-size: 44px;
  font-weight: 800;
}
.b {
  height: 530px;
}
.site {
  padding: 34px 40px;
}
nav {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 30px;
}
nav b {
  font-size: 42px;
  font-weight: 800;
  margin-right: auto;
}
nav button {
  border: 0;
  background: #eee;
  font: 700 28px/1 'Gabarito Variable', sans-serif;
  padding: 18px 24px;
  border-radius: 12px;
  cursor: pointer;
}
nav .on {
  background: #000;
  color: #fff;
}
.row {
  display: flex;
  justify-content: space-between;
  margin-top: 40px;
}
.blank {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  background: #fff;
}
.blank i {
  width: 70px;
  height: 70px;
  border: 10px solid #ddd;
  border-top-color: #000;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin {
  to {
    rotate: 360deg;
  }
}
.side p {
  margin: 26px 0 0;
  font-size: 35px;
  font-weight: 500;
}
.side p b {
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}
.slide-enter-active,
.slide-leave-active {
  transition:
    transform 0.25s var(--ease),
    opacity 0.2s;
}
.slide-enter-from {
  transform: translateX(60px);
  opacity: 0;
}
.slide-leave-to {
  transform: translateX(-60px);
  opacity: 0;
}
</style>
