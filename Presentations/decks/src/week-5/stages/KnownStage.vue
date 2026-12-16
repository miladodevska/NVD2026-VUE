<script setup>
defineProps({ step: { type: Number, default: 0 } })
const PAIRS = [
  ['data', 'state', 'what it remembers'],
  ['computed', 'getters', 'what it works out'],
  ['methods', 'actions', 'what it can do'],
]
</script>

<template>
  <div v-for="([a, b, c], i) in PAIRS" :key="a" class="pair" :class="{ on: step === i + 2, past: step >= 1 }" :style="{ top: `${220 + i * 235}px`, '--i': i }">
    <b class="old">{{ a }}</b>
    <b class="new">{{ b }}</b>
    <span>{{ c }}</span>
  </div>
</template>

<style scoped>
.pair {
  position: absolute;
  left: 64px;
  right: 64px;
  height: 200px;
}
.pair b {
  position: absolute;
  left: 0;
  top: 0;
  width: 400px;
  height: 124px;
  border-radius: 20px;
  display: grid;
  place-content: center;
  font: 700 42px/1 var(--mono);
  transition:
    transform 0.8s var(--ease) calc(var(--i) * 0.12s),
    opacity 0.4s calc(var(--i) * 0.12s);
}
.old {
  background: rgb(27 33 48 / 0.14);
}
.new {
  background: var(--ink);
  color: #fff;
  opacity: 0;
}
.past .old {
  transform: scale(0.82) translateX(-40px);
}
.past .new {
  transform: translateX(272px);
  opacity: 1;
}
.on .new {
  transform: translateX(278px) scale(1.04);
  background: #fff;
  color: var(--ink);
}
.pair span {
  position: absolute;
  left: 4px;
  top: 142px;
  font-size: 34px;
  font-weight: 600;
}
</style>
