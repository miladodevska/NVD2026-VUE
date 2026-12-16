<script setup>
import { computed, ref, shallowRef, watch } from 'vue'
import Browser from '../../engine/Browser.vue'
import RealApp from '../../engine/RealApp.vue'
const props = defineProps({ step: { type: Number, default: 0 } })
const router = shallowRef(null)
const many = { color: '#ff7f63' }
const LENSES = [
  { name: 'No X-ray', show: null },
  { name: 'inject(\'shelf\')', show: { ShelfView: { color: '#ffd02f' }, BookCardGrid: { color: '#ffd02f', max: 2 }, BookCardRow: { color: '#ffd02f' }, DiscoverPanel: { color: '#ffd02f' }, BookDetailView: { color: '#ffd02f' }, BookOverview: { color: '#ff7f63' }, BookNotes: { color: '#ff7f63' } } },
  { name: 'Global components', show: { BaseButton: many, BaseCard: { color: '#42b883', max: 2 } } },
  { name: '<component :is>', show: { BookCardGrid: { color: '#c58bff', max: 2 }, BookCardRow: { color: '#c58bff', max: 2 } } },
  { name: 'RouterView', show: { RouterView: { color: '#42b883', max: 2 } } },
  { name: 'RouterLink', show: { RouterLink: { color: '#ffd02f' } } },
]
const lens = ref(0)
watch(() => props.step, (s) => (lens.value = s), { immediate: true })
const xray = computed(() => LENSES[lens.value].show)
</script>

<template>
  <div class="lenses">
    <button v-for="(l, i) in LENSES" :key="l.name" :class="{ on: i === lens, plain: !i || i === 2 }" @click="lens = i">{{ l.name }}</button>
  </div>
  <Browser class="app" :router="router"><RealApp :zoom="1.3" :xray="xray" @ready="router = $event.router" /></Browser>
</template>

<style scoped>
.lenses {
  position: absolute;
  left: 64px;
  top: 210px;
  width: 470px;
  display: grid;
  gap: 14px;
}
.lenses button {
  border: 0;
  text-align: left;
  background: rgb(0 0 0 / 0.13);
  border-radius: 16px;
  padding: 29px 30px;
  font: 600 31px/1 var(--mono);
  letter-spacing: -0.03em;
  cursor: pointer;
  transition:
    background 0.25s,
    color 0.25s,
    transform 0.35s var(--spring);
}
.lenses .plain {
  font: 700 35px/0.9 'Gabarito Variable', sans-serif;
  letter-spacing: 0;
}
.lenses .on {
  background: #000;
  color: #fff;
  transform: translateX(22px);
}
.app {
  position: absolute;
  right: 64px;
  top: 190px;
  width: 1230px;
  height: 800px;
}
</style>
