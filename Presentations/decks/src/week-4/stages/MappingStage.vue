<script setup>
import { computed, ref, watch, inject, nextTick } from 'vue'
import BookCover from '../../engine/BookCover.vue'
import { coverSvg } from '../../engine/covers'
const props = defineProps({ step: { type: Number, default: 0 } })
const { spot } = inject('deck')

// real answers from openlibrary.org/search.json
const DOCS = [
  { key: '/works/OL893414W', title: 'Dune', author_name: ['Frank Herbert'], first_publish_year: 1965, cover_i: 11481354 },
  { key: '/works/OL1168083W', title: '1984', author_name: ['George Orwell'], first_publish_year: 1949, cover_i: 9267242 },
  { key: '/works/OL23663213W', title: 'Murakami Haruki', author_name: ['Norihiro Katō'], first_publish_year: 1997 },
]
const FIELDS = [
  ['key', 'id', (d) => d.key.replace('/works/', '')],
  ['title', 'title', (d) => d.title],
  ['author_name', 'author', (d) => d.author_name?.[0] ?? 'Unknown author'],
  ['first_publish_year', 'year', (d) => d.first_publish_year ?? null],
  ['cover_i', 'coverId', (d) => d.cover_i ?? null],
]
const pick = ref(0)
const doc = computed(() => DOCS[pick.value])
const done = ref(new Set())
const box = ref(null)
const { scale } = inject('deck')

watch(() => props.step, (s, old) => {
  done.value = new Set(FIELDS.slice(0, old === undefined ? s : Math.max(0, s - 1)).map((f) => f[0]))
  if (old !== undefined && s > 0) nextTick(() => move(s - 1))
}, { immediate: true })

async function move(i) {
  const [from] = FIELDS[i]
  if (!box.value) return
  spot.value = [27 + i, 27 + i]
  const a = box.value.querySelector(`[data-from="${from}"]`)
  const b = box.value.querySelector(`[data-to="${from}"]`)
  const [ra, rb, r0] = [a, b, box.value].map((e) => e.getBoundingClientRect())
  const ghost = a.cloneNode(true)
  ghost.className = 'ghost'
  box.value.append(ghost)
  const k = scale.value
  const at = (r) => `translate(${(r.left - r0.left) / k}px, ${(r.top - r0.top) / k}px)`
  await ghost.animate([{ transform: at(ra) }, { transform: at(rb) }], { duration: 650, easing: 'cubic-bezier(.6,0,.1,1)' }).finished.catch(() => {})
  ghost.remove()
  done.value = new Set([...done.value, from])
}
async function all() {
  done.value = new Set()
  for (let i = 0; i < 5; i++) await move(i)
}
function choose(i) {
  pick.value = i
  all()
}
const show = (v) => (typeof v === 'string' ? `'${v}'` : String(v))
</script>

<template>
  <div ref="box" class="map">
    <div class="s-dark json">
      <em>Open Library sends</em>
      <p v-for="([from], i) in FIELDS" :key="from">
        <span class="t-key">{{ from }}</span>:
        <button v-if="doc[from] !== undefined" :data-from="from" :class="{ used: done.has(from) }" @click="move(i)">{{ JSON.stringify(doc[from]) }}</button>
        <button v-else class="none" :data-from="from" @click="move(i)">missing</button>
      </p>
    </div>
    <div class="s-card book">
      <div class="pic" :class="{ full: done.has('cover_i') && doc.cover_i }">
        <Transition name="pop">
          <BookCover v-if="done.has('cover_i') && doc.cover_i && coverSvg(FIELDS[0][2](doc))" :id="FIELDS[0][2](doc)" :w="170" />
        </Transition>
      </div>
      <div>
        <p v-for="[from, to, f] in FIELDS" :key="to">
          <b>{{ to }}:</b> <span :data-to="from" :class="{ in: done.has(from) }">{{ done.has(from) ? show(f(doc)) : '…' }}</span>
        </p>
      </div>
    </div>
    <div class="s-tabs">
      <button v-for="(d, i) in DOCS" :key="d.key" :class="{ on: pick === i }" @click="choose(i)">{{ d.title }}{{ d.cover_i ? '' : ', no cover' }}</button>
    </div>
  </div>
</template>

<style scoped>
.map {
  position: absolute;
  inset: 0;
}
.json {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 212px;
  padding: 22px 30px;
}
em {
  font: 500 21px/1 system-ui, sans-serif;
  color: #9d9d9d;
}
.json p {
  margin: 9px 0 0;
  white-space: nowrap;
}
.json button,
.map :deep(.ghost) {
  border: 0;
  font: 600 24px/1 var(--mono);
  background: #fff;
  color: var(--ink);
  border-radius: 8px;
  padding: 8px 12px;
  cursor: pointer;
  transition: opacity 0.3s;
}
.map :deep(.ghost) {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 5;
}
.json .used {
  opacity: 0.35;
}
.json .none {
  background: #3a3a3a;
  color: #aaa;
}
.book {
  position: absolute;
  left: 64px;
  right: 64px;
  top: 555px;
  height: 300px;
  padding: 22px 26px;
  display: flex;
  gap: 28px;
  align-items: center;
}
.pic {
  width: 170px;
  height: 255px;
  border: 4px dashed #bbb;
  border-radius: 8px;
  flex: none;
}
.pic.full {
  border-color: transparent;
}
.pic :deep(img) {
  margin: -4px;
}
.book p {
  margin: 0;
  font: 500 24px/47px var(--mono);
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.book span {
  color: #999;
}
.book .in {
  color: var(--ink);
}
.s-tabs {
  position: absolute;
  left: 64px;
  top: 882px;
}
.pop-enter-active {
  transition: transform 0.5s var(--spring);
}
.pop-enter-from {
  transform: scale(0) rotate(-12deg);
}
</style>
