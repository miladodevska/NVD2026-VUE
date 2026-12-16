<script setup>
import { onMounted, ref, watch, inject } from 'vue'
import { syncTokenKeys, toKeyedTokens } from 'shiki-magic-move/core'
import { MagicMoveRenderer } from 'shiki-magic-move/renderer'
import 'shiki-magic-move/style.css'

const props = defineProps({ snip: { type: Object, default: null } })
const { scale } = inject('deck')
const el = ref(null)
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

let renderer
let current = toKeyedTokens('', [])
let shown = null

function show(snip) {
  if (!snip || !renderer || snip === shown) return
  // the differ writes into its input, so hand it copies
  const target = { code: snip.code, hash: snip.hash, tokens: snip.tokens.map((t) => ({ ...t })) }
  const morph = shown && (shown.path === snip.path || snip.morph) && !calm
  renderer.options.globalScale = scale.value
  if (morph) {
    const { from, to } = syncTokenKeys(current, target)
    renderer.replace(from)
    renderer.render(to)
    current = to
  } else {
    renderer.replace(target)
    current = target
    if (shown && !calm) el.value.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350 })
  }
  shown = snip
}

onMounted(() => {
  el.value.innerHTML = ''
  renderer = new MagicMoveRenderer(el.value, {
    duration: 800,
    delayMove: 0.15,
    delayEnter: 0.6,
    animateContainer: false,
    containerStyle: false,
    easing: 'cubic-bezier(.6,0,.1,1)',
  })
  show(props.snip)
})
watch(() => props.snip, show)
</script>

<template>
  <pre ref="el" class="shiki-magic-move-container"></pre>
</template>

<style scoped>
pre {
  margin: 0;
  font: inherit;
}
</style>
