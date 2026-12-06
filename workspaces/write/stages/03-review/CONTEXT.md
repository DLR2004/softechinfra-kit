# Stage 03: Review

Check the draft against every rule, fix what fails, and hand over final text with a short record of what changed.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-draft/output/` | The most recent draft (full) | The text to check |
| Brief | `../01-brief/output/` | "Facts", "Ask", "Limits" | What the text promised to do |
| Review | `writing/review.md` | Full file | The checks |
| Mechanics | `writing/mechanics.md` | Only the sections the text needs (numbers, money, dates) | House style |

## Process

1. Copy the draft's text (above its `---` line) to `output/[slug]-final.md`.
2. Run `node writing/lint.mjs output/[slug]-final.md` from the repo root, with `--public` if the channel is public (website, LinkedIn, articles, a public assistant). Fix every error.
3. Go through every check in `writing/review.md`. Fix what fails.
4. Compare every number and name with the brief's facts, character by character.
5. If gaps remain (`[NEEDED: …]`), keep them visible and list them at the top.
6. Run the linter again. Then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 6 | The final text, the linter's result, and the changes in one line each | Approves, or sends it back to stage 02 with a note |

## Audit

| Check | Pass condition |
|---|---|
| Linter | 0 errors |
| Review checks | Every check in `writing/review.md` passes |
| Facts | Every number and name matches its source exactly |
| Gaps | None, or listed at the top for the person |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Final text | `output/[slug]-final.md` | The text ready to paste; after a `---`, the linter result and a list of changes |
