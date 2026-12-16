<script setup>
defineProps({ step: Number, week: String, heading: String })
</script>

<template>
  <div class="cover">
    <p>{{ week }}</p>
    <h1>{{ heading }}</h1>
  </div>
</template>

<style scoped>
.cover {
  position: absolute;
  left: 64px;
  top: 72px;
  right: 64px;
}
h1 {
  margin: 14px 0 0;
  font: 500 132px/0.98 var(--serif);
  font-optical-sizing: auto;
  letter-spacing: -0.02em;
  max-width: 1600px;
  text-wrap: balance;
  animation: rise 1s var(--ease) 0.1s backwards;
}
p {
  margin: 0;
  font-size: 34px;
  font-weight: 600;
  color: var(--muted);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
}
</style>
