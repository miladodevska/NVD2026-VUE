<script setup>
defineProps({ path: { type: String, required: true } })
</script>

<template>
  <svg v-if="path.endsWith('.vue')" viewBox="0 0 24 21" width="18" height="16" aria-hidden="true">
    <path d="M0 0h4.700L12 12.600 19.300 0H24L12 20.800z" fill="#41b883" />
    <path d="M4.700 0H9.200L12 5l2.800-5h4.500L12 12.600z" fill="#35495e" />
  </svg>
  <b v-else class="js" aria-hidden="true">{{ path.endsWith('.json') ? '{}' : 'JS' }}</b>
</template>

<style scoped>
.js {
  font: 700 14px/1 -apple-system, system-ui, sans-serif;
  color: #e8d44d;
}
</style>
