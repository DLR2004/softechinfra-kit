# Stage 01: Brief

Settle the one idea, where the visual will be seen, its exact size and every word on it.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| The person | The request and any material | Full | The content |
| Brand | `design-system/brand/brand-guidelines.md` | "The look in one paragraph", "Do and don't", "Facts we can state" | The look and the facts |
| Templates | `design-system/templates/README.md` | The table | Sizes and existing sources |
| Channel | `writing/channels/[channel].md` | "Images and video" or the matching section | Platform rules |

## Process

1. Name where it will be seen (LinkedIn feed, a link preview, a slide, print) and the exact size in pixels or millimetres.
2. Write the one idea in a sentence. A visual carries one idea.
3. Write every word that goes on it: a headline of up to about 8 words, at most one supporting line, the URL or ask. Lint them: `node writing/lint.mjs` on the brief.
4. List any facts or numbers, each from the facts table.
5. Name the nearest template in `design-system/templates/`, or "new" if none fits.
6. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 3 | The idea and the words | Approves the words before any design |

## Audit

| Check | Pass condition |
|---|---|
| One idea | One sentence, one visual |
| Size | Exact, from the platform's current specification |
| Words | Lint passes; headline up to about 8 words |
| Facts | From the facts table only |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Brief | `output/[slug]-brief.md` | Where seen, Size, Idea, Words, Facts, Template |
