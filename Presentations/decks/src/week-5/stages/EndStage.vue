<script setup>
defineProps({ step: Number })
const WEEKS = [
  ['One component', '#fff', 340],
  ['Computed and watchers', '#fff', 400],
  ['Components and composables', '#fff', 450],
  ['Plugins and routes', 'var(--green-ink)', 500],
  ['Pinia', 'var(--yellow-ink)', 560],
]
const NEXT = [
  ['Chapter 8', 'animate the shelf'],
  ['Chapter 11', 'test it with Vitest'],
  ['Chapter 12', 'test it in the browser with Cypress'],
  ['Chapter 13', 'put it online'],
]
</script>

<template>
  <div class="books">
    <div v-for="([t, c, h], i) in WEEKS" :key="t" :style="{ background: c, height: `${h}px`, color: c === '#fff' ? 'var(--ink)' : '#fff', '--i': i }">
      <b>{{ i + 1 }}</b><span>{{ t }}</span>
    </div>
  </div>
  <i class="plank"></i>
  <div class="next">
    <h2>Keep going with the book</h2>
    <p v-for="[a, b] in NEXT" :key="a"><b>{{ a }}</b> {{ b }}</p>
  </div>
</template>

<style scoped>
.books {
  position: absolute;
  left: 64px;
  bottom: 116px;
  display: flex;
  align-items: end;
  gap: 12px;
}
.books div {
  width: 204px;
  border-radius: 8px 8px 0 0;
  box-shadow: inset 0 0 0 1.5px rgb(27 33 48 / 0.12);
  position: relative;
  animation: rise 0.8s cubic-bezier(0.3, 1.3, 0.6, 1) calc(var(--i) * 0.18s + 0.3s) backwards;
}
@keyframes rise {
  from {
    transform: translateY(-1100px) rotate(7deg);
  }
}
.books b {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 24px;
  text-align: center;
  font: 500 104px/1 var(--serif);
}
.books span {
  position: absolute;
  left: 20px;
  right: 10px;
  top: 28px;
  font-size: 28px;
  line-height: 1.08;
  font-weight: 700;
}
.plank {
  position: absolute;
  left: 0;
  width: 1148px;
  bottom: 98px;
  height: 6px;
  background: var(--ink);
}
.next {
  position: absolute;
  left: 1200px;
  right: 64px;
  top: 300px;
}
h2 {
  margin: 0 0 30px;
  font: 500 56px/1.05 var(--serif);
}
.next p {
  margin: 0;
  padding: 24px 0;
  border-top: 2px solid var(--ink);
  font-size: 37px;
  line-height: 1.2;
}
.next b {
  display: block;
  font-weight: 800;
}
</style>
