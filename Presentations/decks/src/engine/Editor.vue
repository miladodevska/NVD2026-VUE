<script setup>
// A VS Code window (Dark Modern). It stays on screen between slides:
// same file → the code morphs; another file → a new tab opens.
import { computed, ref, watch } from 'vue'
import snippets from 'virtual:snippets'
import CodeView from './CodeView.vue'
import FileIcon from './FileIcon.vue'

const props = defineProps({
  code: { type: Object, default: null }, // { snip, focus: [from, to], term }
  spot: { type: Array, default: null },
  split: { type: Number, required: true },
})
const fs = 26
const ROWS = 10

const keep = ref(props.code)
watch(() => props.code, (c) => c && (keep.value = c))

const snip = computed(() => {
  const name = keep.value?.snip
  if (!name) return null
  const s = snippets[name]
  if (!s) throw new Error(`Unknown snippet "${name}"`)
  return Object.assign(s, { morph: keep.value.morph })
})

// the last few files stay open as tabs, like in a real session
const tabs = ref([])
watch(
  snip,
  (s) => {
    if (!s || tabs.value.includes(s.path)) return
    tabs.value = [...tabs.value, s.path].slice(-3)
  },
  { immediate: true },
)

const lh = computed(() => Math.round(fs * 1.42))
const focus = computed(() => props.spot ?? keep.value?.focus ?? null)
const rowOf = (n, end) => {
  const rows = snip.value.rows
  let i = rows.findIndex((r) => r.n === n)
  if (i < 0) return end ? rows.length : 0
  if (end) while (rows[i + 1] && rows[i + 1].n == null) i++
  return end ? i + 1 : i
}
const veil = computed(() => {
  if (!snip.value || !focus.value) return null
  const a = rowOf(focus.value[0])
  const b = rowOf(focus.value[1] ?? focus.value[0], true)
  return { top: a * lh.value, bottom: b * lh.value }
})
const total = computed(() => (snip.value?.rows.length ?? 0) * lh.value)
// only a window of the file is visible; it scrolls so the lines being discussed sit in view
const view = computed(() => {
  const n = snip.value?.rows.length ?? 0
  const count = Math.min(n, ROWS)
  let start = 0
  if (veil.value && n > ROWS) {
    const a = veil.value.top / lh.value
    const b = veil.value.bottom / lh.value
    start = b - a >= ROWS ? a : Math.round(a - (ROWS - (b - a)) / 2)
    start = Math.max(0, Math.min(n - ROWS, start))
  }
  return { start, count }
})
const name = (p) => p.split('/').pop()
</script>

<template>
  <div class="win" :class="{ hidden: !code }" :style="{ width: `${split - 128}px` }" aria-label="Code editor">
    <header class="bar">
      <i class="dot r"></i><i class="dot y"></i><i class="dot g"></i>
      <span class="search">
        <svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.2" /><path d="m10.2 10.2 3.3 3.3" /></svg>
        booknook
      </span>
      <svg class="lay" viewBox="0 0 40 16"><rect x="1" y="2" width="13" height="12" rx="1.5" /><path d="M5.5 2v12" /><rect x="25" y="2" width="13" height="12" rx="1.5" /><path d="M25 10h13" /></svg>
    </header>

    <aside class="activity">
      <svg class="on" viewBox="0 0 24 24"><path d="M14 3H8v14h11V8zM14 3v5h5M8 7H4v14h11v-4" /></svg>
      <svg viewBox="0 0 24 24"><circle cx="13" cy="10" r="6" /><path d="m8.6 14.4-5 5.6" /></svg>
      <svg viewBox="0 0 24 24"><circle cx="7" cy="5.5" r="2.5" /><circle cx="7" cy="18.5" r="2.5" /><circle cx="17" cy="9" r="2.5" /><path d="M7 8v8M17 11.5c0 3.5-10 1.500-10 4.500" /></svg>
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7zM3 12h3M4 8l2 1M4 16l2-1" /></svg>
      <svg viewBox="0 0 24 24"><path d="M4 11h9v9H4zM4 11V4h7v7M13 13h7v7h-7zM15 3.500h6v6h-6z" /></svg>
    </aside>

    <div class="tabs">
      <span v-for="t in tabs" :key="t" class="tab" :class="{ on: t === snip?.path }">
        <FileIcon :path="t" /> {{ name(t) }} <i class="x">×</i>
      </span>
    </div>

    <div v-if="snip" class="crumbs">
      <template v-for="(part, i) in snip.path.split('/')" :key="part + i">
        <span v-if="i" class="sep">›</span>
        <FileIcon v-if="i === snip.path.split('/').length - 1" :path="snip.path" />
        <span>{{ part }}</span>
      </template>
    </div>

    <div class="code" :style="{ fontSize: `${fs}px`, lineHeight: `${lh}px`, height: `${view.count * lh + 16}px` }">
      <div class="scroll" :style="{ transform: `translateY(${-view.start * lh}px)` }">
      <div v-if="snip" class="gutter">
        <span v-for="(r, i) in snip.rows" :key="i" :class="{ lit: veil && i * lh >= veil.top && i * lh < veil.bottom }">{{ r.n }}</span>
      </div>
      <div v-if="snip" class="text">
        <CodeView :snip="snip" />
        <template v-for="(r, i) in snip.rows" :key="'f' + i">
          <i v-if="r.fold" class="fold" :style="{ top: `${i * lh}px`, left: `${r.len + 0.6}ch` }">⋯</i>
        </template>
      </div>
      <template v-if="veil">
        <i class="veil" :style="{ top: 0, height: `${veil.top}px` }"></i>
        <i class="veil" :style="{ top: `${veil.bottom}px`, height: `${Math.max(0, total - veil.bottom)}px` }"></i>
      </template>
      </div>
    </div>

    <Transition name="term">
      <div v-if="keep?.term" class="term">
        <p class="heads"><span>Problems</span><span>Output</span><span class="on">Terminal</span></p>
        <p v-for="(l, i) in keep.term" :key="l" :class="{ cmd: i === 0 }" :style="{ '--n': l.length }">
          <template v-if="i === 0"><em>booknook</em> <b>%</b> <span class="typed">{{ l }}</span></template>
          <template v-else>{{ l }}</template>
        </p>
      </div>
    </Transition>

    <footer>
      <span class="remote">
        <svg viewBox="0 0 16 16"><path d="m3 5 3.500 3.500L3 12M13 3 9.500 6.500 13 10" /></svg>
      </span>
      <span>
        <svg viewBox="0 0 16 16"><circle cx="4.500" cy="3.500" r="1.700" /><circle cx="4.500" cy="12.500" r="1.700" /><circle cx="11.500" cy="6" r="1.700" /><path d="M4.500 5.200v5.600M11.500 7.700c0 2.300-7 .8-7 3" /></svg>
        main
      </span>
      <span>
        <svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.800" /><path d="m5.800 5.800 4.400 4.400M10.200 5.800l-4.400 4.400" /></svg>0
        <svg viewBox="0 0 16 16"><path d="M8 2 1.800 13.500h12.400zM8 6.500v3.500M8 11.500v.6" /></svg>0
      </span>
      <span class="push">Ln {{ focus?.[0] ?? 1 }}, Col 1</span>
      <span>Spaces: 2</span>
      <span>UTF-8</span>
      <span>LF</span>
      <span>{{ snip?.lang === 'vue' ? 'Vue' : 'JavaScript' }}</span>
    </footer>
  </div>
</template>

<style scoped>
.win {
  position: absolute;
  left: 64px;
  bottom: 104px;
  display: grid;
  grid-template: 40px 42px 30px auto auto 30px / 52px 1fr;
  background: #1f1f1f;
  color: #ccc;
  border-radius: 14px;
  overflow: hidden;
  font: 400 17px/1 -apple-system, 'Segoe UI', system-ui, sans-serif;
  box-shadow: 0 40px 80px -30px rgb(27 33 48 / 0.55), 0 0 0 1px rgb(0 0 0 / 0.6);
  transition:
    transform 0.8s var(--ease),
    opacity 0.5s,
    width 0.8s var(--ease);
  z-index: 3;
}
.win.hidden {
  transform: translateY(60px);
  opacity: 0;
  visibility: hidden;
  transition:
    transform 0.5s var(--ease),
    opacity 0.3s,
    visibility 0s 0.5s;
}
svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.bar {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 16px;
  background: #181818;
  border-bottom: 1px solid #2b2b2b;
  position: relative;
}
.dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
}
.r { background: #ff5f57; }
.y { background: #febc2e; }
.g { background: #28c840; }
.search {
  position: absolute;
  left: 50%;
  translate: -50% 0;
  width: 360px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid #3c3c3c;
  background: #222;
  border-radius: 7px;
  color: #a8a8a8;
}
.search svg {
  width: 16px;
}
.lay {
  width: 46px;
  margin-left: auto;
  color: #9d9d9d;
  stroke-width: 1.2;
}
.activity {
  grid-row: 2 / 6;
  background: #181818;
  border-right: 1px solid #2b2b2b;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 26px;
  padding-top: 18px;
  color: #868686;
}
.activity svg {
  width: 29px;
}
.activity .on {
  color: #d7d7d7;
  box-shadow: -13.5px 0 0 -0px #181818, -15.5px 0 0 0 #0078d4;
}
.tabs {
  background: #181818;
  display: flex;
  overflow: hidden;
}
.tab {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 14px;
  white-space: nowrap;
  color: #9d9d9d;
  border-right: 1px solid #2b2b2b;
  border-bottom: 1px solid #2b2b2b;
  border-top: 2px solid transparent;
  animation: tab 0.35s var(--ease);
}
@keyframes tab {
  from {
    opacity: 0;
    margin-left: -60px;
  }
}
.tab.on {
  background: #1f1f1f;
  color: #fff;
  border-top-color: #0078d4;
  border-bottom-color: #1f1f1f;
}
.tab .x {
  font-style: normal;
  font-weight: 400;
  font-size: 21px;
  opacity: 0;
}
.tab.on .x {
  opacity: 0.8;
}
.crumbs {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 22px;
  color: #a9a9a9;
  font-size: 16px;
}
.sep {
  opacity: 0.6;
}
.code {
  grid-column: 2;
  position: relative;
  transition: height 0.5s var(--ease);
  font-family: var(--mono);
  font-variant-ligatures: none;
  overflow: hidden;
  min-height: 0;
  color: #d4d4d4;
}
.scroll {
  position: relative;
  display: flex;
  padding-top: 8px;
  transition: transform 0.7s var(--ease);
}
.gutter {
  width: 66px;
  flex: none;
  text-align: right;
  padding-right: 22px;
  color: #6e7681;
}
.gutter span {
  display: block;
  height: 1lh;
  transition: color 0.4s;
}
.gutter .lit {
  color: #ccc;
}
.text {
  position: relative;
  white-space: pre;
}
.fold {
  position: absolute;
  font-style: normal;
  line-height: 0.75em;
  height: 0.8em;
  margin-top: 0.36em;
  padding: 0 0.3em;
  background: #3a3d41;
  color: #bbb;
  border-radius: 4px;
}
.veil {
  position: absolute;
  left: 0;
  right: 0;
  margin-top: 8px;
  background: #1f1f1f;
  opacity: 0.64;
  transition:
    top 0.6s var(--ease),
    height 0.6s var(--ease);
}
.term {
  grid-column: 2;
  border-top: 1px solid #2b2b2b;
  background: #181818;
  padding: 14px 22px 20px;
  font: 500 21px/1.55 var(--mono);
  overflow: hidden;
}
.term p {
  margin: 0;
}
.heads {
  font: 400 16px/1 -apple-system, system-ui, sans-serif;
  display: flex;
  gap: 24px;
  color: #9d9d9d;
  padding-bottom: 14px;
}
.heads .on {
  color: #fff;
  box-shadow: 0 8px 0 -6.5px #0078d4;
}
.term em {
  color: #4ec9b0;
  font-style: normal;
}
.term b {
  color: #999;
  font-weight: 500;
}
.typed {
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  vertical-align: bottom;
  width: calc(var(--n) * 1ch);
  animation: type 1.1s steps(22) 0.5s backwards;
}
@keyframes type {
  from {
    width: 0;
  }
}
.term p:not(.cmd):not(.heads) {
  color: #a0a0a0;
  animation: appear 0.1s 2s backwards;
}
@keyframes appear {
  from {
    opacity: 0;
  }
}
.term-leave-active {
  transition: opacity 0.2s;
}
.term-leave-to {
  opacity: 0;
}
footer {
  grid-column: 1 / -1;
  grid-row: 6;
  background: #181818;
  border-top: 1px solid #2b2b2b;
  display: flex;
  align-items: center;
  gap: 18px;
  padding-right: 18px;
  font-size: 15px;
  color: #ccc;
}
footer span {
  display: flex;
  align-items: center;
  gap: 5px;
}
footer svg {
  width: 17px;
}
.remote {
  background: #0078d4;
  align-self: stretch;
  padding: 0 13px;
  color: #fff;
}
.push {
  margin-left: auto;
}
</style>
