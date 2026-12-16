<script setup>
import { ref, computed, provide, watch, onMounted, onUnmounted, shallowRef } from 'vue'
import Editor from './Editor.vue'
import Shelf from './Shelf.vue'

const props = defineProps({ deck: { type: Object, required: true } })
const slides = props.deck.slides

const fromHash = () => Math.max(0, slides.findIndex((s) => s.id === location.hash.slice(1)))
const index = ref(fromHash())
const step = ref(0)
const overview = ref(false)
const slide = computed(() => slides[index.value])
const last = (s) => (s.steps ?? 1) - 1

function go(i, atStep = 0) {
  if (i < 0 || i >= slides.length) return
  overview.value = false
  index.value = i
  step.value = Math.min(atStep, last(slides[i]))
}
function next() {
  if (step.value < last(slide.value)) step.value++
  else go(index.value + 1)
}
function prev() {
  if (step.value > 0) step.value--
  else if (index.value > 0) go(index.value - 1, 99)
}
const goTo = (id) => go(slides.findIndex((s) => s.id === id))

// ---- fit a 1920 x 1080 stage into any screen ----
const box = shallowRef({ scale: 1, x: 0, y: 0 })
function fit() {
  const scale = Math.min(innerWidth / 1920, innerHeight / 1080)
  box.value = { scale, x: (innerWidth - 1920 * scale) / 2, y: (innerHeight - 1080 * scale) / 2 }
}

// ---- colour field: full screen, or everything right of the split ----
const split = computed(() => (slide.value.code ? (slide.value.split ?? 1120) : 0))
const fieldStyle = computed(() => ({
  left: split.value ? `${box.value.x + split.value * box.value.scale}px` : '0px',
  background: `var(--${slide.value.color})`,
}))

const code = computed(() => {
  const c = slide.value.code
  return c && (Array.isArray(c) ? c[Math.min(step.value, c.length - 1)] : c)
})
// a stage can move the editor's spotlight itself (for example the route matcher)
const spot = ref(null)
watch([index, step], () => (spot.value = null), { flush: 'sync' })

const caption = computed(() => {
  const c = slide.value.say
  return Array.isArray(c) ? c[Math.min(step.value, c.length - 1)] : c
})

provide('deck', { slides, index, step, next, prev, goTo, scale: computed(() => box.value.scale), spot })

function onKey(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return
  if (e.target.closest?.('input, select, textarea')) {
    if (e.key === 'Escape') e.target.blur()
    return
  }
  const onButton = e.target.closest?.('button, a')
  const act = {
    ArrowRight: next, PageDown: next, ArrowDown: next,
    ArrowLeft: prev, PageUp: prev, ArrowUp: prev,
    Home: () => go(0), End: () => go(slides.length - 1),
    f: toggleFull, F: toggleFull,
    o: () => (overview.value = !overview.value),
    O: () => (overview.value = !overview.value),
    Escape: () => (overview.value = false),
  }[e.key] ?? ((e.key === ' ' || e.key === 'Enter') && !onButton ? next : null)
  if (act) {
    e.preventDefault()
    act()
  }
}
function toggleFull() {
  if (document.fullscreenElement) document.exitFullscreen()
  else document.documentElement.requestFullscreen?.().catch(() => {})
}
// after a mouse click, give the keyboard back to the deck
function release(e) {
  if (e.detail && e.target.closest('button, a')) document.activeElement?.blur()
}
const onHash = () => {
  if (location.hash.slice(1) !== slide.value.id) go(fromHash())
}

onMounted(() => {
  fit()
  addEventListener('resize', fit)
  addEventListener('keydown', onKey)
  addEventListener('hashchange', onHash)
})
onUnmounted(() => {
  removeEventListener('resize', fit)
  removeEventListener('keydown', onKey)
  removeEventListener('hashchange', onHash)
})
watch(index, () => {
  try {
    history.replaceState(null, '', `#${slide.value.id}`)
  } catch {
    /* some embedded viewers block this; the deck works without it */
  }
})
</script>

<template>
  <div class="deck" @click="release">
    <div class="field" :style="fieldStyle"></div>

    <main class="stage" :style="{ transform: `translate(${box.x}px, ${box.y}px) scale(${box.scale})` }">
      <Editor :code="code" :spot="spot" :split="split || 1120" />

      <header class="head" :class="{ wide: !slide.code, open: slide.opener, solo: slide.code && !code }">
        <Transition name="title" mode="out-in">
          <h1 v-if="slide.title" :key="slide.id">{{ slide.title }}</h1>
        </Transition>
        <Transition name="say" mode="out-in">
          <p v-if="caption" :key="caption" class="say">{{ caption }}</p>
        </Transition>
      </header>

      <Transition name="swap" mode="out-in">
        <section :key="slide.id" class="right" :style="{ left: `${split}px`, width: `${1920 - split}px` }">
          <component :is="slide.stage" v-bind="slide.props" :step="step" />
        </section>
      </Transition>

      <div v-if="overview" class="veil" @click="overview = false"></div>
      <Shelf :slides="slides" :index="index" :step="step" :big="index === 0 || overview" :cover="index === 0" @pick="go" />

      <nav class="arrows" :class="{ off: overview }">
        <button aria-label="Previous" :disabled="index === 0 && step === 0" @click="prev">
          <svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8" /></svg>
        </button>
        <button aria-label="Next" :disabled="index === slides.length - 1 && step === last(slide)" @click="next">
          <svg viewBox="0 0 24 24"><path d="m9 4 8 8-8 8" /></svg>
        </button>
      </nav>
    </main>
  </div>
</template>

<style scoped>
.field {
  position: absolute;
  inset: 0;
  transition: left 0.9s var(--ease), background-color 0.9s var(--ease), background 0.9s var(--ease);
}
.stage {
  position: absolute;
  left: 0;
  top: 0;
  width: 1920px;
  height: 1080px;
  transform-origin: 0 0;
}
/* left column on code slides: title, then the sentence that goes with this step */
.head {
  position: absolute;
  left: 64px;
  top: 58px;
  width: 990px;
  z-index: 2;
}
h1 {
  margin: 0;
  font: 500 68px/1.06 var(--serif);
  font-optical-sizing: auto;
  letter-spacing: -0.012em;
  text-wrap: balance;
}
.wide h1 {
  font-size: 76px;
  max-width: 1700px;
}
.open h1 {
  font-size: 96px;
}
.head.wide {
  width: 1792px;
}
.right {
  position: absolute;
  top: 0;
  height: 1080px;
}
.say {
  margin: 22px 0 0;
  font-size: 33px;
  line-height: 1.36;
  font-weight: 500;
  color: var(--muted);
  max-width: 960px;
  text-wrap: pretty;
}
.solo .say {
  margin-top: 48px;
  font-size: 46px;
  line-height: 1.3;
  color: var(--ink);
  max-width: 900px;
}
.wide .say {
  max-width: 1400px;
}
.veil {
  position: absolute;
  inset: -600px;
  background: rgb(255 255 255 / 0.96);
  z-index: 8;
}
.arrows {
  position: absolute;
  right: 36px;
  bottom: 26px;
  display: flex;
  gap: 8px;
  z-index: 11;
}
.arrows.off {
  visibility: hidden;
}
.arrows button {
  width: 52px;
  height: 52px;
  border: 0;
  border-radius: 50%;
  background: rgb(27 33 48 / 0.06);
  cursor: pointer;
  padding: 13px;
  transition: background 0.2s;
}
.arrows button:hover:not(:disabled) {
  background: rgb(27 33 48 / 0.14);
}
.arrows button:disabled {
  opacity: 0.3;
  cursor: default;
}
.arrows svg {
  display: block;
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.title-enter-active {
  transition: clip-path 0.6s var(--ease);
}
.title-leave-active {
  transition: opacity 0.16s;
}
.title-enter-from {
  clip-path: inset(-10% 100% -10% 0);
}
.title-enter-to {
  clip-path: inset(-10% 0 -10% 0);
}
.title-leave-to {
  opacity: 0;
}
.swap-enter-active {
  transition: opacity 0.4s 0.15s;
}
.swap-leave-active {
  transition: opacity 0.16s;
}
.swap-enter-from,
.swap-leave-to {
  opacity: 0;
}
.say-enter-active,
.say-leave-active {
  transition: opacity 0.18s;
}
.say-enter-from,
.say-leave-to {
  opacity: 0;
}
</style>
