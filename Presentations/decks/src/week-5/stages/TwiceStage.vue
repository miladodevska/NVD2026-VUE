<script setup>
import { computed, ref, watch } from 'vue'
import BookCover from '../../engine/BookCover.vue'
import { books as all } from '../../engine/bn'
const props = defineProps({ step: { type: Number, default: 0 } })

const start = () => all.slice(0, 2).map((b) => b.id)
const outside = ref(start())
const useInside = () => ({ books: ref(start()) }) // a new list on every call
const useOutside = () => ({ books: outside }) // the same list on every call

const shelf = ref(useInside())
const discover = ref(useInside())
const shared = computed(() => props.step >= 2)
const extra = computed(() => all.slice(2, 5).find((b) => !discover.value.books.includes(b.id)))

function setup() {
  outside.value = start()
  const use = shared.value ? useOutside : useInside
  shelf.value = use()
  discover.value = use()
}
const add = () => extra.value && discover.value.books.push(extra.value.id)
watch(() => props.step, (s, old) => {
  if (old === undefined || (s >= 2) !== (old >= 2) || s === 0) setup()
  if (s === 1 || s === 3) setTimeout(() => props.step === s && discover.value.books.length < 3 && add(), old === undefined ? 0 : 500)
}, { immediate: true })
</script>

<template>
  <div class="s-card page">
    <header><b>My shelf</b><span>{{ shelf.books.length }} books</span></header>
    <TransitionGroup name="b" tag="div" class="row"><BookCover v-for="id in shelf.books" :id="id" :key="id" :w="98" /></TransitionGroup>
  </div>
  <div class="mid" :class="{ shared }">
    <i class="l"></i><i class="r"></i>
    <code class="one">books</code><code class="two">books</code>
  </div>
  <div class="s-card page low">
    <header><b>Discover</b><span>{{ discover.books.length }} books</span></header>
    <TransitionGroup name="b" tag="div" class="row"><BookCover v-for="id in discover.books" :id="id" :key="id" :w="98" /></TransitionGroup>
    <button class="s-btn" :disabled="!extra" @click="add">Add a book</button>
  </div>
</template>

<style scoped>
.page {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 205px;
  height: 270px;
  padding: 24px 30px;
}
.low {
  top: 665px;
}
header {
  display: flex;
  justify-content: space-between;
  font-size: 34px;
}
header b {
  font-weight: 800;
}
.row {
  display: flex;
  gap: 16px;
  margin-top: 20px;
}
.s-btn {
  position: absolute;
  right: 30px;
  bottom: 34px;
}
.b-enter-active {
  transition: transform 0.55s var(--spring);
}
.b-enter-from {
  transform: translateY(-140px) rotate(14deg);
}
.mid {
  position: absolute;
  left: 0;
  right: 0;
  top: 475px;
  height: 190px;
}
.mid code {
  position: absolute;
  left: 400px;
  width: 200px;
  margin-left: -100px;
  text-align: center;
  font: 600 30px/1 var(--mono);
  background: var(--ink);
  color: #fff;
  border-radius: 14px;
  padding: 22px 0;
  transition: transform 0.7s var(--ease);
}
.one { top: 12px; }
.two { top: 104px; }
.shared .one { transform: translateY(46px) scale(1.15); }
.shared .two { transform: translateY(-46px) scale(1.15); }
.mid i {
  position: absolute;
  left: 396px;
  width: 8px;
  background: var(--ink);
  height: 20px;
  transition: height 0.7s var(--ease);
}
.l { top: 0; }
.r { bottom: 0; }
.shared i { height: 70px; }
</style>
