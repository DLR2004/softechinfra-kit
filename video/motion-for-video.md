# Motion for video

How Softechinfra moves on video: product films, social clips, title cards, overlays and screen recordings. It extends the web motion rules in `../design-system/motion/motion.md` (same easings, same restraint) to frames that play once, at 1080p, often on a phone with the sound off.

## Principles

1. **One idea per scene.** A scene says one thing: a headline, and one visual that proves it. If a scene needs two sentences of explanation, it's two scenes.
2. **Type carries the film.** No voiceover and no music by default, so every scene must read on mute. Big type, short lines, real words.
3. **Soft and short.** Elements rise a little and settle. Nothing spins, bounces, zooms or flashes. The one exception is the logo's own motion.
4. **Show the real thing.** Real kit screens, real templates, real lines from the voice guide. No mock dashboards, stock footage, illustrations or icons doing the talking.
5. **Honest on screen.** Made-up data is labelled Sample in the frame, as it is in the demos (see "Screens" below).

## Timing

| What | Time |
|---|---|
| A scene | 4 to 7 s. Reading time: about 0.3 s a word on screen, plus 1.5 s to look at the visual |
| An entrance (rise or fade) | 600 to 900 ms |
| A stagger between elements in a scene | 80 to 150 ms; a visual starts 200 to 350 ms after its headline |
| A scene leaving | 450 ms, fading and rising 10 px; the next scene starts as it ends |
| The logo turning in | the quarters at 150 and 300 ms (850 ms each, spring), the name at 620 ms (600 ms) |
| The mark's half turn | 1.5 s, turn easing; once, near the end of an end card |
| A state change on a screen (an accent switch) | a 500 ms crossfade, with a pointer press 150 ms before it |
| The first and last frames | 0.2 to 0.4 s of empty canvas before the first entrance; at least 1.5 s of hold at the end |

## Easing

| Token | Curve | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Almost everything: entrances, exits, crossfades, pointer moves |
| `--ease-spring` | `cubic-bezier(0.2, 1.25, 0.35, 1)` | The logo's quarters settling; nothing else on video |
| `--ease-turn` | `cubic-bezier(0.65, 0, 0.35, 1)` | The mark's half turn |

Never `linear` (except a progress bar filling), never `ease-in` on an entrance, never an elastic or bouncing curve.

## Distance and scale

- Rises: 10 to 24 px at 1080p. Pages and screens may settle from 24 px with a scale of 0.985.
- No zoom punches, no camera shakes, no parallax layers, no 3D tilts or flips.
- A screen can be cropped to the part that matters, but it never pans or zooms during a scene.

## Type at 1080p

Host Grotesk only: 500 for headlines, figures and labels, 400 for text, never 700. Sentence case. Kickers are the one uppercase style (letter-spaced 0.1em, Evergreen on cream, mint on ink).

| Style | 16:9 | 9:16 | 1:1 and 4:5 |
|---|---|---|---|
| Display (title cards) | 112 px | 104 px | 92 px |
| Headline (scene headlines) | 72 to 84 px | 80 to 84 px | 68 px |
| Lead (one supporting line) | 42 to 46 px | 44 px | 38 px |
| Label (names, values) | 30 px | 32 px | 28 px |
| Kicker | 26 px | 28 px | 24 px |
| Captions | 46 px | 50 px | 42 px |

The smallest text on any frame is 26 px at 1080p: on a phone held upright, that's about the size of body text. A headline is 12 words at most.

## Safe areas

Keep every word, logo and label inside these margins (`brand.css` sets them per size as `--safe-x`, `--safe-top`, `--safe-bottom`):

| Size | Sides | Top | Bottom | Why |
|---|---|---|---|---|
| 16:9 (1920 × 1080) | 120 px | 96 px | 96 px | Players' controls and rounded corners |
| 9:16 (1080 × 1920) | 80 px | 240 px | 400 px | Reels and Shorts put the account name, caption and buttons over the bottom and right |
| 1:1 (1080 × 1080) | 88 px | 88 px | 96 px | Feed crops and the play button |
| 4:5 (1080 × 1350) | 88 px | 88 px | 96 px | Feed crops |

## Colour

- Cream `#F6F5F1` canvas, ink `#121317` type, Evergreen `#0F7B55` as the only accent.
- One dark scene at most, usually the end card: ink, with the mint `#8FDDB5` mark and white type.
- No gradients, glows, light leaks, particle fields, grain or colour washes.

## Transitions

| Allowed | Not allowed |
|---|---|
| A cut | Wipes, slides and swooshes |
| A scene fading and rising out, the next rising in | Spins (other than the mark's half turn), flips, cubes |
| A crossfade between two states of the same screen | Zoom blur, glitch, RGB split, film burns |
| The ink end card fading in over the last scene | Text typed letter by letter, words flying in one at a time |

## Screens

- **Use the kit's own screens,** captured at 2x (`tools/capture-screens.mjs`), in a frame with a 20 px radius, a 1.5 px line ring and a soft shadow. A phone screen sits in an ink bezel with a 52 px radius.
- **Label made-up data in the frame:** the `.sample` chip ("Sample data"), placed where it hides nothing that matters (here, the bottom right). The screens' own Sample labels stay visible.
- **Real client data** never appears without the client's written yes, and then it carries a "Their data" label with its source and date.
- **Never show a client's product** in a Softechinfra film without their yes, and never present a sample as a client's.

## Words on screen

Follow the writing rules (`../writing/` and `../design-system/brand/voice-and-copy.md`): plain, specific, British English, no em dashes, no hype, only sourced numbers. Captions: two lines at most, 42 characters a line, on for at least 1.5 s.

## Sound

The kit's videos have no sound. If a piece needs it:
- **Music:** only a track we hold a licence for; note the licence in the description.
- **Voice:** a real person who agreed to it. No cloned or synthetic voice of a real person.
- **Speech:** caption every word, burned in or as an `.srt` file.

## Accessibility

- No more than three flashes a second, anywhere.
- Text against its background is at least 4.5:1 (the palette above passes).
- Every film reads with the sound off; spoken words are always captioned.

## Before you export

- [ ] Every scene says one thing, and reads on mute.
- [ ] No text smaller than 26 px at 1080p; nothing outside the safe area (check the contact sheet).
- [ ] Made-up data is labelled; no client names, prices or unsourced numbers.
- [ ] The logo is the official file, uncoloured and unstretched; the end card has the logo and softechinfra.com.
- [ ] `node tools/contact-sheet.mjs <render>` looked at, frame by frame.
