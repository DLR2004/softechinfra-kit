# Video

Softechinfra's video system: HTML compositions rendered frame by frame to MP4, in the brand. Films, title cards, lower thirds, end cards and captions.

## Task routing

| Task | Load | Skip |
|---|---|---|
| Render an existing film or template with new words | `README.md` ("Quick start", "Templates"), the template's file in `params/` | `motion-for-video.md`, `compositions/kit-film.html` |
| Plan a new film or clip (script, scenes, timings) | `motion-for-video.md` (full), `../writing/` for the words | `render.mjs`, `compositions/` |
| Build a new composition | `README.md` ("Making a new composition"), `compositions/brand.css`, `compositions/kit.js`, the nearest template in `compositions/` | `renders/`, `assets/documents/` |
| Change how frames are rendered or encoded | `render.mjs` | `compositions/` |
| Refresh the film's screens or document pages | `README.md` ("Refreshing the film"), `tools/capture-screens.mjs` | `motion-for-video.md` |
| Check a render before it goes out | `motion-for-video.md` ("Before you export"), `tools/contact-sheet.mjs` | `compositions/` |
| Use the logo's signature animation | `../design-system/motion/video/` (ready-made MP4s), `../design-system/motion/motion.md` | everything here |

## Files

| File | What |
|---|---|
| `README.md` | How to render, the options, the composition contract, each template's params, platform sizes |
| `motion-for-video.md` | The rules: timing, easing, distances, type at 1080p, safe areas, colour, transitions, screens, sound, checks |
| `render.mjs` | The renderer (Chrome via playwright-core, then ffmpeg) |
| `compositions/` | `kit-film.html`, `title-card.html`, `lower-third.html`, `end-card.html`, `caption.html`, with `brand.css` and `kit.js` |
| `params/` | Example params as JSON, one per template |
| `assets/` | Sample screens at 2x (`screens/`) and document page images (`documents/`) |
| `renders/` | Finished files: films, templates, the preview GIF, posters, contact sheets |
| `tools/` | `capture-screens.mjs`, `contact-sheet.mjs` |

## Rules that always apply here

- Brand rules come from `../AGENTS.md` and `../design-system/`; this folder only adds what is specific to video.
- Made-up data on screen is labelled Sample in the frame. No client names, prices or unsourced numbers.
- No music, voice or stock footage unless the piece has a licence and a person's consent on record.
- Learn from `motion-for-video.md`, not from earlier renders.
