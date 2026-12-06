# Document

From a request to a finished document: a proposal, user guide, release notes, runbook or SOP, handover pack, technical design, case study, status report or README. Output as an A4 PDF, web docs or Markdown.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-outline/` | Picks the type and format, gathers facts, outlines every section | The request, `documentation/doc-types.md` | `output/[slug]-outline.md` |
| `stages/02-draft/` | Writes every section from the template | The outline, the template, the voice | `output/[slug]-draft.md` |
| `stages/03-layout/` | Lays it out as A4 HTML and PDF, web docs or repo Markdown | The draft, the format guide | `output/[slug].html` + `.pdf`, or `.md` |
| `stages/04-check/` | Looks at every page and checks every fact | The layout output, the review checks | `output/[slug]-check.md` |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 outline | `documentation/doc-types.md`, `documentation/templates/[type].md`, the facts table | `writing/channels/`, `product-ui-kit/` |
| 02 draft | The outline, `documentation/templates/[type].md`, `documentation/principles.md` ("Rules for every page"), `writing/no-slop.md`, `design-system/brand/voice-and-copy.md` ("The rules") | `design-system/documents/`, `product-ui-kit/` |
| 03 layout | The draft, and for A4 `design-system/documents/README.md`; for web `documentation/formats.md` ("Web docs") and `product-ui-kit/docs/parts.md`; for repos `documentation/formats.md` ("Markdown in a repository") | `writing/` |
| 04 check | The layout output, the outline's facts, `writing/review.md` | Templates |

## Prices, names and legal details

Proposals and quotes state currency, tax and validity (`writing/mechanics.md`, "Money"). Names and titles print only as their owners write them. Ask before printing the company's registered name, address or tax numbers.
