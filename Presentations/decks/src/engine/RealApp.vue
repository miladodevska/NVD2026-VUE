<script setup>
// Mounts the finished BookNook from the course folder, with an optional X-ray that
// reads Vue's own component tree and outlines every component on the page.
import { onMounted, onBeforeUnmount, ref, inject, watch, nextTick } from 'vue'
import { bn } from './bn'
import { bootApp } from '#app'
import 'virtual:booknook.css'

const props = defineProps({
  zoom: { type: Number, default: 1.35 },
  xray: { type: Object, default: null }, // { ComponentName: { color, label } }
  start: { type: String, default: '/' },
})
const emit = defineEmits(['ready'])
const host = ref(null)
const layer = ref(null)
const boxes = ref([])
const { scale } = inject('deck')

let app
let timer

function nameOf(inst) {
  const t = inst.type
  if (t.__name || t.name) return t.__name ?? t.name
  return Object.entries(inst.appContext.components).find(([, c]) => c === t)?.[0]
}
function visit(vnode, found) {
  if (!vnode || typeof vnode !== 'object') return
  if (vnode.component) {
    found.push(vnode.component)
    visit(vnode.component.subTree, found)
  } else if (Array.isArray(vnode.children)) vnode.children.forEach((c) => visit(c, found))
}
function rectOf(inst) {
  let node = inst.subTree
  while (node.component) node = node.component.subTree
  const { el, anchor } = node
  if (!el?.isConnected) return null
  const range = document.createRange()
  range.setStartBefore(el)
  range.setEndAfter(anchor?.isConnected ? anchor : el)
  return range.getBoundingClientRect()
}
// the same entry point Vue Devtools uses: the vnode Vue keeps on the mount element
const root = () => host.value?._vnode?.component
function scan() {
  if (!props.xray || !root() || !layer.value) return (boxes.value = [])
  const found = []
  visit(root().subTree, found)
  const base = layer.value.getBoundingClientRect()
  const seen = {}
  boxes.value = found.flatMap((inst) => {
    const name = nameOf(inst)
    const mark = props.xray[name]
    const r = mark && rectOf(inst)
    if (!r || r.width < 2 || r.top > base.bottom || r.bottom < base.top) return []
    const k = (seen[name] = (seen[name] ?? 0) + 1)
    return {
      key: `${name}-${k}`,
      label: mark.label ?? name,
      color: mark.color,
      quiet: k > (mark.max ?? 1),
      small: r.height / scale.value < 70,
      style: {
        left: `${(r.left - base.left) / scale.value}px`,
        top: `${(r.top - base.top) / scale.value}px`,
        width: `${r.width / scale.value}px`,
        height: `${r.height / scale.value}px`,
      },
    }
  })
}
// offline: remote covers fail quietly instead of showing a broken image
const hideBroken = (e) => e.target.tagName === 'IMG' && (e.target.style.visibility = 'hidden')

onMounted(async () => {
  const booted = bootApp()
  app = booted.app
  // slides share one router, so always begin on the start page
  await booted.router.push(props.start)
  if (!host.value) return
  app.mount(host.value)
  host.value.addEventListener('error', hideBroken, true)
  emit('ready', booted)
  timer = setInterval(scan, 90)
})
watch(() => props.xray, () => nextTick(scan))
onBeforeUnmount(() => {
  clearInterval(timer)
  if (app?._container) app.unmount()
  bn.offline = false
})
</script>

<template>
  <div class="frame">
    <div class="booknook">
      <div class="bn-body" :style="{ zoom }"><div ref="host" class="bn-app"></div></div>
    </div>
    <div ref="layer" class="layer">
      <TransitionGroup name="x">
        <div v-for="b in boxes" :key="b.key" class="x" :class="{ quiet: b.quiet, small: b.small }" :style="{ ...b.style, '--x': b.color }">
          <b>{{ b.label }}</b>
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>

<style>
.deck .booknook,
.deck .booknook *,
.deck .booknook *::before,
.deck .booknook *::after {
  box-sizing: revert;
}
</style>

<style scoped>
.frame {
  position: absolute;
  inset: 0;
}
.booknook {
  position: absolute;
  inset: 0;
  overflow: auto;
  overscroll-behavior: contain;
}
.layer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.x {
  position: absolute;
  border: 4px solid var(--x);
  border-radius: 8px;
  background: color-mix(in srgb, var(--x) 14%, transparent);
  transition:
    left 0.15s,
    top 0.15s,
    width 0.15s,
    height 0.15s;
}
.x b {
  position: absolute;
  right: -4px;
  top: -4px;
  background: var(--x);
  color: var(--ink);
  font: 600 18px/1 var(--mono);
  padding: 7px 10px;
  border-radius: 8px 6px 0 8px;
  white-space: nowrap;
}
.x.small b {
  right: auto;
  left: -4px;
  top: auto;
  bottom: 100%;
  border-radius: 6px 6px 6px 0;
}
.x.quiet b {
  display: none;
}
.x-enter-active {
  transition:
    opacity 0.35s,
    transform 0.45s var(--spring);
}
.x-leave-active {
  transition: opacity 0.2s;
}
.x-enter-from {
  opacity: 0;
  transform: scale(1.06);
}
.x-leave-to {
  opacity: 0;
}
</style>
