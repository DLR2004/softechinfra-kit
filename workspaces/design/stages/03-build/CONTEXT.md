# Stage 03: Build

Build the chosen concept properly and render the final file.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-concepts/output/` | The chosen concept and its rough HTML | What to build |
| Logo | `design-system/logo/README.md` | "Which file" and the rules | The right logo file |
| Brief | `../01-brief/output/` | "Size", "Words" | Exact size and copy |

## Process

1. Start from the chosen rough HTML. Set the exact size from the brief.
2. Put in the final words from the brief, exactly.
3. Place the logo file named in "Which file", with clear space at least the mark's width.
4. Align everything to the layout grid; check spacing against `design-system/layout/layout.md`.
5. Render: `sh tools/still.sh output/[slug].html output/[slug].png [width] [height]` (2× density), or `pdf.sh` for a PDF.
6. Run the audit, then save.

## Audit

| Check | Pass condition |
|---|---|
| Size | The PNG is exactly 2× the brief's size |
| Words | Match the brief character for character; lint passes |
| Logo | Official file, right colourway for the background, clear space kept |
| Colour | One accent; mint only on dark backgrounds |
| Type | Host Grotesk 500 for headings, 400 for text; never 700 |
| Edges | Nothing important within the platform's crop zone (profile pictures, rounded corners) |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Source | `output/[slug].html` | Self-contained HTML |
| Render | `output/[slug].png` or `.pdf` | 2× PNG, or PDF |
