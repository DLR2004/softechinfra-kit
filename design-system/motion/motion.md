# Motion

Soft, short and human. Motion confirms what you did (hover, press, open) and adds a little life to the brand moments: the logo and the footer. It never hides content.

## Principles

1. **Nothing waits for an animation to be readable.** Content is visible in the HTML from the first paint. A reveal may start from a visible resting state, but never from `opacity: 0` waiting for JavaScript. (On 6 Oct 2026 this was measured: pages that faded in after their scripts showed their main content at about 17 s on a slow phone; pages that didn't showed it at about 1 s.)
2. **Small distances:** 3–14 px, opacity and transform only.
3. **Short:** 200–700 ms, ease-out. Loops are slow (7 s) and only on brand moments.
4. **Reduced motion is respected everywhere:** with `prefers-reduced-motion: reduce`, transitions and loops stop, and everything shows in its final state.
5. **One orchestrated moment per view** beats scattered effects.

## Tokens

| Token | Value | Use |
|---|---|---|
| `ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Almost everything |
| `ease-spring` | `cubic-bezier(0.2, 1.25, 0.35, 1)` | The logo's quarters settling into place |
| `ease-turn` | `cubic-bezier(0.65, 0, 0.35, 1)` | The mark's half turn |
| `fast` | 200 ms | Colour and ring changes, menus switching |
| `base` | 300 ms | Menus opening, arrows, underlines (350 ms) |
| `reveal` | 700 ms | Content rising into view (stagger 40–80 ms) |
| `logo-intro` | 1,000 ms | The quarters turning in |
| `logo-turn` | 1,800 ms | The loader's turn |
| `loop` | 7,000 ms | The featured story rotation; the footer logo's breath |

## Patterns

| Pattern | Spec |
|---|---|
| **Hover: card** | Ring darkens, soft shadow, lift 3 px (`translate: 0 -3px`), 300 ms |
| **Hover: pill button** | Colour change, 200 ms; press settles 1 px |
| **Hover: arrow** | → moves 3 px right; ↗ moves 2 px up and right |
| **Hover: link underline** | 1 px line sweeps in from the left, 350 ms |
| **Scroll reveal** | Fade and rise 12–14 px, 700 ms, staggered; replays each time it re-enters view in the footer |
| **Menu open** | Fade and drop from −6 px, 300 ms; switching menus swaps without the drop |
| **Featured story** | A progress bar fills over 7 s, then the next story fades up 6 px; pauses on hover or focus |
| **Logo intro** | Each quarter turns from −90° and 55% scale with the spring, 140 ms apart; the name follows |
| **Loader** | Quarters part 2 px, the mark turns 180°, they close; 1.8 s loop; only after 300 ms so fast loads never flash it |
| **Footer signature** | Quarters turn in, letters rise 9% one by one (45 ms apart); then every 7 s the mark turns 180° and a 4% ripple runs through the letters; a letter lifts 5% under the pointer |
| **Clara thinking** | The emblem's mark turns 180° (1.5 s) while she answers |

The reference code is in `src/app/globals.css` (section MOTION), `src/components/site/footer/styles.ts`, `src/components/site/LogoLoader.tsx` and `src/components/site/Motion.tsx`.

## As video

The footer signature is also rendered as video, for intros, reels and slides: `video/softechinfra-signature-dark.mp4` (as on the site) and `video/softechinfra-signature-light.mp4`, 1920 × 1080 at 60 fps, about 12 s (the entrance, a ripple, the half turn at about 7 s, a second ripple). 

