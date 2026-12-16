// Builds each deck into one HTML file that opens with a double-click, offline.
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const decks = {
  4: 'Chapter_6_7_Global_Composition_and_Routing.html',
  5: 'Chapter_9_10_State_of_Vue_and_Pinia.html',
}
const only = process.argv[2]

for (const [week, name] of Object.entries(decks)) {
  if (only && only !== week) continue
  execSync('npx vite build --logLevel warn', { stdio: 'inherit', env: { ...process.env, DECK: week } })
  const dir = `dist/week-${week}`
  let html = fs.readFileSync(`${dir}/index.html`, 'utf8')
  const read = (p) => fs.readFileSync(path.join(dir, p), 'utf8')
  let script = ''
  html = html
    .replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, p) => `<style>${read(p)}</style>`)
    .replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, p) => {
      script += read(p).replaceAll('</script', '<\\/script').replaceAll('<!--', '<\\!--')
      return ''
    })
  html = html.replace('</body>', () => `<script type="module">${script}</script>\n</body>`)
  if (/(src|href)="\/?assets\//.test(html)) throw new Error('An asset was not inlined')
  fs.writeFileSync(`../${name}`, html)
  console.log(`Presentations/${name}  ${(html.length / 1024).toFixed(0)} kB`)
}
