// <img> embeds an isolated document. Keep its small, standalone palette
// in sync with the CSS used by Mermaid and Markdown tables.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const css = readFileSync('src/css/diagrams.css', 'utf8')
const palettes = [...css.matchAll(/(?:^:root|^html\[data-theme="dark"\]) \{([^}]+)\}/gm)]
  .map(([, rules]) => new Map([...rules.matchAll(/--diagram-([\w-]+): (#[\da-f]+);/g)]
    .map(([, name, value]) => [name, value])))
const [light, dark] = palettes
const marker = /<!-- palette -->|<style id="diagram-theme">[^]*?<\/style>/
const check = process.argv.includes('--check')
let count = 0

for (const dir of ['static/img', 'docs', 'i18n']) {
  for (const name of readdirSync(dir, { recursive: true })) {
    if (!name.endsWith('.svg')) continue
    const path = join(dir, name)
    const svg = readFileSync(path, 'utf8')
    if (!marker.test(svg)) continue
    const colors = new Set([...svg.matchAll(/var\(--([\w-]+)\)/g)].map(([, key]) => key))
    function rules(palette) {
      return [...colors].map(key => {
        if (!palette.has(key)) throw new Error(`Unknown color --${key} in ${path}`)
        return `--${key}: ${palette.get(key)};`
      }).join(' ')
    }
    const style = `<style id="diagram-theme">
    :root { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif; }
    :root { ${rules(light)} }
    @media (prefers-color-scheme: dark) {
      :root { ${rules(dark)} }
    }
  </style>`
    const updated = svg.replace(marker, style)
    if (updated !== svg) {
      if (check) throw new Error(`Run pnpm diagrams:sync to update ${path}`)
      writeFileSync(path, updated)
    }
    count++
  }
}
console.log(`${count} diagrams ${check ? 'checked' : 'synchronized'}.`)
