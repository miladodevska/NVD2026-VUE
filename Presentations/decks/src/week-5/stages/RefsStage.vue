<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { demoShelf } from '../demoStore'
defineProps({ step: { type: Number, default: 0 } })
const { shelf } = demoShelf(5)
shelf.setAllRead(false)
shelf.setStatus(shelf.books[0].id, 'read')

const { stats: copy } = shelf // a plain object, taken once
const { stats: live } = storeToRefs(shelf) // a ref that stays connected
const stale = computed(() => copy.read !== live.value.read)
const left = computed(() => shelf.books.find((b) => b.status !== 'read'))
</script>

<template>
  <div class="box a" :class="{ stale, dim: step === 1 }">
    <code>const { stats } = shelf</code>
    <p>{{ copy.read }} of {{ copy.total }} read</p>
  </div>
  <div class="box b" :class="{ dim: step === 0 && !stale }">
    <code>const { stats } = storeToRefs(shelf)</code>
    <p><Transition name="n" mode="out-in"><span :key="live.read">{{ live.read }}</span></Transition> of {{ live.total }} read</p>
  </div>
  <svg viewBox="0 0 800 200" :class="{ stale }">
    <path class="cut" d="M200 0v76l-26 12 46 18" /><path class="cut" d="M200 200v-52l-20-12" />
    <path class="whole" d="M600 0v200" />
  </svg>
  <div class="store"><b>shelf</b><i v-for="b in shelf.books" :key="b.id" :class="{ read: b.status === 'read' }"></i></div>
  <button class="s-btn" @click="left ? shelf.setStatus(left.id, 'read') : shelf.setAllRead(false)">{{ left ? 'Mark one as read' : 'Start again' }}</button>
</template>

<style scoped>
.box {
  position: absolute;
  left: 64px;
  right: 64px;
  height: 172px;
  background: #fff;
  border-radius: 20px;
  padding: 28px 32px;
  transition: opacity 0.4s;
}
.a { top: 235px; width: 322px; right: auto; height: 250px; }
.b { top: 235px; left: 414px; height: 250px; }
code {
  font: 600 22px/1.35 var(--mono);
  letter-spacing: -0.03em;
  display: block;
  height: 92px;
}
p {
  margin: 20px 0 0;
  font-size: 46px;
  line-height: 1;
  font-weight: 800;
  white-space: nowrap;
}
p span {
  display: inline-block;
}
.stale.box {
  background: #d9d9d9;
}
.stale.box p {
  text-decoration: line-through;
  text-decoration-thickness: 7px;
}
svg {
  position: absolute;
  left: 0;
  top: 485px;
  width: 800px;
  height: 200px;
  fill: none;
  stroke: var(--ink);
  stroke-width: 11;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.store {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 680px;
  height: 130px;
  background: var(--ink);
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 34px;
}
.store b {
  color: #fff;
  font: 700 36px/1 var(--mono);
  margin-right: auto;
}
.store i {
  width: 34px;
  height: 72px;
  border-radius: 5px;
  border: 5px solid #fff;
  transition: background 0.3s;
}
.store .read {
  background: #fff;
}
.s-btn {
  position: absolute;
  left: 64px;
  top: 850px;
}
.n-enter-active,
.n-leave-active {
  transition:
    transform 0.2s var(--ease),
    opacity 0.15s;
}
.n-enter-from {
  transform: translateY(-40px);
  opacity: 0;
}
.n-leave-to {
  transform: translateY(40px);
  opacity: 0;
}
</style>
