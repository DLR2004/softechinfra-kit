# Stage 02: Draft

Write the whole document in Markdown, section by section, from the outline.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-outline/output/` | The most recent outline (full) | What to write |
| Template | `documentation/templates/[type].md` | Full file | Structure and the guidance comments |
| Principles | `documentation/principles.md` | "Rules for every page", "Screens and figures" | What makes it useful |
| Voice | `design-system/brand/voice-and-copy.md` | "The rules" | How we sound |
| No slop | `writing/no-slop.md` | Full file | What to avoid |
| Mechanics | `writing/mechanics.md` | "Numbers", "Money", "Dates and times" | House style for figures |

## Process

1. Write the first section that carries the point (the summary, "What you told us", the highlights) first.
2. Write the remaining sections in the template's order. Steps are numbered, one action each, each ending with what the reader sees.
3. Put figures in as placeholders with a caption and a source: `![Alt text](figure-01.png)` and *Figure 1. Caption. Sample data.*
4. Keep every `[NEEDED: …]` gap visible.
5. Delete template comments and any section the outline marked for removal.
6. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 1 | The first section | Whether the direction is right before the rest is written |

## Audit

| Check | Pass condition |
|---|---|
| Sections | Every section from the outline is written or deliberately removed |
| Facts | Only facts from the outline; gaps visible |
| Steps | Numbered, one action each, with the result |
| Slop | `node writing/lint.mjs output/[slug]-draft.md` shows 0 errors |
| Headings | Say what each section tells you, in sentence case |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Draft | `output/[slug]-draft.md` | The full document in Markdown, with figure placeholders |
