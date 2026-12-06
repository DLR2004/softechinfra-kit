#!/usr/bin/env node
// Softechinfra writing linter. Checks text against the writing system: the words and openers in no-slop.md, the
// American spellings in mechanics.md, dashes, emoji, exclamation marks, title-case headings and claim numbers.
// It reads its word lists from the tables marked `<!-- lint:avoid ... -->` in those two files, so they stay the one
// source. Node 18+, no install.
//
//   node writing/lint.mjs <file or folder>... [--public] [--json] [--quiet]
//
//   --public   the text goes on a public page or post: prices become errors
//   --json     machine-readable output
//   --quiet    errors only
//
// Skips fenced code, inline code, URLs, HTML tags, <script> and <style>. A file can opt out with
// `<!-- lint:ignore-file -->`, and a stretch with `<!-- lint:off -->` ... `<!-- lint:on -->`.
// Exit code 1 if there is any error.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { extname, join, relative, resolve } from 'node:path'

const HERE = import.meta.dirname
const args = process.argv.slice(2)
const flags = new Set(args.filter((a) => a.startsWith('--')))
const targets = args.filter((a) => !a.startsWith('--'))
if (!targets.length) {
  console.log('Usage: node writing/lint.mjs <file or folder>... [--public] [--json] [--quiet]')
  process.exit(2)
}

// ------------------------------------------------------------------ rules from the writing system
function tableRules(file) {
  const lines = readFileSync(join(HERE, file), 'utf8').split('\n')
  const rules = []
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/<!--\s*lint:avoid\s+col=(\d+)\s+level=(\w+)\s*-->/)
    if (!m) continue
    const col = Number(m[1])
    const level = m[2]
    let j = i + 1
    while (j < lines.length && !lines[j].trim().startsWith('|')) j++
    j += 2 // header and separator
    for (; j < lines.length && lines[j].trim().startsWith('|'); j++) {
      const cells = lines[j].split('|').slice(1, -1).map((c) => c.trim())
      const fix = cells.filter((_, k) => k !== col - 1).join(' ').replace(/`/g, '')
      for (const [, term] of (cells[col - 1] || '').matchAll(/`([^`]+)`/g)) rules.push({ term, level, fix, source: file })
    }
  }
  return rules
}
const words = tableRules('no-slop.md').map((r) => ({ ...r, rule: 'slop', re: phrase(r.term) }))
const spellings = tableRules('mechanics.md').map((r) => ({ ...r, rule: 'spelling', re: spelling(r.term) }))

function esc(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "['’]")
}
function phrase(term) {
  const body = esc(term).replace(/\s+/g, '\\s+')
  const end = /[?]$/.test(term) ? '' : '\\b'
  return new RegExp(`(?<![\\w-])${body}${end}`, 'gi')
}
function spelling(term) {
  let stem = esc(term)
  let tail = '(?:s|es|d|ed|ing|ings)?'
  if (/ize$/.test(term)) { stem = esc(term.slice(0, -1)); tail = '(?:e|es|ed|ing|ation|ations|er|ers)' }
  else if (/yze$/.test(term)) { stem = esc(term.slice(0, -1)); tail = '(?:e|es|ed|ing|er|ers)' }
  return new RegExp(`\\b${stem}${tail}\\b`, 'gi')
}

const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}\u{1F900}-\u{1F9FF}\u{2B50}\u{2B55}\u{2705}\u{274C}]/gu
const CLAIM = /(?<![\w.])(?:[₹$£€]\s?\d[\d,.]*\s?(?:k|m|lakh|crore|million|billion)?\+?|\d[\d,.]*\s?(?:%|\+|x\b|k\+|m\+|lakh|crore|million|billion))/giu
const PRICE = /(?:[₹$£€]\s?\d|\b(?:INR|USD|AED|GBP|EUR)\s?\d|\bper (?:month|hour|day|user)\b|\/(?:month|mo|hr)\b)/gi

// ------------------------------------------------------------------ prepare text: blank out what isn't prose
function prose(text, ext) {
  let t = text
  const blank = (s) => s.replace(/[^\n]/g, ' ')
  if (ext === '.html' || ext === '.htm') {
    t = t.replace(/<(script|style)[\s\S]*?<\/\1>/gi, blank).replace(/<!--[\s\S]*?-->/g, blank).replace(/<[^>]+>/g, blank)
    t = t.replace(/&[a-z]+;|&#\d+;/gi, (m) => ' '.repeat(m.length))
  } else {
    t = t.replace(/^(```|~~~)[\s\S]*?^\1/gm, blank).replace(/<!--[\s\S]*?-->/g, blank)
  }
  return t.replace(/`[^`\n]*`/g, blank).replace(/https?:\/\/\S+/g, blank).replace(/\]\([^)]*\)/g, (m) => '] ' + ' '.repeat(m.length - 2))
}

// ------------------------------------------------------------------ check one file
function lint(file) {
  const raw = readFileSync(file, 'utf8')
  if (/<!--\s*lint:ignore-file\s*-->/.test(raw)) return []
  const ext = extname(file).toLowerCase()
  const lines = prose(raw, ext).split('\n')
  const rawLines = raw.split('\n')
  const out = []
  let off = false
  const add = (n, col, level, rule, msg) => {
    if (level === 'warning' && flags.has('--quiet')) return
    out.push({ file: relative(process.cwd(), file), line: n + 1, col: col + 1, level, rule, msg })
  }
  lines.forEach((line, n) => {
    if (/<!--\s*lint:off\s*-->/.test(rawLines[n])) off = true
    if (/<!--\s*lint:on\s*-->/.test(rawLines[n])) { off = false; return }
    if (off) return
    for (const m of line.matchAll(/—|\s–\s|\s-\s(?=\S)/g)) {
      if (m[0] === ' - ' && /^\s*$/.test(line.slice(0, m.index))) continue // a list bullet
      add(n, m.index, m[0].trim() === '-' ? 'warning' : 'error', 'dash', 'No dashes as punctuation: use a full stop, comma, colon or brackets')
    }
    for (const m of line.matchAll(EMOJI)) add(n, m.index, 'error', 'emoji', 'No emoji in company text')
    for (const m of line.matchAll(/!(?=\s|$|["”')])/g)) add(n, m.index, 'warning', 'exclamation', 'No exclamation marks in company text')
    for (const r of [...words, ...spellings]) {
      for (const m of line.matchAll(r.re)) add(n, m.index, r.level, r.rule, `"${m[0]}": ${r.fix}`)
    }
    for (const m of line.matchAll(CLAIM)) add(n, m.index, 'warning', 'number', `"${m[0].trim()}": check it against the facts table, or label it Sample`)
    if (flags.has('--public')) for (const m of line.matchAll(PRICE)) add(n, m.index, 'error', 'price', `"${m[0]}": no prices on public pages`)
    const h = ext === '.md' && rawLines[n].match(/^#{1,6}\s+(.+)$/)
    if (h) {
      const ws = h[1].replace(/[`*_]/g, '').split(/\s+/).filter((w) => /^[A-Za-z]/.test(w))
      const caps = ws.slice(1).filter((w) => /^[A-Z][a-z]/.test(w) && w.length > 3)
      if (ws.length >= 4 && caps.length >= Math.ceil((ws.length - 1) * 0.6)) add(n, 0, 'warning', 'heading', 'Headings are sentence case')
    }
    const sentences = line.split(/(?<=[.?])\s+/)
    for (const s of sentences) if (s.split(/\s+/).filter(Boolean).length > 32) add(n, line.indexOf(s), 'warning', 'long', 'A sentence over 32 words: split it')
  })
  return out
}

// ------------------------------------------------------------------ run
const TEXT = new Set(['.md', '.txt', '.html', '.htm'])
const files = []
const walk = (p) => {
  const s = statSync(p)
  if (s.isDirectory()) {
    for (const f of readdirSync(p)) if (!/^(node_modules|\.git|\.next|dist|output)$/.test(f)) walk(join(p, f))
  } else if (TEXT.has(extname(p).toLowerCase())) files.push(p)
}
targets.forEach((t) => walk(resolve(t)))
const results = files.flatMap(lint)
const errors = results.filter((r) => r.level === 'error').length
const warnings = results.length - errors
if (flags.has('--json')) console.log(JSON.stringify({ errors, warnings, results }, null, 2))
else {
  for (const r of results) console.log(`${r.file}:${r.line}:${r.col}  ${r.level.padEnd(7)}  ${r.rule.padEnd(11)}  ${r.msg}`)
  console.log(`\n${files.length} file(s): ${errors} error(s), ${warnings} warning(s)${errors ? '' : '. Now read it out loud: the linter can\'t hear the shapes in no-slop.md.'}`)
}
process.exit(errors ? 1 : 0)
