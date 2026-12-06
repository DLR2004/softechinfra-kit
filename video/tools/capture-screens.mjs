// Captures the product UI kit's sample screens at 2x for the kit film: the clinic screen in three accents
// (the accent switch scene), and the dispatch and school screens. Needs the kit running:
//   cd ../product-ui-kit && npm run build && npx next start --port 3398
//   node tools/capture-screens.mjs [base-url]      (default http://127.0.0.1:3398)
// Writes assets/screens/*.png. The screens carry the kit's own Sample labels and demo bar.
import { chromium } from 'playwright-core'
import path from 'node:path'

const BASE = process.argv[2] || 'http://127.0.0.1:3398'
const OUT = path.resolve(import.meta.dirname, '../assets/screens')

// The kit's accent presets (product-ui-kit/kit/lib/accent.ts)
const ACCENTS = [
  ['evergreen', '#0F7B55'],
  ['ocean', '#1D5FD1'],
  ['violet', '#6D28D9'],
]

const browser = await chromium.launch({ channel: 'chrome' })

async function shot(route, file, { accent, width = 1440, height = 900, dpr = 2 } = {}) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dpr,
    isMobile: width < 768,
    hasTouch: width < 768,
    reducedMotion: 'reduce',
  })
  if (accent) {
    await ctx.addInitScript((hex) => sessionStorage.setItem('sx-demo:accent', JSON.stringify({ hex })), accent)
  }
  const p = await ctx.newPage()
  await p.goto(BASE + route, { waitUntil: 'networkidle' })
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(600)
  await p.screenshot({ path: path.join(OUT, file) })
  await ctx.close()
  console.log('wrote', file)
}

for (const [name, hex] of ACCENTS) await shot('/clinic', `clinic-${name}.png`, { accent: hex })
await shot('/logistics', 'dispatch.png')
await shot('/school', 'school.png')
await shot('/school', 'school-phone.png', { width: 390, height: 844, dpr: 3 })
await browser.close()
