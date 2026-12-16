<script setup>
import { inject } from 'vue'
import Picto from './Picto.vue'
defineProps({ step: Number, tiles: { type: Array, required: true } })
const { goTo } = inject('deck')
</script>

<template>
  <div class="opener">
    <button v-for="(t, i) in tiles" :key="t.name" :style="{ '--i': i }" @click="goTo(t.to)">
      <Picto :name="t.icon" />
      <strong :class="{ code: t.code }">{{ t.name }}</strong>
      <span>{{ t.text }}</span>
    </button>
  </div>
</template>

<style scoped>
.opener {
  position: absolute;
  inset: 330px 64px 110px;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 56px;
}
button {
  all: unset;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  animation: in 0.7s var(--ease) calc(var(--i) * 0.12s + 0.35s) backwards;
}
@keyframes in {
  from {
    clip-path: inset(0 0 100% 0);
  }
  to {
    clip-path: inset(0 0 -10% 0);
  }
}
button :deep(svg) {
  transition: transform 0.35s var(--spring);
}
button:hover :deep(svg) {
  transform: scale(1.05);
}
strong {
  font-size: 40px;
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin-top: 34px;
}
strong.code {
  font: 700 35px/1.35 var(--mono);
  letter-spacing: -0.04em;
}
span {
  font-size: 30px;
  line-height: 1.35;
  font-weight: 500;
  color: var(--muted);
  margin-top: 12px;
  text-wrap: balance;
}
</style>
