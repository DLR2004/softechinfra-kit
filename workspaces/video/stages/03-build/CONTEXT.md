# Stage 03: Build

Build the composition: one HTML page whose CSS animations play the spec, sized for each format.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-spec/output/` | The most recent spec (full) | What to build |
| Video guide | `video/README.md` | "Making a new composition", "Templates", "Render options" | The composition contract and the tools |
| Shared styles | `video/compositions/brand.css`, `video/compositions/kit.js` | Full files | Tokens, fonts, easings, helpers |
| Nearest composition | `video/compositions/[kit-film, title-card, lower-third, end-card or caption].html` | Full file | The pattern to start from |
| Motion | `video/motion-for-video.md` | "Easing", "Distance and scale", "Type at 1080p" | Values to use |

## Process

1. Copy the nearest composition into this stage's output, which fixes its relative paths:
   `node tools/copy-template.mjs video/compositions/[name].html workspaces/video/stages/03-build/output/[slug].html`
   If the composition builds image paths in its script (as `kit-film.html` does with `S` and `D`), point those to `../../../../../video/assets/`.
2. Build the beats from the spec in order, with the brand easings and durations from `brand.css`. Animate only opacity and transform.
3. Set the composition's duration and make the layout adapt to each format the spec names.
4. Watch it play: `node video/render.mjs workspaces/video/stages/03-build/output/[slug].html --preview` and open the printed URL.
5. Fix timing until every line can be read and every key moment lands. Then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 4 | The preview URL, or a short draft render | Approves the motion before the final render |

## Audit

| Check | Pass condition |
|---|---|
| Spec | Every beat and key moment from the spec is there |
| Brand | Evergreen the only accent, Host Grotesk, the official logo files; no glows, gradients, particles or swooshes |
| Motion | Brand easings, small distances, nothing waits to become readable for long |
| Type | Sizes at least those in "Type at 1080p"; nothing inside the safe-area margins |
| Honesty | Sample labels visible on demo screens |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Composition | `output/[slug].html` | One HTML page following the composition contract |
