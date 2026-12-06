// A contact sheet of a render: one frame every N seconds, tiled with its time, to check legibility, overflow and
// timing at a glance before anything goes out.
//   node tools/contact-sheet.mjs renders/kit-film-16x9.mp4 [every=2] [out.png]
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readdirSync, readFileSync, renameSync } from 'node:fs'
import { tmpdir, homedir } from 'node:os'
import path from 'node:path'
import { chromium } from 'playwright-core'

const [file, every = '2', out = file.replace(/\.(mp4|mov)$/, '-sheet.png')] = process.argv.slice(2)
if (!file) throw new Error('usage: node tools/contact-sheet.mjs <video> [every-seconds] [out.png]')
const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=width,height', '-of', 'json', file]))
const dur = Number(probe.format.duration)
const { width, height } = probe.streams[0]
const landscape = width >= height
const tw = landscape ? 480 : 270

// Frames at 0, every, 2×every… (plus the last frame), as small JPEGs
const dir = mkdtempSync(path.join(tmpdir(), 'sheet-'))
const times = []
for (let t = 0; t < dur - 0.05; t += Number(every)) times.push(t)
times.push(dur - 0.05)
times.forEach((t, i) =>
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', t.toFixed(3), '-i', file, '-frames:v', '1', '-vf', `scale=${tw}:-1`, '-q:v', '3', path.join(dir, `f${String(i).padStart(3, '0')}.jpg`)]),
)
const frames = readdirSync(dir).filter((f) => f.endsWith('.jpg')).sort()
const cols = landscape ? 4 : 7
const cells = frames
  .map((f, i) => `<figure><img src="data:image/jpeg;base64,${readFileSync(path.join(dir, f)).toString('base64')}"><figcaption>${times[i].toFixed(1)} s</figcaption></figure>`)
  .join('')
const html = `<!doctype html><style>
body { margin: 0; padding: 12px; background: #fff; font: 13px/1.2 system-ui, sans-serif; width: max-content; }
main { display: grid; grid-template-columns: repeat(${cols}, ${tw}px); gap: 10px; }
figure { margin: 0; } img { display: block; width: ${tw}px; outline: 1px solid #ddd; }
figcaption { padding: 4px 0 0; color: #333; }
h1 { font-size: 14px; margin: 0 0 10px; font-weight: 600; }
</style><h1>${path.basename(file)} · ${dur.toFixed(2)} s · ${width}×${height} · every ${every} s</h1><main>${cells}</main>`

const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: 800, height: 600 } })
await p.setContent(html)
await p.screenshot({ path: out, fullPage: true })
await b.close()
// The temporary frames go to the Trash where there is one (macOS); otherwise the system clears its temp folder
try { renameSync(dir, path.join(homedir(), '.Trash', path.basename(dir))) } catch {}
console.log(`${file}: ${dur.toFixed(2)} s, ${width}×${height}, ${frames.length} frames → ${out}`)
