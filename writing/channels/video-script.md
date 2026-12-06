# Video scripts and captions

Scripts for product videos, explainers and social clips, and the words on screen. How the video is built is in `../../video/README.md`; the production pipeline is `../../workspaces/video/`.

## Decide first

- **The one thing** a viewer should remember, in one sentence.
- **The viewer:** who, and where they watch (LinkedIn feed with sound off, a proposal, a sales call).
- **The length:** 15 s (a teaser), 30 to 45 s (a product clip), 60 to 90 s (an explainer). Shorter is almost always better.

## Shape (30 to 45 s)

| Beat | Time | What it does |
|---|---|---|
| Hook | 0 to 3 s | The problem or the result, in one short line on screen |
| What it is | 3 to 8 s | The product or idea in one sentence |
| Show | 8 to 30 s | Two or three moments of the real screen doing the job, one idea per moment |
| Proof | optional | One number from the facts table, or nothing |
| Close | last 4 s | The logo, the one ask, the URL |

## Words on screen

- **Most viewers have the sound off.** The on-screen words must tell the whole story without a voice.
- **Up to 7 words per line,** two lines at most, on screen for at least 1.5 s plus 0.3 s per word.
- **Sentence case,** no full stops on single lines, no em dashes, no emoji.
- **Type large enough for a phone:** see `../../video/motion-for-video.md`.

## Voiceover (when there is one)

- About 150 words a minute, so a 30 s video holds about 70 words.
- Written to be said: short sentences, contractions, no lists of more than three.
- A real person's voice, or none. No synthetic voice that pretends to be a person.

## Captions

- Every video with speech gets captions, burned in for social and as a file (.srt or .vtt) where the platform takes one.
- Captions follow the speech exactly; on-screen titles can paraphrase.

## Honesty

- Demo screens with made-up data keep their **Sample** labels in the video.
- No invented numbers, clients, quotes or results, on screen or in the voice.
- Don't speed up a screen recording to make software look faster than it is without saying so.

## Template

```
Video: [title]   Length: [s]   Format: [16:9 / 9:16 / 1:1 / 4:5]   Sound: [off-first / voiceover]
The one thing: [sentence]

| # | Time | On screen (words) | Visual | Voice (optional) |
|---|---|---|---|---|
| 1 | 0–3 s | […] | […] | […] |
| 2 | 3–8 s | […] | […] | […] |
| … | | | | |
| n | last 4 s | Book a call · softechinfra.com | End card | |
```

## Before handing over

- Read only the "On screen" column: does it tell the story?
- `node writing/lint.mjs script.md` shows no errors.
- Every number is in the facts table.
