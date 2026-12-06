# Stage 01: Script

Decide the one thing the video says, for whom and where, and write the script table: time, words on screen, visual, and voice if there is one.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| The person | The request and any material (product, screens, notes) | Full | The content |
| Script guide | `writing/channels/video-script.md` | Full file | Shape, timing, words on screen, template |
| No slop | `writing/no-slop.md` | "Words and phrases", "Openers and closers", "Punctuation and formatting" | What the words must avoid |
| Facts | `design-system/brand/brand-guidelines.md` | "Facts we can state" | The only numbers allowed |

## Process

1. Write the one thing a viewer should remember, in one sentence.
2. Name the viewer and where they watch (feed with sound off, a proposal, a sales call), and the length (15, 30 to 45, or 60 to 90 s).
3. Pick the formats: 16:9, 9:16, 1:1 or 4:5. One script may serve several.
4. Write the script table from the guide's template. Hook in the first 3 s; one idea per beat; the close is the logo, the ask and the URL.
5. Read only the "On screen" column. If it doesn't tell the story alone, rewrite it.
6. Lint the words: `node writing/lint.mjs output/[slug]-script.md --public`.
7. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 1 | The one thing, the viewer and the length | Approves the direction before the script is written |
| 5 | The script table | Approves the words |

## Audit

| Check | Pass condition |
|---|---|
| One thing | One sentence; every beat serves it |
| Sound off | The "On screen" column tells the story alone |
| Words | Up to 7 words a line, two lines at most; lint shows 0 errors |
| Timing | Each line on screen at least 1.5 s plus 0.3 s per word |
| Facts | Only from the facts table; demo data labelled Sample |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Script | `output/[slug]-script.md` | Header (title, length, formats, sound, the one thing), then the script table |
