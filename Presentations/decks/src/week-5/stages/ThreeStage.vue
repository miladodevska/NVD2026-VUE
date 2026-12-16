<script setup>
import { computed, ref, watch, inject, onBeforeUnmount } from 'vue'
import Tree from '../../engine/Tree.vue'
const props = defineProps({ step: { type: Number, default: 0 } })
const deck = inject('deck')
const MODES = ['drill', 'inject', 'store']
const mode = computed(() => MODES[props.step])
const REACH = ['Reaches: one level at a time', 'Reaches: everything below App', 'Reaches: any file, even the router']
const auto = ref(0)
let timer
watch(() => props.step, () => {
  auto.value = 0
  clearTimeout(timer)
  timer = setTimeout(() => (auto.value = 1), 900)
}, { flush: 'sync' })
onBeforeUnmount(() => clearTimeout(timer))
const pick = (i) => (deck.step.value = i)
</script>

<template>
  <div class="s-tabs pick">
    <button v-for="(m, i) in ['Parent', 'provide', 'store']" :key="m" :class="{ on: step === i }" @click="pick(i)">{{ m }}</button>
  </div>
  <Tree :key="mode" :mode="mode" :auto="auto" :names="['App', 'BookList', 'BookCard']" />
  <p v-if="mode !== 'store'" class="reach">{{ REACH[step] }}</p>
  <p v-else class="reach low">{{ REACH[step] }}</p>
</template>

<style scoped>
.pick {
  position: absolute;
  left: 64px;
  top: 176px;
}
.reach {
  position: absolute;
  left: 400px;
  top: 918px;
  margin: 0;
  width: 360px;
  text-align: right;
  font-size: 30px;
  line-height: 1.1;
  font-weight: 700;
}
.reach.low {
  left: auto;
  right: 64px;
  top: 188px;
  width: 290px;
}
</style>
