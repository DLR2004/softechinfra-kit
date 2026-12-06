# Stage 04: Render

Render every format, check each one frame by frame, and make the poster and preview.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../03-build/output/` | The composition | What to render |
| Spec | `../02-spec/output/` | "Key moments", formats | What to check |
| Video guide | `video/README.md` | "Render options", "Platform sizes" | Commands and sizes |
| Checks | `video/motion-for-video.md` | "Before you export", "Accessibility" | The checklist |

## Process

1. For each format, render from the repo root (needs Chrome, ffmpeg and `npm install` in `video/`):
   `node video/render.mjs workspaces/video/stages/03-build/output/[slug].html --size [16x9] --out workspaces/video/stages/04-render/output/[slug]-[16x9].mp4 --poster`
2. Make a contact sheet of each render and look at every frame:
   `node video/tools/contact-sheet.mjs workspaces/video/stages/04-render/output/[slug]-[16x9].mp4 2`
3. Check each render against the audit. If anything fails, fix the composition in stage 03 and render again.
4. If the video is for a README or a page, add `--gif --reuse` to make a looping preview from the render.
5. Write captions (.srt or .vtt) if there is a voice.
6. Write the record and save.

## Audit

| Check | Pass condition |
|---|---|
| Size and length | `ffprobe` shows the right pixel size, frame rate and duration |
| Legibility | On the contact sheet, every line is readable at phone size and on screen long enough |
| Safe areas | No words or logo inside the platform's crop or UI zones |
| Key moments | Each one lands, at the time the spec says |
| Honesty | Sample labels visible on every demo screen |
| Ending | The logo, the ask and the URL hold for at least 3 s |
| File | H.264 MP4 under the platform's size limit |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Videos | `output/[slug]-[size].mp4` | One per format |
| Poster and preview | `output/[slug]-[size].png`, `.gif` | As needed |
| Check record | `output/[slug]-check.md` | Each check, the contact sheet paths, the final files |
