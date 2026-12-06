// Helpers every composition shares: its params, its size, the logo, and the ready signal the renderer waits for.
// A composition builds its whole page inside setup(), before the first frame: the renderer collects the page's
// animations once, so anything added later would not move.
//
//   import { setup } from './kit.js'
//   setup({ title: 'Default title' }, async ({ params, size, logo }) => { …build the DOM… })

const LOGO = '../../design-system/logo/svg/softechinfra-logo.svg'

/** Params: the defaults, then ?params={json} in the URL (preview), then the renderer's --params */
export function readParams(defaults = {}) {
  let fromUrl = {}
  try {
    const q = new URLSearchParams(location.search).get('params')
    if (q) fromUrl = JSON.parse(q)
  } catch {}
  return { ...defaults, ...fromUrl, ...(window.__params || {}) }
}

/** 16x9, 9x16, 1x1 or 4x5: from the renderer, ?size= in the URL, or the window's shape */
export function readSize() {
  const s = window.__size || new URLSearchParams(location.search).get('size')
  if (s) return s
  const r = innerWidth / innerHeight
  return r > 1.2 ? '16x9' : r < 0.7 ? '9x16' : r < 0.9 ? '4x5' : '1x1'
}

/**
 * The official logo as inline SVG, split so it can move: the mark's two quarters (.q1 top, .q2 bottom) inside
 * .mark, and the name (.name). The file's geometry is untouched. theme: 'light' (Evergreen and ink) or 'dark'
 * (mint and white). part: 'logo' or 'mark'.
 */
export async function logo({ theme = 'light', part = 'logo', className = '' } = {}) {
  const src = await (await fetch(LOGO)).text()
  const doc = new DOMParser().parseFromString(src, 'image/svg+xml')
  const [markPath, namePath] = doc.querySelectorAll('path')
  const [q1, q2] = markPath.getAttribute('d').split(/Z(?=M)/).map((d, i) => (i === 0 ? d + 'Z' : d))
  const mark = theme === 'dark' ? '#8FDDB5' : '#0F7B55'
  const word = theme === 'dark' ? '#FFFFFF' : '#121317'
  const markT = markPath.getAttribute('transform')
  const nameT = namePath.getAttribute('transform')
  const vb = part === 'mark' ? '0 -812 593.4 924' : doc.documentElement.getAttribute('viewBox')
  return `<svg class="logo ${className}" xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="Softechinfra">
  <g transform="${markT}"><g class="mark"><path class="q1" fill="${mark}" d="${q1}"/><path class="q2" fill="${mark}" d="${q2}"/></g></g>
  ${part === 'mark' ? '' : `<g transform="${nameT}"><path class="name" fill="${word}" d="${namePath.getAttribute('d')}"/></g>`}
</svg>`
}

/** Runs the composition's build step and tells the renderer when the page is ready to be stepped */
export function setup(defaults, build) {
  const params = readParams(defaults)
  const size = readSize()
  const root = document.documentElement
  root.dataset.size = size
  if (params.theme) root.dataset.theme = params.theme
  if (window.__alpha) root.dataset.alpha = ''
  window.__ready = (async () => {
    await build({ params, size, logo, root })
    await document.fonts.load('500 40px "Host Grotesk"')
    await document.fonts.load('400 40px "Host Grotesk"')
    await document.fonts.ready
  })()
  return window.__ready
}

/** Escapes text for HTML */
export const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
