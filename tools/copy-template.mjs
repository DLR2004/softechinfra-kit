#!/usr/bin/env node
// Copies an HTML template to a new place and rewrites its relative paths (src, href, url(...)) so the logo, fonts
// and images it points to still load from there. Node 18+, no install.
//   node tools/copy-template.mjs design-system/templates/share-image.html workspaces/design/stages/03-build/output/launch.html
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'

const [src, dest] = process.argv.slice(2)
if (!src || !dest) {
  console.log('Usage: node tools/copy-template.mjs <template.html> <new.html>')
  process.exit(2)
}
const from = dirname(resolve(src))
const to = dirname(resolve(dest))
if (existsSync(dest)) {
  console.error(`${dest} already exists; pick another name or move it first`)
  process.exit(1)
}
const fix = (p) => {
  if (/^(?:[a-z]+:|\/|#|\{\{)/i.test(p) || !p.trim()) return p
  const [path, rest = ''] = p.split(/(?=[?#])/)
  return relative(to, resolve(from, path)).split('\\').join('/') + rest
}
let html = readFileSync(src, 'utf8')
let count = 0
html = html.replace(/\b(src|href)=(["'])([^"']+)\2/g, (m, attr, q, p) => {
  const n = fix(p)
  if (n !== p) count++
  return `${attr}=${q}${n}${q}`
})
html = html.replace(/url\((["']?)([^)"']+)\1\)/g, (m, q, p) => {
  const n = fix(p)
  if (n !== p) count++
  return `url(${q}${n}${q})`
})
mkdirSync(to, { recursive: true })
writeFileSync(dest, html)
console.log(`${dest}: ${count} path(s) rewritten`)
