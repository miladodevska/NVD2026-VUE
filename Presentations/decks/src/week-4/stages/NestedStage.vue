<script setup>
import { ref, watch } from 'vue'
import BookCover from '../../engine/BookCover.vue'
const props = defineProps({ step: { type: Number, default: 0 } })
const tab = ref('Overview')
const gap = ref(0)
const bump = ref(0)
function show(t) {
  if (tab.value === t) return
  tab.value = t
  bump.value++
}
watch(() => props.step, (s) => {
  gap.value = s === 2 ? 100 : 0
  if (s) show(s === 1 ? 'Notes' : 'Overview')
}, { immediate: true })
</script>

<template>
  <div class="s-tabs tabs">
    <button v-for="t in ['Overview', 'Notes']" :key="t" :class="{ on: tab === t }" @click="show(t)">{{ t }}</button>
  </div>
  <p class="url">/books/OL893414W<Transition name="u"><b v-if="tab === 'Notes'">/notes</b></Transition></p>

  <div class="scene">
    <div class="iso" :style="{ '--g': gap / 100 }">
      <div class="layer app"><b>App</b><nav>My shelf<span>Discover</span></nav></div>
      <div class="layer detail">
        <b>BookDetailView</b>
        <BookCover id="OL893414W" :w="112" />
        <strong>Dune</strong>
        <div class="t"><span :class="{ on: tab === 'Overview' }">Overview</span><span :class="{ on: tab === 'Notes' }">Notes</span></div>
      </div>
      <Transition name="in" mode="out-in">
        <div :key="tab" class="layer inner">
          <b>Book{{ tab }}</b>
          <p v-if="tab === 'Overview'">Author: Frank Herbert<br />Status: Read</p>
          <p v-else>“Fear is the mind-killer.”</p>
        </div>
      </Transition>
    </div>
  </div>

  <label class="slider">Together <input v-model.number="gap" type="range" min="0" max="100" aria-label="Pull the layers apart" /> Apart</label>
</template>

<style scoped>
.tabs {
  position: absolute;
  left: 64px;
  top: 196px;
}
.url {
  position: absolute;
  left: 400px;
  top: 212px;
  margin: 0;
  font: 600 25px/1.4 var(--mono);
  letter-spacing: -0.02em;
}
.url b {
  background: var(--yellow);
  border-radius: 7px;
  padding: 3px 2px;
}
.u-enter-active {
  transition: opacity 0.3s;
}
.u-enter-from {
  opacity: 0;
}
.scene {
  position: absolute;
  left: 0;
  right: 0;
  top: 300px;
  height: 590px;
  perspective: 2600px;
}
.iso {
  position: absolute;
  left: 84px;
  top: 20px;
  width: 632px;
  height: 530px;
  transform-style: preserve-3d;
  transform: translate(calc(var(--g) * -70px), calc(var(--g) * 90px)) rotateX(calc(var(--g) * 52deg)) rotateZ(calc(var(--g) * -32deg)) scale(calc(1 - var(--g) * 0.14));
  transition: transform 0.9s var(--ease);
}
.layer {
  position: absolute;
  border-radius: 22px;
  transition: transform 0.9s var(--ease), opacity 0.2s;
}
.layer b {
  font: 600 25px/1 var(--mono);
}
.app {
  inset: 0;
  background: var(--ink);
  color: #fff;
  padding: 24px 28px;
}
.app nav {
  position: absolute;
  right: 28px;
  top: 22px;
  font-size: 25px;
  font-weight: 600;
}
.app span {
  margin-left: 22px;
  opacity: 0.6;
}
.detail {
  inset: 78px 28px 28px;
  background: #fff;
  padding: 24px 28px;
  transform: translateZ(calc(var(--g) * 150px));
}
.detail :deep(img) {
  margin-top: 22px;
}
.detail strong {
  position: absolute;
  left: 170px;
  top: 70px;
  font-size: 46px;
}
.t {
  position: absolute;
  left: 170px;
  top: 142px;
  font-size: 26px;
  font-weight: 600;
}
.t span {
  margin-right: 24px;
  padding-bottom: 6px;
  color: #777;
}
.t .on {
  color: var(--ink);
  border-bottom: 5px solid var(--ink);
}
.inner {
  left: 198px;
  top: 282px;
  width: 378px;
  height: 196px;
  background: var(--yellow);
  padding: 24px 26px;
  transform: translateZ(calc(var(--g) * 300px));
}
.inner p {
  margin: 20px 0 0;
  font-size: 30px;
  line-height: 1.35;
  font-weight: 500;
}
.in-enter-active,
.in-leave-active {
  transition:
    transform 0.3s var(--ease),
    opacity 0.2s;
}
.in-enter-from,
.in-leave-to {
  opacity: 0;
  transform: translateZ(calc(var(--g) * 300px)) translateX(50px);
}
.slider {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 912px;
  display: flex;
  align-items: center;
  gap: 24px;
  font-size: 30px;
  font-weight: 700;
}
input {
  flex: 1;
  appearance: none;
  height: 14px;
  border-radius: 7px;
  background: rgb(27 33 48 / 0.2);
  cursor: grab;
}
input::-webkit-slider-thumb {
  appearance: none;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--ink);
}
input::-moz-range-thumb {
  width: 46px;
  height: 46px;
  border: 0;
  border-radius: 50%;
  background: var(--ink);
}
</style>
