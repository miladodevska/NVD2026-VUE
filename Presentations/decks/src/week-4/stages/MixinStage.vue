<script setup>
defineProps({ step: { type: Number, default: 0 } })
</script>

<template>
  <div class="mix" :class="`s${step}`">
    <div class="src a"><b>{{ step < 2 ? 'shelfMixin' : 'useBooks()' }}</b></div>
    <div class="src b"><b>{{ step < 2 ? 'searchMixin' : 'useBookSearch()' }}</b></div>
    <i class="chip x1">books</i>
    <i class="chip x2">{{ step < 2 ? 'error' : 'shelfError' }}</i>
    <i class="chip y1">results</i>
    <i class="chip y2">{{ step < 2 ? 'error' : 'searchError' }}</i>
    <div class="comp"><b>ShelfPage</b></div>
    <p v-if="step === 1" class="q">Which error is this? The shelf’s is gone.</p>
  </div>
</template>

<style scoped>
.mix {
  position: absolute;
  inset: 0;
}
.src,
.comp {
  position: absolute;
  background: var(--ink);
  color: #fff;
  border-radius: 22px;
  padding: 26px 30px;
  font: 600 28px/1 var(--mono);
}
.src {
  top: 250px;
  width: 322px;
  height: 250px;
}
.a { left: 64px; }
.b { right: 64px; }
.comp {
  left: 64px;
  right: 64px;
  top: 620px;
  height: 250px;
}
.chip {
  position: absolute;
  z-index: 2;
  font: 600 27px/1 var(--mono);
  background: #fff;
  border-radius: 12px;
  padding: 20px 0;
  width: 150px;
  text-align: center;
  left: 0;
  top: 0;
  transition: transform 0.9s var(--ease), width 0.5s, opacity 0.4s 0.6s, background 0.3s 0.6s;
}
.x1 { transform: translate(88px, 400px); }
.x2 { transform: translate(88px, 322px); }
.y1 { transform: translate(438px, 400px); }
.y2 { transform: translate(438px, 322px); }
.x2, .y2 { background: var(--yellow); }
.s1 .x1 { transform: translate(94px, 730px); }
.s1 .y1 { transform: translate(264px, 730px); }
.s1 .x2 { transform: translate(490px, 730px) scale(0.8); opacity: 0; }
.s1 .y2 { transform: translate(490px, 730px) scale(1.25); background: var(--coral); }
.s2 .x1 { transform: translate(94px, 690px); }
.s2 .y1 { transform: translate(94px, 775px); }
.s2 .x2 { width: 215px; transform: translate(270px, 690px); background: #fff; }
.s2 .y2 { width: 215px; transform: translate(270px, 775px); background: #fff; }
.q {
  position: absolute;
  left: 64px;
  top: 900px;
  margin: 0;
  font-size: 34px;
  font-weight: 700;
}
</style>
