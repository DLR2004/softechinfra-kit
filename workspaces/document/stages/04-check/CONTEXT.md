# Stage 04: Check

Look at every page of the finished document and check every fact, before it is sent or published.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../03-layout/output/` | The PDF, pages or Markdown (full) | What to check |
| Facts | `../01-outline/output/` | "Facts" | What each number must say |
| Review | `writing/review.md` | Full file | The writing checks |
| Principles | `documentation/principles.md` | "Rules for every page", "Accessibility" | The documentation checks |

## Process

1. Open the output and look at every page (render PDF pages to images if you can't view the PDF directly).
2. Run `node writing/lint.mjs` on the HTML or Markdown. Fix errors in the stage 03 output, not here.
3. Check every number, name, date and price against the outline's facts, one by one.
4. Search for `[`, `TODO`, `lorem` and `NEEDED`: none may remain unless the person accepted the gap.
5. Check the pages against the audit below.
6. Write the check record. If anything failed, say what and send the work back to stage 03.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 6 | The check record and the file | Sends it, or sends it back |

## Audit

| Check | Pass condition |
|---|---|
| Every page seen | The record lists each page and what was checked on it |
| Linter | 0 errors |
| Facts | Every fact matches its source exactly |
| Placeholders | None remain |
| Version and date | The document shows its date (and product version, for docs) |
| Owner | Docs show an owner and review date |
| Accessibility | Headings in order, figures with alt text, links that say where they go |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Check record | `output/[slug]-check.md` | Each check with pass or fail and a note; the final file path |
