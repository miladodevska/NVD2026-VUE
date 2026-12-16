<script setup>
import Tree from '../../engine/Tree.vue'
defineProps({ step: Number })
</script>

<template>
  <Tree mode="drill" :auto="step" />
</template>
