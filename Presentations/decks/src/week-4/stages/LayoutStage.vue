<script setup>
import { computed, shallowRef } from 'vue'
import Browser from '../../engine/Browser.vue'
import RealApp from '../../engine/RealApp.vue'
const props = defineProps({ step: { type: Number, default: 0 } })
const router = shallowRef(null)
const xray = computed(() => [null, { RouterLink: { color: '#ffd02f' } }, { RouterView: { color: '#42b883' } }, null][props.step])
</script>

<template>
  <Browser class="app" :router="router" :hot-tab="step === 3">
    <RealApp :zoom="1.12" :xray="xray" @ready="router = $event.router" />
  </Browser>
</template>

<style scoped>
.app {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 200px;
  height: 780px;
}
</style>
