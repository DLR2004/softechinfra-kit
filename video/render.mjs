// Renders a composition (an HTML page in compositions/) to video, frame by frame, so the motion is exact.
// It serves the kit's folder on a local port, opens the page in Chrome, pauses every CSS and Web Animation,
// steps them to each frame's time, takes a screenshot and pipes the frames to ffmpeg.
//
//   node render.mjs <composition> [options]
//     <composition>        a name in compositions/ (kit-film) or a path to an .html file
//     --size 16x9          16x9 (1920×1080), 9x16 (1080×1920), 1x1 (1080×1080) or 4x5 (1080×1350)
//     --params '{…}'       params for the page as JSON, or a path to a .json file (see params/)
//     --out file.mp4       default renders/<composition>-<size>.mp4
//     --fps 30             30 (default) or 60
//     --dpr 1              2 renders at double resolution and scales down: softer edges, twice the time
//     --gif                also write a looping preview GIF (≤ 960 px wide, ≤ 4 MB); --gif-from 0 --gif-len 7
//     --poster 4.5         also write a PNG of the frame at 4.5 s (default: the middle)
//     --alpha              transparent background: writes a ProRes 4444 .mov for editors (overlays only)
//     --reuse              skip rendering when the output exists; just make the --gif or --poster from it
//     --preview            serve the kit and print a URL to watch a composition play in a browser
// Needs Google Chrome and ffmpeg on the PATH, and `npm install` in this folder (playwright-core).
import { chromium } from 'playwright-core'
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { existsSync, readFileSync, readdirSync, mkdirSync, statSync } from 'node:fs'
import { spawn, execFileSync } from 'node:child_process'
import path from 'node:path'

const HERE = import.meta.dirname
const ROOT = path.resolve(HERE, '..') // the kit's root: video/, design-system/, product-ui-kit/ sit side by side
const SIZES = { '16x9': [1920, 1080], '9x16': [1080, 1920], '1x1': [1080, 1080], '4x5': [1080, 1350] }

// ------------------------------------------------------------------------------------------- arguments
const argv = process.argv.slice(2)
const flags = {}
const pos = []
for (let i = 0; i < argv.length; i++) {
  const a = argv[i]
  if (!a.startsWith('--')) { pos.push(a); continue }
  const k = a.slice(2)
  const next = argv[i + 1]
  if (next === undefined || next.startsWith('--')) flags[k] = true
  else { flags[k] = next; i++ }
}
const name = pos[0]
if (!name && !flags.preview) {
  console.error('usage: node render.mjs <composition> [--size 16x9|9x16|1x1|4x5] [--params json|file] [--out file] [--fps 30|60] [--gif] [--poster s] [--alpha] [--reuse] [--preview]')
  process.exit(1)
}

const size = flags.size || '16x9'
if (!SIZES[size]) throw new Error(`unknown --size ${size}; use ${Object.keys(SIZES).join(', ')}`)
const [W, H] = SIZES[size]
const fps = Number(flags.fps || 30)
const dpr = Number(flags.dpr || 1)
const alpha = !!flags.alpha

let params = {}
if (flags.params) {
  const p = String(flags.params)
  params = JSON.parse(p.trim().startsWith('{') ? p : readFileSync(path.resolve(p), 'utf8'))
}

const compFile = name
  ? (name.endsWith('.html') ? path.resolve(name) : path.join(HERE, 'compositions', `${name}.html`))
  : null
if (compFile && !existsSync(compFile)) throw new Error(`composition not found: ${compFile}`)
const slug = name ? path.basename(compFile, '.html') : ''

// ------------------------------------------------------------------------------------------- static server
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp4': 'video/mp4',
}
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x')
    if (url.pathname === '/favicon.ico') { res.writeHead(204); return res.end() }
    const file = path.join(ROOT, decodeURIComponent(url.pathname))
    if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end() }
    const s = await stat(file)
    if (!s.isFile()) { res.writeHead(404); return res.end() }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' })
    res.end(await readFile(file))
  } catch {
    res.writeHead(404); res.end()
  }
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const base = `http://127.0.0.1:${server.address().port}`
const pageUrl = (file) => base + '/' + path.relative(ROOT, file).split(path.sep).join('/')

if (flags.preview) {
  const q = new URLSearchParams({ size, ...(flags.params ? { params: JSON.stringify(params) } : {}) })
  const files = compFile
    ? [compFile]
    : readdirSync(path.join(HERE, 'compositions')).filter((f) => f.endsWith('.html')).map((f) => path.join(HERE, 'compositions', f))
  console.log(`Serving the kit. Open a composition and size the window to ${W} × ${H} (Ctrl+C to stop):`)
  for (const f of files) console.log(`  ${pageUrl(f)}?${q}`)
  await new Promise(() => {})
}

// ------------------------------------------------------------------------------------------- render
const outDir = path.join(HERE, 'renders')
mkdirSync(outDir, { recursive: true })
const out = path.resolve(flags.out || path.join(outDir, `${slug}-${size}${alpha ? '-alpha.mov' : '.mp4'}`))
mkdirSync(path.dirname(out), { recursive: true })

const mb = (f) => (statSync(f).size / 1e6).toFixed(1) + ' MB'
let info
if (flags.reuse && existsSync(out)) {
  const d = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]).toString()
  info = { duration: Number(d) }
  server.close()
  console.log(`reusing ${path.relative(process.cwd(), out)} (${info.duration.toFixed(2)} s)`)
} else {
  const browser = await chromium.launch({ channel: 'chrome' })
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: dpr })
  page.on('pageerror', (e) => console.error('page error:', e.message))
  page.on('console', (m) => { if (m.type() === 'error') console.error('console:', m.text()) })
  await page.addInitScript(([p, s, a]) => {
    window.__render = true
    window.__params = p
    window.__size = s
    window.__alpha = a
  }, [params, size, alpha])
  await page.goto(pageUrl(compFile), { waitUntil: 'networkidle' })

  const cdp = await page.context().newCDPSession(page)
  if (alpha) await cdp.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } })

  // Wait for the page's own setup, fonts and images; then hold every animation at time 0
  info = await page.evaluate(async () => {
    if (window.__ready) await window.__ready
    await document.fonts.ready
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})))
    document.querySelectorAll('*').forEach((e) => getComputedStyle(e).opacity)
    window.__anims = document.getAnimations()
    window.__anims.forEach((a) => a.pause())
    const missing = [...document.fonts].filter((f) => f.status === 'error').map((f) => f.family)
    return { duration: Number(document.documentElement.dataset.duration), count: window.__anims.length, missing }
  })
  if (!(info.duration > 0)) throw new Error('the composition must set <html data-duration="seconds">')
  if (info.missing.length) console.warn('fonts that failed to load:', info.missing.join(', '))
  const frames = Math.round(info.duration * fps)
  console.log(`${slug} ${size}: ${info.duration} s, ${frames} frames at ${fps} fps, ${info.count} animations`)

  const vf = [`scale=${W}:${H}:flags=lanczos`]
  const encode = alpha
    ? ['-vf', vf.join(','), '-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le', '-vendor', 'apl0']
    : [
        '-vf', [...vf, 'format=yuv420p'].join(','), '-c:v', 'libx264', '-preset', 'slow', '-crf', '16',
        '-profile:v', 'high', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
        '-movflags', '+faststart',
      ]
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-', ...encode, out], { stdio: ['pipe', 'inherit', 'inherit'] })
  const done = new Promise((resolve, reject) => ff.on('close', (c) => (c === 0 ? resolve() : reject(new Error(`ffmpeg exited ${c}`)))))
  const write = (buf) => new Promise((r) => (ff.stdin.write(buf) ? r() : ff.stdin.once('drain', r)))

  const t0 = Date.now()
  for (let k = 0; k < frames; k++) {
    await page.evaluate((t) => {
      window.__anims.forEach((a) => (a.currentTime = t))
      return new Promise((r) => requestAnimationFrame(() => r()))
    }, (k * 1000) / fps)
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true })
    await write(Buffer.from(data, 'base64'))
    if (k % fps === 0) process.stdout.write(`\r  ${Math.round((k / frames) * 100)}%`)
  }
  ff.stdin.end()
  await done
  await browser.close()
  server.close()
  console.log(`\r  ${frames} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s → ${path.relative(process.cwd(), out)} (${mb(out)})`)
}

// ------------------------------------------------------------------------------------------- extras
const stem = out.replace(/(-alpha)?\.(mp4|mov)$/, '')
if (flags.poster && !alpha) {
  const at = flags.poster === true ? info.duration / 2 : Number(flags.poster)
  const png = `${stem}-poster.png`
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(at), '-i', out, '-frames:v', '1', png])
  console.log(`  poster at ${at} s → ${path.relative(process.cwd(), png)}`)
}
if (flags.gif && !alpha) {
  const from = Number(flags['gif-from'] || 0)
  const len = Number(flags['gif-len'] || Math.min(7, info.duration))
  const gif = `${stem}-preview.gif`
  // Try smaller widths and frame rates until the GIF is under 4 MB
  for (const [w, r] of [[960, 15], [800, 12], [720, 10], [640, 10]]) {
    const scale = H > W ? `-2:${w}` : `${w}:-2` // portrait: w tall, so narrower still
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-ss', String(from), '-t', String(len), '-i', out,
      '-filter_complex', `fps=${r},scale=${scale}:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=sierra2_4a:diff_mode=rectangle`,
      '-loop', '0', gif,
    ])
    if (statSync(gif).size <= 4e6) break
  }
  console.log(`  preview GIF ${from} to ${from + len} s → ${path.relative(process.cwd(), gif)} (${mb(gif)})`)
}
