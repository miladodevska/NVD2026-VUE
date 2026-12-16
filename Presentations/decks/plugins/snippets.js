// Turns real course files into VS Code-coloured snippets at build time.
// A snippet is either { file, lines, path } (read from the repo) or { code, path, start }.
import fs from 'node:fs'
import path from 'node:path'
import { createHighlighter } from 'shiki'
import { toKeyedTokens } from 'shiki-magic-move/core'

const ID = 'virtual:snippets'
const LANGS = { '.vue': 'vue', '.js': 'javascript', '.json': 'json' }

const ranges = (lines) => lines?.split(',').map((p) => p.split('-').map(Number)) ?? [[1, 1e9]]

// Soft wrap like VS Code: continuation rows keep the indent and have no line number
function wrap(rows, cols) {
  return rows.flatMap(({ n, t }) => {
    const out = []
    const indent = t.match(/^ */)[0]
    let rest = t
    while (rest.length > cols) {
      let at = rest.lastIndexOf(' ', cols)
      if (at <= indent.length) break
      out.push(rest.slice(0, at))
      rest = indent + rest.slice(at + 1)
    }
    out.push(rest)
    return out.map((text, i) => ({ n: i ? null : n, t: text }))
  })
}

export default function snippets(root, defsFile) {
  let highlighter
  return {
    name: 'deck-snippets',
    resolveId: (id) => (id === ID ? '\0' + ID : null),
    async load(id) {
      if (id !== '\0' + ID) return
      this.addWatchFile(defsFile)
      highlighter ??= await createHighlighter({ themes: ['dark-plus'], langs: ['vue', 'javascript', 'json'] })
      const defs = (await import(defsFile + '?t=' + Date.now())).default
      const out = {}
      for (const [name, def] of Object.entries(defs)) {
        let text = def.code
        if (def.file) {
          const full = path.join(root, def.file)
          this.addWatchFile(full)
          text = fs.readFileSync(full, 'utf8')
        }
        let rows = text.replace(/\n$/, '').split('\n').map((t, i) => ({ n: i + 1, t }))
        if (def.strip) rows = rows.map((r) => ({ ...r, t: r.t.replace(/ \/\/ .*$/, '') }))
        if (def.edit) rows = def.edit(rows)
        rows = wrap(rows, def.cols ?? 66)
        const shown = def.path ?? def.file.replace(/^week-\d\//, '')
        const lang = LANGS[path.extname(shown)]
        // colour the whole file, then keep the wanted lines: the grammar needs the context
        const { tokens: lines } = highlighter.codeToTokens(rows.map((r) => r.t).join('\n'), { lang, theme: 'dark-plus' })
        const want = ranges(def.lines)
        let n = 0
        const keep = rows.map((r) => ((n = r.n ?? n), want.some(([a, b = a]) => n >= a && n <= b)))
        const picked = lines.filter((_, i) => keep[i])
        rows = rows.filter((_, i) => keep[i])
        const code = rows.map((r) => r.t).join('\n')
        const { tokens, hash } = toKeyedTokens(code, picked)
        out[name] = {
          path: shown,
          lang,
          code,
          hash,
          tokens: tokens.map(({ content, color, key }) => ({ content, color, key })),
          // a fold mark sits on a row when the next numbered row skips ahead
          rows: rows.map((r, i) => {
            const next = rows.slice(i + 1).find((x) => x.n != null)
            const last = rows[i + 1]?.n != null
            return { n: r.n, len: r.t.length, fold: last && r.n != null && next && next.n > r.n + 1 && !def.nofold }
          }),
        }
      }
      return `export default ${JSON.stringify(out)}`
    },
  }
}
