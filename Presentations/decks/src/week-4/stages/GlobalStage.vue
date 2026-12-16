<script setup>
import { computed, ref, watch } from 'vue'
const props = defineProps({ step: { type: Number, default: 0 } })
const on = ref(false)
watch(() => props.step, (s) => (on.value = s >= 1), { immediate: true })
const B = "import BaseButton from './BaseButton.vue'"
const C = "import BaseCard from './BaseCard.vue'"
const FILES = [
  { name: 'DiscoverPanel.vue', lines: [B] },
  { name: 'BookList.vue', lines: [B] },
  { name: 'BookCardGrid.vue', lines: [B, C] },
  { name: 'BookCardRow.vue', lines: [B] },
  { name: 'BookOverview.vue', lines: [B.replace('./', '../components/')] },
]
const count = computed(() => (on.value ? 0 : FILES.flatMap((f) => f.lines).length))
</script>

<template>
  <div class="files" :class="{ on }">
    <div v-for="(f, i) in FILES" :key="f.name" class="s-card file" :style="{ '--i': i, '--n': f.lines.length }">
      <b>{{ f.name }}</b>
      <div class="lines"><code v-for="l in f.lines" :key="l">{{ l }}</code></div>
    </div>
  </div>
  <p class="count"><Transition name="n" mode="out-in"><b :key="count">{{ count }}</b></Transition> import lines in your components</p>
  <button class="s-btn code" @click="on = !on">{{ on ? 'undo' : 'app.use(ui)' }}</button>
</template>

<style scoped>
.files {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 225px;
  display: grid;
  gap: 14px;
}
.file {
  padding: 18px 26px;
  overflow: hidden;
}
.file b {
  font: 700 25px/1.2 var(--mono);
}
.lines {
  height: calc(var(--n) * 33px);
  transition: height 0.5s var(--ease) calc(var(--i) * 90ms + 0.25s);
}
code {
  display: block;
  font: 500 20px/33px var(--mono);
  letter-spacing: -0.03em;
  color: #555;
  white-space: nowrap;
  transition:
    transform 0.6s var(--ease) calc(var(--i) * 90ms),
    opacity 0.5s calc(var(--i) * 90ms);
}
.on .lines {
  height: 0;
}
.on code {
  transform: translateX(760px) rotate(5deg);
  opacity: 0;
}
.count {
  position: absolute;
  left: 64px;
  bottom: 128px;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 32px;
  line-height: 1.1;
  font-weight: 600;
  width: 400px;
}
.count b {
  font-size: 120px;
  line-height: 0.8;
  font-weight: 800;
}
.s-btn {
  position: absolute;
  right: 64px;
  bottom: 136px;
}
.n-enter-active,
.n-leave-active {
  transition:
    transform 0.25s var(--ease),
    opacity 0.2s;
}
.n-enter-from {
  transform: translateY(40px);
  opacity: 0;
}
.n-leave-to {
  transform: translateY(-40px);
  opacity: 0;
}
</style>
