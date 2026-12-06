# Stage 02: Draft

Write the text from the brief, in the channel's shape and our voice.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-brief/output/` | The most recent brief (full) | What to write |
| Voice | `design-system/brand/voice-and-copy.md` | "The rules", "Calls to action", "Words", "Formatting" | How we sound |
| No slop | `writing/no-slop.md` | Full file | What to avoid, and what to write instead |
| Channel | `writing/channels/[channel].md` | Full file | Shape, length and template |

## Process

1. Read the brief. Write the first line (or subject, or headline) first: the whole point on its own.
2. Write the rest in the channel's shape, using only the facts in the brief.
3. Where a fact is missing, leave a visible gap: `[NEEDED: number of …, source]`. Never fill it.
4. Cut: read each sentence and delete it if the text works without it.
5. Read it out loud and fix every shape listed in `writing/no-slop.md` ("Shapes to avoid").
6. If the channel allows options (subject lines, first lines), write two and mark your pick.
7. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 1 | The first line, and one alternative | Which direction to write |

## Audit

| Check | Pass condition |
|---|---|
| First line | Carries the point alone |
| Facts | Only facts from the brief; gaps are marked, not filled |
| Shape | Follows the channel's shape and length |
| Slop | None of the words, openers or shapes in `writing/no-slop.md` |
| One ask | One call to action, as written in the brief |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Draft | `output/[slug]-draft.md` | The text ready to paste, then a line `---`, then any open gaps and the alternatives |
