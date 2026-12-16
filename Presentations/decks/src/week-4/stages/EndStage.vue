<script setup>
defineProps({ step: Number })
const TASKS = [
  ['Make search wait', 'Search 300 ms after the last key, with a watch on the query.'],
  ['Open /books/nope', 'What shows up? Which line of code decides that?'],
  ['Write a plugin', 'One that provides formatAuthors(list) to every component.'],
]
</script>

<template>
  <ol>
    <li v-for="([a, b], i) in TASKS" :key="a" :style="{ '--i': i }"><strong>{{ a }}</strong><span>{{ b }}</span></li>
  </ol>
  <p>Next week: the shelf leaves App and moves into a Pinia store.</p>
</template>

<style scoped>
ol {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 220px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 720px 1fr;
  align-items: baseline;
  border-top: 8px solid #000;
  padding: 44px 0 50px;
  animation: in 0.7s var(--ease) calc(var(--i) * 0.14s + 0.3s) backwards;
}
@keyframes in {
  from {
    clip-path: inset(0 100% 0 0);
  }
  to {
    clip-path: inset(0);
  }
}
strong {
  font-size: 72px;
  line-height: 1;
  font-weight: 800;
}
span {
  font-size: 42px;
  line-height: 1.2;
  text-wrap: balance;
}
p {
  position: absolute;
  left: 64px;
  top: 860px;
  margin: 0;
  font-size: 42px;
  font-weight: 700;
}
</style>
