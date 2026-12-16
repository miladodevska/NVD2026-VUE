<script setup>
import { ref, watch } from 'vue'
import Tree from '../../engine/Tree.vue'
const props = defineProps({ step: Number })
const mode = ref('inject')
const touched = ref(0)
watch(() => props.step, () => (mode.value = 'inject'))
</script>

<template>
  <div class="s-tabs pick">
    <button :class="{ on: mode === 'drill' }" @click="mode = 'drill'">Props and events</button>
    <button :class="{ on: mode === 'inject' }" @click="mode = 'inject'">provide / inject</button>
  </div>
  <Tree :mode="mode" :auto="step === 2 ? 1 : 0" @touched="touched = $event" />
  <p v-if="touched" class="count">{{ touched }} components involved</p>
</template>

<style scoped>
.pick {
  position: absolute;
  left: 64px;
  top: 176px;
}
.count {
  position: absolute;
  right: 64px;
  top: 918px;
  margin: 0;
  font-size: 34px;
  font-weight: 700;
}
</style>
