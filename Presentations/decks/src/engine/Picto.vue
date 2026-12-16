<script setup>
// Small looping drawings, one per idea. Black, white and the slide's own colour.
defineProps({ name: { type: String, required: true } })
</script>

<template>
  <svg viewBox="0 0 360 260" preserveAspectRatio="xMinYMid" aria-hidden="true">
    <g v-if="name === 'inject'">
      <path class="thin" d="M70 46v168M70 130h0" />
      <path class="line" d="M70 46C330 40 330 220 70 214" />
      <rect x="30" y="16" width="80" height="60" rx="14" />
      <rect x="30" y="100" width="80" height="60" rx="14" class="ghost" />
      <rect x="30" y="184" width="80" height="60" rx="14" />
      <circle r="17" class="w"><animateMotion dur="2.2s" repeatCount="indefinite" path="M70 46C330 40 330 220 70 214" keyTimes="0;.8;1" keyPoints="0;1;1" calcMode="linear" /></circle>
    </g>
    <g v-else-if="name === 'plugin'">
      <rect x="180" y="40" width="170" height="180" rx="18" />
      <path class="gap" d="M180 100h44M180 160h44" />
      <g class="plug">
        <rect x="20" y="72" width="100" height="116" rx="18" class="w" />
        <path class="prong" d="M118 100h44M118 160h44" />
      </g>
    </g>
    <g v-else-if="name === 'global'">
      <rect x="20" y="90" width="90" height="80" rx="14" />
      <g class="copies">
        <rect v-for="i in 9" :key="i" :x="150 + ((i - 1) % 3) * 70" :y="24 + Math.floor((i - 1) / 3) * 76" width="58" height="60" rx="12" class="w" :style="{ animationDelay: `${i * 0.13}s` }" />
      </g>
    </g>
    <g v-else-if="name === 'dynamic'">
      <rect x="20" y="20" width="320" height="220" rx="22" />
      <g class="shapes">
        <circle cx="180" cy="130" r="72" class="w s1" />
        <rect x="112" y="62" width="136" height="136" rx="12" class="w s2" />
      </g>
    </g>
    <g v-else-if="name === 'routes'">
      <rect x="10" y="16" width="200" height="54" rx="27" class="w" /><rect x="10" y="103" width="200" height="54" rx="27" class="w" /><rect x="10" y="190" width="200" height="54" rx="27" class="w" />
      <rect x="270" y="10" width="80" height="66" rx="12" /><rect x="270" y="97" width="80" height="66" rx="12" /><rect x="270" y="184" width="80" height="66" rx="12" />
      <path class="line dash" d="M214 43h52M214 130h52M214 217h52" />
    </g>
    <g v-else-if="name === 'view'">
      <rect x="20" y="10" width="320" height="240" rx="20" />
      <rect x="44" y="34" width="70" height="20" rx="10" class="w" /><rect x="250" y="34" width="66" height="20" rx="10" class="w" />
      <svg x="44" y="78" width="272" height="148" viewBox="0 0 272 148">
        <g class="pages"><rect width="272" height="148" rx="12" class="w" /><rect x="292" width="272" height="148" rx="12" class="c" /><rect x="584" width="272" height="148" rx="12" class="w" /></g>
      </svg>
    </g>
    <g v-else-if="name === 'params'">
      <rect x="10" y="22" width="340" height="62" rx="31" class="w" />
      <text x="40" y="62" class="m">/books/</text>
      <rect x="152" y="33" width="104" height="40" rx="10" /><text x="166" y="61" class="m inv">:id</text>
      <path class="line dash" d="M204 88v54" />
      <rect x="120" y="148" width="168" height="100" rx="16" />
      <g class="books"><rect v-for="i in 5" :key="i" :x="140 + i * 22" y="168" width="16" height="60" rx="3" class="w" :style="{ animationDelay: `${i * 0.35}s` }" /></g>
    </g>
    <g v-else-if="name === 'nested'">
      <rect x="20" y="10" width="320" height="240" rx="20" />
      <rect x="54" y="44" width="252" height="172" rx="16" class="w" />
      <rect x="88" y="78" width="184" height="104" rx="12" class="c beat" />
    </g>
    <g v-else-if="name === 'two'">
      <rect x="20" y="20" width="140" height="80" rx="16" /><rect x="200" y="20" width="140" height="80" rx="16" />
      <path class="line" d="M90 100v50M270 100v50" />
      <circle cx="90" cy="196" r="44" class="w" /><circle cx="270" cy="196" r="44" class="w" />
      <path class="line" d="M166 186l28 24M194 186l-28 24" />
    </g>
    <g v-else-if="name === 'up'">
      <path class="line" d="M180 60 70 200M180 60l110 140" />
      <rect x="130" y="20" width="100" height="70" rx="14" /><rect x="20" y="170" width="100" height="70" rx="14" class="w" /><rect x="240" y="170" width="100" height="70" rx="14" class="w" />
      <circle r="15" class="c k"><animateMotion dur="2.4s" repeatCount="indefinite" path="M70 200 180 60 290 200" /></circle>
    </g>
    <g v-else-if="name === 'store'">
      <path class="line" d="M180 130 50 50M180 130 50 210M180 130 310 50M180 130l130 80" />
      <rect x="10" y="20" width="80" height="60" rx="14" class="w" /><rect x="10" y="180" width="80" height="60" rx="14" class="w" /><rect x="270" y="20" width="80" height="60" rx="14" class="w" /><rect x="270" y="180" width="80" height="60" rx="14" class="w" />
      <circle cx="180" cy="130" r="56" class="beat" />
    </g>
    <g v-else-if="name === 'live'">
      <rect x="20" y="20" width="320" height="220" rx="20" />
      <path class="wave" d="M40 130h60l22-56 36 112 30-84 16 28h116" />
    </g>
    <g v-else-if="name === 'survive'">
      <rect x="20" y="20" width="200" height="130" rx="16" class="w fade" />
      <rect x="140" y="110" width="200" height="130" rx="16" /><circle cx="240" cy="175" r="34" class="w beat" />
    </g>
    <g v-else-if="name === 'guard'">
      <rect x="150" y="10" width="34" height="240" rx="10" />
      <rect class="gate" x="150" y="112" width="180" height="26" rx="13" />
      <circle r="20" class="w"><animateMotion dur="3s" repeatCount="indefinite" path="M20 125H120H330" keyTimes="0;.35;.6;1" keyPoints="0;.32;.32;1" calcMode="linear" /></circle>
    </g>
  </svg>
</template>

<style scoped>
svg {
  width: 100%;
  max-height: 300px;
  overflow: visible;
}
svg svg { overflow: hidden; }
.w { fill: #fff; }
.c { fill: var(--field, #fff); }
.k { fill: #fff; stroke: var(--ink); stroke-width: 6; }
.ghost { opacity: 0.22; }
.line { fill: none; stroke: var(--ink); stroke-width: 9; stroke-linecap: round; }
.thin { stroke: rgb(27 33 48 / 0.22); stroke-width: 7; }
.gap { stroke: rgb(255 255 255 / 0.9); stroke-width: 20; stroke-linecap: round; }
.prong { stroke: #fff; stroke-width: 13; stroke-linecap: round; }
.plug { animation: plug 3s var(--ease) infinite; }
@keyframes plug { 0%, 20% { transform: none; } 45%, 85% { transform: translateX(58px); } 100% { transform: none; } }
.copies rect { animation: copy 3.2s var(--spring) infinite backwards; transform-box: fill-box; transform-origin: center; }
@keyframes copy { 0% { transform: scale(0); } 15%, 85% { transform: scale(1); } 100% { transform: scale(0); } }
.shapes > * { transform-box: fill-box; transform-origin: center; animation: swap 3s var(--ease) infinite; }
.s2 { animation-delay: -1.5s !important; }
@keyframes swap { 0%, 40% { transform: none; opacity: 1; } 50%, 90% { transform: translateY(-40px) scale(0.5); opacity: 0; } 100% { transform: none; opacity: 1; } }
.dash { stroke-dasharray: 4 16; animation: dash 0.9s linear infinite; }
@keyframes dash { to { stroke-dashoffset: -20; } }
.pages { animation: pages 4.500s var(--ease) infinite; }
@keyframes pages { 0%, 30% { transform: none; } 40%, 65% { transform: translateX(-292px); } 75%, 100% { transform: translateX(-584px); } }
.m { font: 700 28px var(--mono); }
.inv { fill: #fff; }
.books rect { animation: lift 1.75s infinite; }
@keyframes lift { 0%, 25%, 100% { transform: none; } 12% { transform: translateY(-14px); } }
.beat { transform-box: fill-box; transform-origin: center; animation: beat 1.600s var(--ease) infinite alternate; }
@keyframes beat { to { transform: scale(0.82); } }
.wave { fill: none; stroke: #fff; stroke-width: 9; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 700; animation: wave 2.600s linear infinite; }
@keyframes wave { from { stroke-dashoffset: 700; } 70%, to { stroke-dashoffset: 0; } }
.fade { animation: fade 2.4s infinite alternate; }
@keyframes fade { to { opacity: 0.15; } }
.gate { transform-origin: 167px 125px; animation: gate 3s infinite; }
@keyframes gate { 0%, 30% { transform: none; } 45%, 85% { transform: rotate(-80deg); } 100% { transform: none; } }
</style>
