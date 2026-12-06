# Document types

Every document we make, who reads it, and where to start. Markdown templates are in `templates/`; A4 templates (HTML to PDF) are in `../design-system/documents/templates/`; web parts for docs pages are in `../product-ui-kit/kit/docs/`.

| Document | Reader | Kind | Usual format | Start from |
|---|---|---|---|---|
| Proposal | A buyer deciding | Persuasion with facts | A4 PDF | `templates/proposal.md`, then `../design-system/documents/templates/proposal.html` |
| Letter or short quote | A client | Record | A4 PDF | `../design-system/documents/templates/letter.html` |
| User guide or handbook | People using the product | Tutorial and how-to | Web docs, A4 PDF | `templates/user-guide.md`, then `guide.html` (A4) or the docs parts (web) |
| How-to page | Someone with one task | How-to | Web docs | `templates/how-to.md` |
| API reference | Developers integrating | Reference | Web docs | `templates/api-reference.md` |
| Release notes | Users and admins after an update | Record | Web docs, A4 PDF, email | `templates/release-notes.md`, then `release-notes.html` (A4) |
| Runbook or SOP | The person on duty | How-to under pressure | A4 PDF, repo Markdown | `templates/runbook.md`, then `sop.html` (A4) |
| Handover pack | The client's team taking over a system | Reference and how-to | Repo Markdown, A4 PDF | `templates/handover.md` |
| Technical design | Engineers and the client's tech lead | Explanation | Repo Markdown | `templates/technical-design.md` |
| Case study | A buyer comparing | Story with facts | Web page, A4 PDF | `templates/case-study.md` (rules in `../writing/channels/case-study.md`) |
| Status report | A client sponsor | Record | Email, A4 PDF | `templates/status-report.md` |
| Meeting notes | Everyone who was there, and who wasn't | Record | Repo Markdown, email | `templates/meeting-notes.md` |
| README | Anyone opening a repo | Tutorial and reference | Repo Markdown | `templates/readme.md` |

## Choosing a format

- **Web docs** for anything people look up while using a product: it can be searched, linked and updated.
- **A4 PDF** for documents that are signed, sent, printed or kept as a record: proposals, quotes, release notes for a client, SOPs on a wall.
- **Markdown in the repo** for anything engineers maintain next to the code: README, technical design, runbooks, handover.
- **Word or Google Docs** only when the client asks to edit it themselves. Colours, fonts and logos: `../design-system/documents/README.md`, section "Word, PowerPoint and Google Docs".

## Length guide

| Document | Usual length |
|---|---|
| How-to page | 150 to 600 words |
| Reference page | As long as the reference; one endpoint or object per page |
| Release notes | One line per change; a highlights block of up to three items |
| Runbook | One procedure per runbook; fits on 2 to 4 A4 pages |
| Proposal | 6 to 12 A4 pages |
| Status report | One page |
| Meeting notes | Half a page: decisions and actions first |
