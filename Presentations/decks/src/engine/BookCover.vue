<script setup>
import { computed } from 'vue'
import { coverUri } from './covers'
const props = defineProps({ id: { type: String, required: true }, w: { type: Number, default: 120 } })
const src = computed(() => coverUri(props.id))
</script>

<template>
  <img class="cover" :src="src" :style="{ width: `${w}px`, height: `${w * 1.5}px` }" alt="" draggable="false" />
</template>

<style scoped>
.cover {
  display: block;
  border-radius: 3px 6px 6px 3px;
  box-shadow: inset 5px 0 0 rgb(27 33 48 / 0.2);
}
</style>
