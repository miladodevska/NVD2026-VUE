<script setup>
// One reactive list, four views of it
import { computed, ref } from 'vue'
import BookCover from '../../engine/BookCover.vue'
import { books as all } from '../../engine/bn'
defineProps({ step: Number })
const NEXT = { want: 'reading', reading: 'read', read: 'want' }
const books = ref(all.slice(0, 5).map(({ id, title, status }) => ({ id, title, status })))
const count = (s) => books.value.filter((b) => b.status === s).length
const share = computed(() => count('read') / books.value.length)
const C = 2 * Math.PI * 92
</script>

<template>
  <p class="lead">Click a status. Everything that shows it follows.</p>
  <div class="s-dark state">
    <p>books: [</p>
    <p v-for="b in books" :key="b.id" class="row">
      { <span class="t-key">title</span>: <span class="t-str">'{{ b.title }}'</span>, <span class="t-key">status</span>:
      <button @click="b.status = NEXT[b.status]"><Transition name="t" mode="out-in"><b :key="b.status">'{{ b.status }}'</b></Transition></button> },
    </p>
    <p>]</p>
  </div>
  <div class="views">
    <div class="s-card ring">
      <svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="92" /><circle class="on" cx="110" cy="110" r="92" :stroke-dasharray="`${share * C} ${C}`" /></svg>
      <b>{{ count('read') }}/{{ books.length }}</b>
      <span>read</span>
    </div>
    <div class="s-card line"><b>{{ count('read') }}</b> read <b>{{ count('reading') }}</b> reading <b>{{ count('want') }}</b> to read</div>
    <div class="s-card shelf">
      <span v-for="b in books" :key="b.id" :class="b.status"><BookCover :id="b.id" :w="126" /></span>
    </div>
  </div>
</template>

<style scoped>
.lead {
  position: absolute;
  left: 64px;
  top: 168px;
  margin: 0;
  font-size: 40px;
  font-weight: 600;
}
.state {
  position: absolute;
  left: 64px;
  top: 265px;
  width: 880px;
  height: 660px;
  padding: 44px 34px;
  font-size: 23px;
}
.state p {
  margin: 0;
  height: 80px;
  line-height: 60px;
  white-space: nowrap;
}
.row {
  padding-left: 22px;
}
.state button {
  border: 0;
  background: #fff;
  color: var(--ink);
  border-radius: 10px;
  font: 600 23px/1 var(--mono);
  padding: 14px 12px;
  min-width: 156px;
  cursor: pointer;
  transition: transform 0.2s var(--spring);
}
.state button:hover {
  transform: scale(1.06);
}
.state button b {
  display: block;
}
.t-enter-active,
.t-leave-active {
  transition:
    transform 0.14s,
    opacity 0.14s;
}
.t-enter-from {
  transform: translateY(-14px);
  opacity: 0;
}
.t-leave-to {
  transform: translateY(14px);
  opacity: 0;
}
.views {
  position: absolute;
  left: 992px;
  right: 64px;
  top: 265px;
  height: 660px;
  display: grid;
  grid-template: 1fr 330px / 300px 1fr;
  gap: 24px;
}
.ring {
  position: relative;
  display: grid;
  place-content: center;
  text-align: center;
  font-size: 30px;
}
.ring svg {
  position: absolute;
  inset: 24px;
  fill: none;
  stroke-width: 26;
  stroke: #eee;
  rotate: -90deg;
}
.ring .on {
  stroke: var(--ink);
  transition: stroke-dasharray 0.6s var(--ease);
}
.ring b {
  font-size: 64px;
  line-height: 1;
  font-weight: 800;
}
.line {
  padding: 34px 38px;
  font-size: 40px;
  line-height: 1.6;
  display: grid;
  grid-template-columns: 62px 1fr;
  align-content: center;
}
.line b {
  font-weight: 800;
}
.shelf {
  grid-column: 1 / -1;
  display: flex;
  align-items: end;
  justify-content: space-between;
  padding: 0 34px 34px;
}
.shelf span {
  transition:
    transform 0.5s var(--spring),
    opacity 0.4s;
}
.shelf .reading {
  transform: translateY(-58px);
}
.shelf .read {
  opacity: 0.3;
}
</style>
