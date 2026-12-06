# Documentation

The documentation design system: how Softechinfra's guides, help centres, API references, release notes, runbooks, handover packs and proposals are structured, written and laid out. Words follow `../writing/`; the look comes from the brand and the product UI kit.

## Always load

| File | Section | Why |
|---|---|---|
| `principles.md` | "Four kinds of page", "Rules for every page" | What makes a document useful |
| `doc-types.md` | The table | Which template and format fit this document |

## Then load by task

| Making | File | Section |
|---|---|---|
| Any document's words | `../writing/CONTEXT.md` | Routing (voice, no slop, mechanics) |
| A proposal | `templates/proposal.md` | Full file |
| A user guide or handbook | `templates/user-guide.md` | Full file |
| A how-to page | `templates/how-to.md` | Full file |
| An API reference | `templates/api-reference.md` | Full file |
| Release notes | `templates/release-notes.md` | Full file |
| A runbook or SOP | `templates/runbook.md` | Full file |
| A handover pack | `templates/handover.md` | Full file |
| A technical design | `templates/technical-design.md` | Full file |
| A case study | `templates/case-study.md` and `../writing/channels/case-study.md` | Full files |
| A status report or meeting notes | `templates/status-report.md`, `templates/meeting-notes.md` | Full file |
| A README | `templates/readme.md` | Full file |
| A diagram | `diagrams.md` | "Rules", "The brand theme" |
| Screenshots and figures | `principles.md` | "Screens and figures" |

## Then lay it out

| Medium | File | Section |
|---|---|---|
| A4 PDF | `../design-system/documents/README.md` | "Fastest path", "Building blocks" |
| Web docs | `formats.md` | "Web docs", then `../product-ui-kit/docs/parts.md` for props |
| Markdown in a repo | `formats.md` | "Markdown in a repository" |
| Word, Google Docs, slides | `../design-system/documents/README.md` | "Word, PowerPoint and Google Docs" |

## For repeatable jobs

The staged pipeline (outline, draft, layout, check) is `../workspaces/document/CONTEXT.md`.

## Files

| File | What |
|---|---|
| `principles.md` | What good documentation does; the four kinds of page; rules; screens; versions; accessibility; ownership |
| `doc-types.md` | Every document type: reader, kind, format, template; length guide |
| `formats.md` | The same brand on the web, on A4, in a repo, in slides and email |
| `diagrams.md` | When to draw, rules, the Mermaid brand theme |
| `templates/` | Twelve Markdown templates |
