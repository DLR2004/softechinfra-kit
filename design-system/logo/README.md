# Logo

**"Turn"**, locked on 5 October 2026.

The mark is two quarter-circles, each a square with one soft corner, offset so together they turn into an S. The wordmark is Host Grotesk at weight 560, outlined, with the f and t sharing one crossbar. The mark is point-symmetric: turned half a revolution, it lands on itself, and every logo animation uses that.

Geometry: gap 0.18, offset 0.40, corner radius 0.06 (in units of the mark's width). The files are generated from one geometry. Never redraw or edit them by hand.

## Which file

| Use | File |
|---|---|
| Website header, documents, decks (light backgrounds) | `svg/softechinfra-logo.svg` |
| Dark backgrounds | `svg/softechinfra-logo-on-dark.svg` (mint mark, white name) or `svg/softechinfra-logo-white.svg` |
| One colour: print, stamps, embroidery, fax | `svg/softechinfra-logo-black.svg`, `svg/softechinfra-mark-black.svg` |
| Square spaces, signage, merchandise | `svg/softechinfra-logo-stacked.svg`, `svg/softechinfra-logo-stacked-on-dark.svg` |
| The mark alone (small spaces, avatars) | `svg/softechinfra-mark.svg`, `-white`, `-black` |
| The name alone (rare: when the mark is already nearby) | `svg/softechinfra-wordmark.svg` |
| Browser tab | `svg/favicon.svg`, `icons/favicon.ico` (16, 32, 48) |
| Phones and installed web apps | `icons/apple-touch-icon-180.png`, `icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-512.png` |
| Social profile picture | `../templates/social-avatar-1024.png` |
| Where SVG isn't accepted | `png/`: the logo from 32 to 1024 px tall in every colourway, the mark from 64 to 1024 px |

PNG names end in their height in pixels (`softechinfra-logo-512.png` is 512 px tall) and have transparent backgrounds.

## Colour

| Background | Mark | Name |
|---|---|---|
| Light (cream, white) | Evergreen `#0F7B55` | Ink `#121317` |
| Dark (ink) | Mint `#8FDDB5` | White |
| Photo or colour field (only when unavoidable) | White | White |
| One-colour print | Black | Black |

On the website the mark uses the primary colour variable (`--p`), so it follows the theme.

## Clear space and size

- **Clear space:** keep at least the height of one quarter-circle (about half the mark's height) empty on every side.
- **Minimum size:** the full logo at 18 px tall on screen and 8 mm in print. Smaller than that, use the mark alone.
- **The mark** works down to 16 px. The 16 and 32 px favicons use a small-size cut with a wider gap (`svg/favicon-small.svg`) so the quarters don't merge.

## Don't

- Recolour the two quarters differently, or use a gradient, gloss, shadow or outline.
- Change the gap, the offset or the proportions; stretch, squash or rotate the logo.
- Set "Softechinfra" in live text as a stand-in. The wordmark is outlined so the f–t join survives.
- Put the logo on a busy photo, or on a colour that isn't in the palette.
- Put the mark inside a circle or badge, except for the app icon, the social avatar and Clara's emblem, which are defined here.
- Add a tagline inside the lockup.

## In motion

All four motions come from the mark's own half-turn symmetry. They respect reduced motion, where the logo is simply shown.

| Motion | What happens | Where | Code |
|---|---|---|---|
| **Intro** | The two quarters turn into place (from −90° and 55% scale, a soft spring), then the name slides in | The header logo on first load | `.lk-intro` in `globals.css` |
| **Loader** | The quarters part a little, the mark turns 180° and they settle back together; loops every 1.8 s | Route loading (`LogoLoader.tsx`) | `.ll-*` in `globals.css` |
| **Thinking** | The mark turns 180° and lands on itself | Clara while she answers | `.clara-think` |
| **Signature** | In the footer: the quarters turn in, the letters rise one by one; every 7 s the mark turns and a ripple runs through the name; replays each time the footer comes into view | `footer/SignatureLockup.tsx`, `footer/styles.ts` | |

See [motion](../motion/motion.md) for timings and easing.
