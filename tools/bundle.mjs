#!/usr/bin/env node
// Builds agents/bundle/: the kit as six Markdown files, to upload as a chat assistant's knowledge (ChatGPT, Claude
// Projects, Gemini Gems). Each file is a run of source files, each under a "Source:" line naming where it lives, so an
// answer can be traced back. Never edit the bundle by hand: edit the source and run this again. Node 18+, no install.
//   node tools/bundle.mjs
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const OUT = join(ROOT, 'agents/bundle')

const md = (dir) =>
  readdirSync(join(ROOT, dir))
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => `${dir}/${f}`)
const stages = (ws) => [`workspaces/${ws}/CONTEXT.md`, ...readdirSync(join(ROOT, `workspaces/${ws}/stages`)).sort().map((s) => `workspaces/${ws}/stages/${s}/CONTEXT.md`)]

const BUNDLES = [
  ['01-core.md', 'The rules that always apply, the brand, the voice, No slop, mechanics and the review checks. Read this first.', [
    'AGENTS.md',
    'design-system/brand/brand-guidelines.md',
    'design-system/brand/voice-and-copy.md',
    'writing/no-slop.md',
    'writing/mechanics.md',
    'writing/review.md',
  ]],
  ['02-writing.md', 'How to write for each channel, with before-and-after examples.', [
    'writing/CONTEXT.md',
    ...md('writing/channels'),
    'writing/examples.md',
  ]],
  ['03-documentation.md', 'How Softechinfra documents are structured, written and laid out, with every template.', [
    'documentation/CONTEXT.md',
    'documentation/principles.md',
    'documentation/doc-types.md',
    'documentation/formats.md',
    'documentation/diagrams.md',
    'design-system/documents/README.md',
    ...md('documentation/templates'),
  ]],
  ['04-product-ui.md', 'The product UI kit for screens inside product demos, and every part\'s props.', [
    'product-ui-kit/README.md',
    'product-ui-kit/docs/parts.md',
  ]],
  ['05-visual.md', 'The look: logo, colour, type, layout, components, motion, imagery, templates and video.', [
    'design-system/README.md',
    'design-system/logo/README.md',
    'design-system/color/color.md',
    'design-system/typography/typography.md',
    'design-system/tokens/README.md',
    'design-system/layout/layout.md',
    'design-system/components/components.md',
    'design-system/motion/motion.md',
    'design-system/icons-and-imagery/icons-and-imagery.md',
    'design-system/templates/README.md',
    'design-system/partners/README.md',
    'video/README.md',
    'video/motion-for-video.md',
  ]],
  ['06-workspaces.md', 'The staged pipelines for writing, documents, video, demos and design, stage by stage.', [
    'workspaces/CONTEXT.md',
    ...['write', 'document', 'video', 'demo', 'design'].flatMap(stages),
  ]],
]

const clean = (text) =>
  text
    .replace(/<!--[\s\S]*?-->\n?/g, '') // comments, lint markers, template guidance
    .replace(/\n{3,}/g, '\n\n')
    .trim()

mkdirSync(OUT, { recursive: true })
const missing = []
for (const [name, about, files] of BUNDLES) {
  const parts = [`# Softechinfra kit: ${name.replace(/^\d+-|\.md$/g, '')}\n\n${about} Generated from the kit repository by tools/bundle.mjs; each section names its source file.`]
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) { missing.push(f); continue }
    parts.push(`---\n\nSource: ${f}\n\n${clean(readFileSync(join(ROOT, f), 'utf8'))}`)
  }
  const text = parts.join('\n\n') + '\n'
  writeFileSync(join(OUT, name), text)
  console.log(`${name.padEnd(22)} ${String(files.length).padStart(3)} files  ${(text.length / 1024).toFixed(0).padStart(4)} KB`)
}
if (missing.length) {
  console.error('Missing sources:\n  ' + missing.join('\n  '))
  process.exit(1)
}
