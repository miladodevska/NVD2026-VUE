<script setup>
import { ref, watch, computed } from 'vue'
const props = defineProps({ step: { type: Number, default: 0 }, questions: { type: Array, required: true }, url: Boolean })
const q = computed(() => props.questions[props.step])
const tried = ref([])
const solved = computed(() => tried.value.includes(q.value.right))
watch(() => props.step, () => (tried.value = []))
</script>

<template>
  <div :key="step" class="quiz">
    <p class="q"><code v-if="url">{{ q.q }}</code><template v-else>{{ q.q }}</template></p>
    <div class="opts">
      <button
        v-for="(o, i) in q.options"
        :key="o"
        :class="{ right: solved && i === q.right, wrong: i !== q.right && tried.includes(i), rest: solved && i !== q.right }"
        :style="{ '--i': i }"
        @click="solved || tried.push(i)"
      >
        {{ o }}
      </button>
    </div>
    <Transition name="why">
      <p v-if="solved" class="why">{{ q.why }}</p>
    </Transition>
    <p class="count">{{ step + 1 }} of {{ questions.length }}</p>
  </div>
</template>

<style scoped>
.quiz {
  position: absolute;
  inset: 250px 64px 110px;
}
.q {
  margin: 0;
  font-size: 62px;
  font-weight: 700;
  line-height: 1.12;
  max-width: 1600px;
  min-height: 150px;
  text-wrap: balance;
}
.q code {
  display: inline-block;
  font: 600 54px/1 var(--mono);
  letter-spacing: -0.02em;
  background: #fff;
  border-radius: 60px;
  padding: 32px 54px;
}
.opts {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 22px;
  margin-top: 44px;
}
button {
  border: 0;
  background: #fff;
  color: var(--ink);
  border-radius: 22px;
  min-height: 170px;
  padding: 20px;
  font: 600 31px/1.25 var(--mono);
  letter-spacing: -0.03em;
  cursor: pointer;
  animation: deal 0.5s var(--spring) calc(var(--i) * 70ms + 0.1s) backwards;
  transition:
    transform 0.25s var(--spring),
    background 0.3s,
    opacity 0.3s;
}
button:hover {
  transform: translateY(-8px);
}
@keyframes deal {
  from {
    transform: translateY(80px);
    opacity: 0;
  }
}
.right {
  background: var(--ink);
  color: #fff;
  transform: scale(1.05);
}
.rest {
  opacity: 0.4;
}
.wrong {
  opacity: 0.4;
  animation: shake 0.4s;
  text-decoration: line-through;
}
@keyframes shake {
  25% { transform: translateX(-12px); }
  50% { transform: translateX(10px); }
  75% { transform: translateX(-5px); }
}
.why {
  margin: 48px 0 0;
  font-size: 42px;
  line-height: 1.25;
  font-weight: 600;
  max-width: 1500px;
  text-wrap: pretty;
}
.why-enter-active {
  transition: clip-path 0.6s var(--ease);
}
.why-enter-from {
  clip-path: inset(0 100% 0 0);
}
.why-enter-to {
  clip-path: inset(0 0 0 0);
}
.count {
  position: absolute;
  right: 0;
  top: -150px;
  margin: 0;
  font-size: 32px;
  font-weight: 600;
}
</style>
