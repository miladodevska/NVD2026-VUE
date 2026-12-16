<script setup>
// Pushes real URLs through the course's router. Its beforeEnter guard decides.
import { onBeforeUnmount, ref, watch } from 'vue'
import BookCover from '../../engine/BookCover.vue'
import { router } from '@/router'
import { demoShelf } from '../demoStore'
const props = defineProps({ step: { type: Number, default: 0 } })
const { shelf } = demoShelf(3)
const TRY = ['/books/OL27482W', '/books/nope', '/books/OL893414W']
const url = ref(TRY[0])
const phase = ref('idle') // idle → ask → open | shut
const landed = ref('')
const book = ref(null)
let run = 0
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

async function visit(u) {
  const me = ++run
  url.value = u
  phase.value = 'idle'
  landed.value = ''
  await router.push('/')
  await wait(350)
  if (me !== run) return
  phase.value = 'ask'
  await router.push(u)
  const to = router.currentRoute.value
  await wait(1100)
  if (me !== run) return
  landed.value = to.fullPath
  book.value = to.name === 'book' ? shelf.getById(to.params.id) : null
  phase.value = book.value ? 'open' : 'shut'
}
watch(() => props.step, (s) => visit(TRY[[0, 1, 2][s]]), { immediate: true })
onBeforeUnmount(() => run++)
</script>

<template>
  <div class="chips"><button v-for="u in TRY" :key="u" :class="{ on: u === url }" @click="visit(u)">{{ u.replace('/books/', '') }}</button></div>
  <div class="road" :class="phase">
    <p class="car">{{ url }}</p>
    <div class="gate"><i class="post"></i><i class="arm"></i></div>
    <p class="ask"><Transition name="a"><span v-if="phase !== 'idle'">getById('{{ url.replace('/books/', '') }}')<b v-if="phase !== 'ask'">{{ phase === 'open' ? 'found' : 'undefined' }}</b></span></Transition></p>
  </div>
  <Transition name="l" mode="out-in">
    <div v-if="landed" :key="landed" class="land" :class="{ bad: !book }">
      <BookCover v-if="book" :id="book.id" :w="126" />
      <strong v-else>404</strong>
      <div><b>{{ book ? book.title : 'Page not found' }}</b><code>{{ landed }}</code></div>
    </div>
  </Transition>
</template>

<style scoped>
.chips {
  position: absolute;
  left: 64px;
  top: 200px;
  display: flex;
  gap: 12px;
}
.chips button {
  border: 0;
  border-radius: 12px;
  background: rgb(27 33 48 / 0.12);
  font: 600 27px/1 var(--mono);
  padding: 20px 22px;
  cursor: pointer;
}
.chips .on {
  background: var(--ink);
  color: #fff;
}
.road {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 300px;
  height: 370px;
}
.car {
  position: absolute;
  left: 160px;
  top: 0;
  margin: 0;
  z-index: 2;
  background: #fff;
  border-radius: 40px;
  font: 600 30px/1 var(--mono);
  padding: 25px 34px;
  transition: transform 0.5s var(--ease), opacity 0.3s;
}
.ask .car {
  transform: translateY(70px);
}
.open .car {
  transform: translateY(330px);
  opacity: 0;
  transition-delay: 0.25s;
}
.shut .car {
  animation: bounce 0.8s var(--ease) both;
}
@keyframes bounce {
  0% { transform: translateY(70px); }
  25% { transform: translateY(105px); }
  55% { transform: translateY(40px) rotate(-4deg); }
  100% { transform: translate(620px, 330px) rotate(22deg); opacity: 0; }
}
.gate {
  position: absolute;
  left: 0;
  right: 0;
  top: 180px;
}
.post {
  position: absolute;
  left: 0;
  top: -60px;
  width: 44px;
  height: 130px;
  background: var(--ink);
  border-radius: 12px;
}
.arm {
  position: absolute;
  left: 20px;
  top: -14px;
  width: 640px;
  height: 34px;
  border-radius: 17px;
  background: repeating-linear-gradient(115deg, var(--ink) 0 46px, #fff 46px 92px);
  clip-path: inset(0 0 0 0 round 17px);
  transition: clip-path 0.6s var(--ease);
}
.open .arm {
  clip-path: inset(0 96% 0 0 round 17px);
}
.ask {
  position: absolute;
  left: 76px;
  top: 244px;
  margin: 0;
  font: 600 28px/1.5 var(--mono);
}
.ask span {
  display: block;
}
.ask b {
  background: var(--ink);
  color: #fff;
  border-radius: 9px;
  padding: 8px 14px;
  margin-left: 18px;
}
.a-enter-active {
  transition: opacity 0.3s;
}
.a-enter-from {
  opacity: 0;
}
.land {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 690px;
  height: 250px;
  background: #fff;
  border-radius: 22px;
  display: flex;
  align-items: center;
  gap: 32px;
  padding: 0 34px;
}
.land.bad {
  background: var(--ink);
  color: #fff;
}
.land strong {
  font-size: 120px;
  line-height: 1;
  font-weight: 800;
}
.land b {
  display: block;
  font-size: 44px;
  line-height: 1.1;
}
.land code {
  display: block;
  margin-top: 12px;
  font: 600 26px/1 var(--mono);
}
.l-enter-active {
  transition: transform 0.5s var(--spring);
}
.l-enter-from {
  transform: translateY(330px);
}
.l-leave-active {
  transition: opacity 0.15s;
}
.l-leave-to {
  opacity: 0;
}
</style>
