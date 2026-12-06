# Softechinfra video

Brand video made from HTML: each film or template is a web page with CSS animations, and `render.mjs` steps it frame by frame in Chrome and encodes it with ffmpeg. The motion is exact, the type is the real Host Grotesk, the logo is the official file, and anything can be re-rendered with new words in a minute.

Watch first: `renders/kit-film-16x9.mp4` (the kit in 37 seconds) and its phone cut, `renders/kit-film-9x16.mp4`.

## Quick start

You need Node 20 or later, Google Chrome and ffmpeg (`brew install ffmpeg` on a Mac).

```bash
cd video
npm install
node render.mjs kit-film                                    # renders/kit-film-16x9.mp4
node render.mjs kit-film --size 9x16                        # the phone cut
node render.mjs title-card --params params/title-card.json  # a template, with your words
node render.mjs title-card --preview                        # watch it play in a browser instead
```

## What's here

| Path | What |
|---|---|
| `render.mjs` | The renderer: serves the kit's folder, opens a composition in Chrome, steps every animation and pipes the frames to ffmpeg |
| `compositions/` | One HTML page per film or template, plus `brand.css` (tokens, type, safe areas, the motion vocabulary) and `kit.js` (params, size, the logo, the ready signal) |
| `params/` | Example params for each template, as JSON |
| `assets/` | The kit's sample screens at 2x and page 1 of the document templates, used by the film |
| `renders/` | Finished videos, posters, the README GIF and contact sheets |
| `tools/capture-screens.mjs` | Re-captures the product UI kit's screens (clinic in three accents, dispatch, school) |
| `tools/contact-sheet.mjs` | One frame every N seconds, tiled with its time, to check a render |
| `motion-for-video.md` | The rules: timing, easing, type sizes, safe areas, transitions, screens, sound |

The logo's footer signature, as video, lives with the brand: `../design-system/motion/video/softechinfra-signature-dark.mp4` and `-light.mp4` (1920 × 1080, 60 fps, about 12 s).

## Renders

| File | What | Size | Length |
|---|---|---|---|
| `kit-film-16x9.mp4` | The kit film: logo, brand, the accent switch, three sample screens, documents, words, end card | 1920 × 1080, 30 fps | 37.8 s |
| `kit-film-9x16.mp4` | The same film, laid out for Reels, Shorts and Stories | 1080 × 1920, 30 fps | 37.8 s |
| `kit-film-16x9-preview.gif` | A looping preview for READMEs (the accent switch) | 960 px wide | 7 s |
| `kit-film-16x9-poster.png` | A still for a video player's poster | 1920 × 1080 | |
| `title-card-16x9.mp4`, `title-card-9x16.mp4` | The title card with `params/title-card.json` | | 5 s |
| `lower-third-16x9.mp4` | The lower third with `params/lower-third.json`, on cream. For a transparent overlay, render it with `--alpha` (a 20 MB ProRes file, so it isn't kept in git) | | 6 s |
| `end-card-16x9.mp4` | The end card with a call to action | | 5 s |
| `caption-16x9.mp4` | Captions over a sample screen recording | | 10.3 s |

## Render options

```
node render.mjs <composition> [options]
  --size 16x9 | 9x16 | 1x1 | 4x5     1920×1080 (default), 1080×1920, 1080×1080, 1080×1350
  --params '{"title":"…"}'           params as JSON, or a path to a .json file
  --out path.mp4                     default renders/<composition>-<size>.mp4
  --fps 30 | 60                      30 by default; 60 for slow, smooth logo moments
  --dpr 2                            render at double size and scale down (softer edges, twice the time)
  --poster [seconds]                 also save one frame as PNG (default: the middle)
  --gif [--gif-from s --gif-len s]   also save a looping GIF under 4 MB, at most 960 px wide
  --alpha                            transparent background, saved as ProRes 4444 .mov (for overlays)
  --preview                          serve the kit and print a URL to watch the composition live
```

The output is H.264 in an `.mp4` (yuv420p, BT.709, fast start), which plays everywhere: LinkedIn, YouTube, Instagram, WhatsApp, slides and browsers. A 37-second 1080p film renders in about 1.5 minutes.

## Templates

Pass any of these in `--params` (JSON). Every template also takes `duration` in seconds.

| Template | Params | Default |
|---|---|---|
| `title-card` | `kicker`, `title`, `sub` (optional), `theme` (`light` or `dark`) | 5 s, light |
| `lower-third` | `name`, `role`, `theme` (`light` white panel or `dark` ink panel), `backdrop` (an image path, preview only) | 6 s; in at 0.4 s, out over the last 0.45 s |
| `end-card` | `line`, `url`, `cta` (optional, for example "Book a call"), `theme` (`dark` or `light`), `turn` (the mark's half turn; needs 5 s or more) | 5 s, dark, with the turn |
| `caption` | `cues` (`[{ "start": 0.4, "end": 3.4, "text": "…" }]`), `position` (`bottom` or `top`), `style` (`dark` or `light`), `backdrop` | the last cue plus 0.5 s |

For overlays that go on footage in an editor (Premiere, DaVinci Resolve, Final Cut, CapCut), render the lower third or captions with `--alpha` and leave `backdrop` empty.

## Making a new composition

1. Copy the template that's closest, rename it, and keep `<link rel="stylesheet" href="brand.css">`.
2. Build the whole page inside `setup(defaults, async ({ params, size, logo, root }) => { … })` from `kit.js`. The renderer collects the page's animations once, after setup, so nothing may be added later.
3. Set the length on the page: `<html data-duration="8">`, or `root.dataset.duration = …` inside setup.
4. Animate only with CSS animations or the Web Animations API: no `requestAnimationFrame` loops, timers or `<video>` elements, since the renderer controls time by stepping animations.
5. Time things with the classes in `brand.css` and three variables: `--s` (the scene's start, in seconds), `--d` (a stagger, in ms) and `--e` (the scene's end). Entrances (`.rise`, `.fade`, `.settle`) hold their first frame until their time, so nothing flashes early.
6. Lay it out for each size you need with `html[data-size="9x16"] …` rules, inside the safe areas in `brand.css`.
7. Get the logo with `await logo({ theme })`: the official SVG, split so the quarters can turn in and the mark can make its half turn.
8. Render it, run `node tools/contact-sheet.mjs renders/<file>.mp4 2`, look at every frame, and fix what's off. Then check it against `motion-for-video.md`.

## Platform sizes

| Where | Size | Notes |
|---|---|---|
| LinkedIn feed | 16:9, 1:1 or 4:5 | 4:5 fills most of a phone screen; burn captions in, as most people watch muted |
| LinkedIn Page or website hero | 16:9 | Keep it under 60 s; give the player a poster frame (`--poster`) |
| Instagram Reels, YouTube Shorts, Stories | 9:16 | Keep words out of the bottom 400 px and the top 240 px (`brand.css` does) |
| YouTube | 16:9 | Upload the `.mp4` as it is |
| Slides and email | 16:9, or the GIF | Slides play the `.mp4`; email clients only show GIFs |

## Refreshing the film

The film's screens and document pages are copies in `assets/`. When the product UI kit or the document templates change:

```bash
cd ../product-ui-kit && npm run build && npx next start --port 3398   # in one terminal
node tools/capture-screens.mjs                                         # in video/
pdftoppm -f 1 -l 1 -r 150 -png ../design-system/documents/examples/letter-template.pdf assets/documents/letter
node render.mjs kit-film && node render.mjs kit-film --size 9x16
```

(`pdftoppm` writes `letter-1.png`; rename it to `letter.png`. The proposal's cover is page 1, and `proposal-page.png` is page 2.)
