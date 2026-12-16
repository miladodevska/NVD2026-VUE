<script setup>
// A browser frame. With a router it shows the live URL, and you can type a new one.
import { ref, watch, computed } from 'vue'
import { bn } from './bn'

const props = defineProps({
  router: { type: Object, default: null },
  url: { type: String, default: '/' },
  title: { type: String, default: '' },
  hotTab: Boolean,
})
const emit = defineEmits(['go'])
const path = computed(() => props.router?.currentRoute.value.fullPath ?? props.url)

// the router is shared between slides, so Back stops where this window started
const depth = ref(0)
let goingBack = false
watch(path, () => {
  depth.value += goingBack ? -1 : 1
  goingBack = false
})
watch(() => props.router, () => (depth.value = 0), { flush: 'post' })
function back() {
  if (!props.router) return emit('go', '/')
  goingBack = true
  props.router.back()
}
const typed = ref(path.value)
watch(path, (p) => (typed.value = p))

function submit(e) {
  const to = typed.value.startsWith('/') ? typed.value : `/${typed.value}`
  if (props.router) props.router.push(to)
  else emit('go', to)
  e.target.querySelector('input').blur()
}
</script>

<template>
  <div class="browser">
    <header>
      <i></i><i></i><i></i>
      <span class="tab" :class="{ hot: hotTab }">{{ title || bn.title }}</span>
    </header>
    <form @submit.prevent="submit">
      <button type="button" aria-label="Back" :disabled="!!router && depth < 1" @click="back">
        <svg viewBox="0 0 24 24"><path d="M20 12H4m7-7-7 7 7 7" /></svg>
      </button>
      <label><span>localhost:5173</span><input v-model="typed" aria-label="URL" spellcheck="false" /></label>
      <em v-if="router && bn.offline">offline: saved results</em>
    </form>
    <div class="page"><slot /></div>
  </div>
</template>

<style scoped>
.browser {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 30px 70px -22px rgb(0 0 0 / 0.55);
}
header {
  height: 50px;
  background: #000;
  display: flex;
  align-items: end;
  gap: 9px;
  padding: 0 20px;
}
header i {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #555;
  margin-bottom: 17px;
}
.tab {
  margin-left: 14px;
  background: #fff;
  border-radius: 11px 11px 0 0;
  padding: 10px 26px 11px;
  font: 600 20px/1 'Gabarito Variable', sans-serif;
  min-width: 230px;
  transition: background 0.3s, transform 0.3s var(--spring);
  transform-origin: 50% 100%;
}
.tab.hot {
  background: var(--yellow);
  transform: scale(1.15);
}
form {
  height: 62px;
  flex: none;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 0 20px;
  border-bottom: 2px solid #e8e8e8;
}
form button:disabled {
  opacity: 0.25;
}
form button {
  border: 0;
  background: none;
  width: 34px;
  padding: 4px;
  cursor: pointer;
}
form svg {
  display: block;
  fill: none;
  stroke: #000;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
label {
  flex: 1;
  display: flex;
  align-items: center;
  background: #eee;
  border-radius: 22px;
  padding: 0 22px;
  height: 43px;
  font: 600 22px/1 var(--mono);
}
label span {
  color: #757575;
}
input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: none;
  font: inherit;
  color: #000;
  padding: 0;
  outline: none;
}
label:focus-within {
  box-shadow: 0 0 0 3px #000;
}
.deck label input:focus-visible {
  outline: none;
  box-shadow: none;
}
form em {
  font: 600 17px/1 'Gabarito Variable', sans-serif;
  background: #eee;
  padding: 8px 12px;
  border-radius: 8px;
}
.page {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}
</style>
