# Stage 02: Concepts

Propose at most two concepts for the brief, each built roughly enough to judge at real size. Craft over volume.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-brief/output/` | The most recent brief (full) | Idea, size, words |
| Colour | `design-system/color/color.md` | "Roles", "Rules" | Evergreen, cream, ink |
| Type | `design-system/typography/typography.md` | The scale and rules | Host Grotesk sizes and weights |
| Layout | `design-system/layout/layout.md` | Grid, spacing, radius | Structure |
| Imagery | `design-system/icons-and-imagery/icons-and-imagery.md` | Full file | What a visual may show |
| Template | `design-system/templates/[nearest].html` | Full file | The starting point |

## Process

1. Write each concept as three lines: the layout, the visual (a real screen, the logo, type alone, a diagram, a number), and why it carries the idea.
2. Build each roughly from the nearest template (`node tools/copy-template.mjs …`) and render it (`sh tools/still.sh …`).
3. Look at both at real size and at phone-feed size (about 400 px wide).
4. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 3 | Both concepts, side by side, with the three lines each | Picks one, or asks for a change |

## Audit

| Check | Pass condition |
|---|---|
| Two at most | No third concept held back as a spare |
| Brand | One accent (Evergreen), Host Grotesk 500/400, no gradient washes, glows, glossy 3D or stock photos |
| Logo | The official file, never retyped, never inside a badge or disc |
| Legible | The headline reads at about 400 px wide |
| Real visual | The visual is real (screen, logo, type, data), not decoration |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Concepts | `output/[slug]-concepts.md` | The two concepts, three lines each, with their PNG paths |
| Roughs | `output/[slug]-concept-a.png`, `-b.png` | Rough renders |
