<script setup>
// A slide with one idea and nothing else
defineProps({ step: Number, text: String, sub: String })
</script>

<template>
  <div class="st">
    <p class="big">{{ text }}</p>
    <p v-if="sub" class="sub">{{ sub }}</p>
  </div>
</template>

<style scoped>
.st {
  position: absolute;
  left: 160px;
  right: 160px;
  top: 0;
  bottom: 120px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.big {
  margin: 0;
  font: 400 88px/1.12 var(--serif);
  font-optical-sizing: auto;
  letter-spacing: -0.015em;
  text-wrap: balance;
  max-width: 1500px;
  animation: rise 0.9s var(--ease) 0.15s backwards;
}
.sub {
  margin: 44px 0 0;
  padding-left: 30px;
  border-left: 5px solid currentColor;
  font-size: 38px;
  line-height: 1.35;
  font-weight: 500;
  color: var(--muted);
  max-width: 1200px;
  animation: rise 0.9s var(--ease) 0.5s backwards;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(28px);
  }
}
</style>
