#!/usr/bin/env node
// Checks the whole kit before a release: relative links resolve, no internal-only blocks or private paths remain, no
// secrets, no em dashes in the guides, the ICM size limits hold, and no file is too big for git. Node 18+, no install.
//   node tools/check.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const SKIP = new Set(['node_modules', '.next', '.git', 'frames', '.cache'])
const TEXT = new Set(['.md', '.html', '.css', '.ts', '.tsx', '.mjs', '.js', '.json', '.txt', '.svg', '.sh', '.yml', '.yaml'])
const errors = []
const warnings = []
const files = []
const walk = (d) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n)
    const s = statSync(p)
    if (s.isDirectory()) { if (!SKIP.has(n)) walk(p) } else files.push([p, s.size])
  }
}
walk(ROOT)
const rel = (p) => relative(ROOT, p)

for (const [p, size] of files) {
  const r = rel(p)
  if (size > 50 * 1024 * 1024) errors.push(`${r}: ${(size / 1048576).toFixed(1)} MB is too big for git (limit 50 MB here)`)
  else if (size > 10 * 1024 * 1024) warnings.push(`${r}: ${(size / 1048576).toFixed(1)} MB`)
  if (/(^|\/)\.env(\.|$)/.test(r) && !r.endsWith('.env.example')) errors.push(`${r}: an env file`)
  if (!TEXT.has(extname(p)) || r.endsWith('package-lock.json') || r.startsWith('agents/bundle/')) continue
  let text = readFileSync(p, 'utf8')
  if (extname(p) === '.html') text = text.replace(/data:[^;"')]+;base64,[A-Za-z0-9+/=]+/g, '')
  const lines = text.split('\n')
  lines.forEach((line, i) => {
    const at = `${r}:${i + 1}`
    if (/<!--\s*(internal|clients):(start|end)\s*-->/.test(line)) errors.push(`${at}: an internal block marker survived the export`)
    if (/\/Users\/|~\/p-f\b|claude\.ai\/(code\/)?artifact\//.test(line)) errors.push(`${at}: a private path or link`)
    if (/sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|ghp_[A-Za-z0-9]{30,}|api[_-]?key\s*[:=]\s*["'][^"'\s]{12,}["']/.test(line)) errors.push(`${at}: looks like a secret`)
    if (r.endsWith('.md') && line.includes('—') && !/lint:ignore-file/.test(text)) errors.push(`${at}: an em dash`)
  })
  if (r.endsWith('.md')) {
    // relative links, outside code
    const prose = text.replace(/^(```|~~~)[\s\S]*?^\1/gm, '').replace(/`[^`\n]*`/g, '')
    for (const [, target] of prose.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      if (/^(?:[a-z]+:|#|\[)/i.test(target) || /[…\[{$<]/.test(target) || /(^|\/)templates\//.test(r)) continue
      const path = decodeURI(target.split('#')[0])
      if (path && !existsSync(resolve(dirname(p), path))) errors.push(`${r}: broken link ${target}`)
    }
    const n = lines.length
    if (/(^|\/)CONTEXT\.md$/.test(r) && n > 80) warnings.push(`${r}: ${n} lines (ICM keeps routing files under 80)`)
    if (/^(writing|documentation|video|agents)\//.test(r) && !/CONTEXT\.md$/.test(r) && n > 200) warnings.push(`${r}: ${n} lines (ICM keeps reference files under 200)`)
  }
  if (extname(p) === '.html') {
    for (const [, target] of text.matchAll(/\b(?:src|href)="([^"#?]+)[^"]*"/g)) {
      if (/^(?:[a-z]+:|\/\/|\{\{)/i.test(target) || target.startsWith('#') || /[…\[{$<]/.test(target)) continue
      if (!existsSync(resolve(dirname(p), decodeURI(target)))) errors.push(`${r}: broken reference ${target}`)
    }
  }
}

for (const w of warnings) console.log(`warning  ${w}`)
for (const e of errors) console.log(`error    ${e}`)
console.log(`\ncheck: ${files.length} files, ${errors.length} error(s), ${warnings.length} warning(s)`)
process.exit(errors.length ? 1 : 0)
