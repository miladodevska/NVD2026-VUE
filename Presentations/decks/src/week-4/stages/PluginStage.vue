<script setup>
import { ref, watch } from 'vue'
const props = defineProps({ step: { type: Number, default: 0 } })
const PARTS = ['BookForm', 'BookFilters', 'BookList', 'BookCardGrid', 'BookCardRow', 'DiscoverPanel']
const installed = ref(false)
const provided = ref(false)
const asked = ref(null)
watch(
  () => props.step,
  (s) => {
    installed.value = s >= 1
    provided.value = s >= 2
    asked.value = s >= 3 ? 'DiscoverPanel' : null
  },
  { immediate: true },
)
function toggle() {
  installed.value = !installed.value
  asked.value = null
  if (installed.value) setTimeout(() => (provided.value = installed.value), 650)
  else provided.value = false
}
</script>

<template>
  <div class="wrap" :class="{ installed, provided }">
    <div class="plug"><b>api</b><span>axios client</span><i></i><i></i></div>
    <div class="app">
      <em>app</em>
      <i class="hole"></i><i class="hole two"></i>
      <div class="parts">
        <button v-for="(p, i) in PARTS" :key="p" :disabled="!provided" :style="{ '--i': i }" :class="{ asked: asked === p }" @click="asked = p">
          {{ p }}
          <small v-if="asked === p">inject('api')</small>
        </button>
      </div>
    </div>
    <button class="s-btn code" @click="toggle">{{ installed ? 'unplug it' : 'app.use(api)' }}</button>
  </div>
</template>

<style scoped>
.wrap {
  position: absolute;
  inset: 0;
}
.plug {
  position: absolute;
  left: 290px;
  top: 215px;
  width: 220px;
  height: 130px;
  background: #fff;
  border-radius: 18px;
  display: grid;
  place-content: center;
  text-align: center;
  font-size: 25px;
  z-index: 2;
  transition: transform 0.65s var(--ease);
}
.plug b {
  font: 700 40px/1.2 var(--mono);
}
.plug i {
  position: absolute;
  bottom: -38px;
  left: 55px;
  width: 24px;
  height: 46px;
  background: #fff;
  border-radius: 0 0 8px 8px;
}
.plug i + i {
  left: 141px;
}
.installed .plug {
  transform: translateY(72px);
}
.app {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 418px;
  height: 410px;
  background: var(--ink);
  color: #fff;
  border-radius: 26px;
  padding: 30px;
}
.app em {
  position: absolute;
  left: 34px;
  top: 28px;
  font: 600 30px/1 var(--mono);
}
.hole {
  position: absolute;
  top: 0;
  left: 277px;
  width: 32px;
  height: 46px;
  background: rgb(255 255 255 / 0.3);
  border-radius: 0 0 10px 10px;
}
.hole.two {
  left: 363px;
}
.parts {
  position: absolute;
  inset: 88px 30px 30px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.parts button {
  border: 0;
  border-radius: 14px;
  font: 600 25px/1.3 var(--mono);
  background: #3a3a3a;
  color: #bbb;
  transition:
    background 0.4s calc(var(--i) * 90ms),
    color 0.4s calc(var(--i) * 90ms),
    transform 0.25s var(--spring);
}
.provided .parts button {
  background: #fff;
  color: var(--ink);
  cursor: pointer;
}
.parts button:not(:disabled):hover {
  transform: scale(1.03);
}
.provided .parts .asked {
  background: var(--yellow);
}
small {
  display: block;
  font-size: 22px;
}
.s-btn {
  position: absolute;
  left: 50%;
  bottom: 140px;
  translate: -50% 0;
}
</style>
