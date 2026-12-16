<script setup>
// Two real Vue apps: one gets the plugin before mount, one after.
import { createApp, h, inject, onBeforeUnmount, onMounted, ref, watch, nextTick } from 'vue'
const props = defineProps({ step: { type: Number, default: 0 } })
const host = ref(null)
const log = ref([])
const wrong = ref(false)
let app

const plugin = { install: (a) => a.provide('api', { get: () => 'Found: Dune, Frank Herbert' }) }
const Page = {
  setup() {
    const api = inject('api', undefined)
    const answer = ref('')
    const search = () => (answer.value = api.get('/search.json'))
    return () => [h('button', { class: 's-btn', onClick: search }, 'Search for Dune'), h('p', answer.value)]
  },
}
async function boot() {
  app?.unmount()
  log.value = []
  await nextTick()
  if (!host.value) return
  app = createApp(Page)
  app.config.warnHandler = () => {}
  app.config.errorHandler = (e) => log.value.push(`TypeError: ${e.message}`)
  if (wrong.value) {
    app.mount(host.value)
    app.use(plugin)
    log.value.push('[Vue warn]: injection "api" not found.')
  } else {
    app.use(plugin)
    app.mount(host.value)
  }
}
watch(() => props.step, (s) => (wrong.value = s === 1), { immediate: true })
watch(wrong, boot)
onMounted(boot)
onBeforeUnmount(() => app?.unmount())
</script>

<template>
  <div class="line">
    <TransitionGroup name="o">
      <b v-for="x in wrong ? ['mount', 'use(api)'] : ['use(api)', 'mount']" :key="x" :class="{ m: x === 'mount' }">{{ x }}</b>
    </TransitionGroup>
  </div>
  <div ref="host" class="s-card page"></div>
  <div class="s-dark console">
    <em>Console</em>
    <p v-for="(l, i) in log" :key="i" :class="{ err: l.startsWith('Type') }">{{ l }}</p>
    <p v-if="!log.length" class="ok">No errors</p>
  </div>
</template>

<style scoped>
.line {
  position: absolute;
  left: 64px;
  top: 225px;
  display: flex;
  gap: 18px;
}
.line b {
  font: 600 34px/1 var(--mono);
  background: #fff;
  padding: 30px 36px;
  border-radius: 16px;
}
.line .m {
  background: var(--ink);
  color: #fff;
}
.o-move {
  transition: transform 0.7s var(--ease);
}
.page {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 365px;
  height: 250px;
  padding: 40px 44px;
}
.page :deep(p) {
  font-size: 38px;
  font-weight: 700;
  margin: 30px 0 0;
}
.console {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 645px;
  height: 280px;
  padding: 24px 30px;
  overflow: hidden;
}
.console em {
  font: 500 21px/1 system-ui, sans-serif;
  color: #9d9d9d;
}
.console p {
  margin: 14px 0 0;
  color: #e2c08d;
  line-height: 1.4;
}
.console .err {
  color: #ff8f85;
}
.console .ok {
  color: #808080;
}
</style>
