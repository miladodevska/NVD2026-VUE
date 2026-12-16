<script setup>
import { shallowRef } from 'vue'
import Browser from '../../engine/Browser.vue'
import RealApp from '../../engine/RealApp.vue'
defineProps({ step: Number })
const router = shallowRef(null)
</script>

<template>
  <ul>
    <li>Search millions of books</li>
    <li>Add one with a click</li>
    <li>Every book has its own page</li>
    <li>Switch between grid and list</li>
  </ul>
  <p class="real">This is the finished app from week-4, running on the slide. Try it.</p>
  <Browser class="app" :router="router"><RealApp @ready="router = $event.router" /></Browser>
</template>

<style scoped>
.app {
  position: absolute;
  right: 64px;
  top: 190px;
  width: 1140px;
  height: 800px;
}
ul {
  position: absolute;
  left: 64px;
  top: 240px;
  width: 560px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 46px;
  line-height: 1.12;
  font-weight: 700;
}
li {
  padding: 24px 0;
  border-top: 5px solid var(--ink);
  text-wrap: balance;
}
.real {
  position: absolute;
  left: 64px;
  bottom: 130px;
  width: 520px;
  margin: 0;
  font-size: 31px;
  line-height: 1.3;
}
</style>
