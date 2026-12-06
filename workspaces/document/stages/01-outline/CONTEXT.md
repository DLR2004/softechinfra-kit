# Stage 01: Outline

Decide what the document is, gather its facts, and outline every section before any prose is written.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| The person | The request and any attached material (notes, emails, scope, screenshots) | Full | The content |
| Types | `documentation/doc-types.md` | The table, "Choosing a format" | Type, reader and format |
| Template | `documentation/templates/[type].md` | Full file | The sections this type has |
| Facts | `design-system/brand/brand-guidelines.md` | "Facts we can state" | Company facts allowed |

## Process

1. Name the document type and its format (A4 PDF, web docs, repo Markdown). If unsure, follow "Choosing a format".
2. Name the reader and what they must be able to do or decide after reading.
3. Copy the template's headings. Under each, write in note form what goes there, from the person's material.
4. List every fact the document will state (numbers, names, dates, prices) with its source. Mark gaps `[NEEDED: …]`.
5. List the figures it needs (screens, diagrams, tables) and where each comes from.
6. Run the audit, then save.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 4 | The outline and the facts list with gaps | Fills the gaps, cuts or adds sections |

## Audit

| Check | Pass condition |
|---|---|
| Type and format | Named, and they match `documentation/doc-types.md` |
| Reader and job | One reader, one outcome |
| Every section | Has notes from real material, or is marked for removal |
| Facts | Every fact has a source; no gap is filled by guessing |
| Prices | If any: currency, tax and validity are in the facts list |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Outline | `output/[slug]-outline.md` | Type, Format, Reader, Job; the section headings with notes; Facts (with sources); Figures; Gaps |
