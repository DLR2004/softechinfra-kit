# Stage 04: Check

Check the render the way people will meet it: at real size, at feed size, and in place.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../03-build/output/` | The render | What to check |
| Brief | `../01-brief/output/` | Full | What it promised |

## Process

1. Look at the render at 100% and at about 400 px wide (a phone feed).
2. Where the platform crops or overlays (a LinkedIn cover under the Page logo, a profile picture's circle, a link preview's rounded corners), check nothing important is hidden.
3. Read every word against the brief.
4. Check the file: format, pixel size, file size under the platform's limit.
5. Write the alt text: what the image shows, in one sentence.
6. Write the record and save.

## Audit

| Check | Pass condition |
|---|---|
| Feed size | Headline readable at about 400 px wide |
| Crops | Nothing important under a crop or overlay |
| Words | Exactly as in the brief |
| File | Right format, size and file size for the platform |
| Alt text | Written, one sentence |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Check record | `output/[slug]-check.md` | Each check with pass or fail, the alt text, the final file path |
