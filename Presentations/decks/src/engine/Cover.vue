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
  top: 64px;
  right: 64px;
}
h1 {
  margin: 18px 0 20px;
  font-size: 148px;
  line-height: 0.94;
  font-weight: 900;
  letter-spacing: -0.025em;
  max-width: 1700px;
  text-wrap: balance;
}
p {
  margin: 0;
  font-size: 40px;
  font-weight: 700;
}
</style>
