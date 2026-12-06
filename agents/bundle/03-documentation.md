# Softechinfra kit: documentation

How Softechinfra documents are structured, written and laid out, with every template. Generated from the kit repository by tools/bundle.mjs; each section names its source file.

---

Source: documentation/CONTEXT.md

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

---

Source: documentation/principles.md

# Documentation principles

How Softechinfra documentation works: the user guides, help centres, API references, release notes, runbooks and handover packs we write for our own products and for the systems we build for clients. Words follow `../writing/`; this file covers what makes documentation useful.

## What good documentation does

A reader arrives with a job to do and leaves when it's done. Everything here serves that.

1. **Answers the reader's question on the page they land on.** Most readers arrive from search or a link, not from page one.
2. **Is correct for the version they have.** Wrong docs are worse than none.
3. **Shows the screen.** A step that names a button shows the button.
4. **Is maintained.** Every document has an owner and a date it was last checked.

## Four kinds of page

Every page is one kind, never a mix. Mixing is the main reason documentation feels hard to use.

| Kind | The reader is | The page | Title starts with |
|---|---|---|---|
| **Tutorial** | New, learning by doing | A guided first success, start to finish, with nothing optional | "Get started with…", "Your first…" |
| **How-to** | Working, with a goal | The steps for one task, assuming the basics | A verb: "Book an appointment" |
| **Reference** | Working, looking something up | Every option, field, endpoint or error, complete and consistent | The thing: "Appointments API" |
| **Explanation** | Thinking, deciding | How it works and why, the trade-offs | "How… works", "About…" |

Release notes, runbooks, handover packs and proposals are documents with their own shapes: see `doc-types.md`.

## Rules for every page

- **One job per page,** named in the title, in the reader's words.
- **The first paragraph says** what the page helps with and who it's for, in two sentences.
- **Prerequisites first:** what the reader needs before starting (access, a role, a file).
- **Steps are numbered,** one action each, in the order of the screen. Each step names the control in bold, as it appears on screen, and ends with what the reader should see.
- **Warnings come before the step** they apply to, not after.
- **Examples are real or clearly made up.** Made-up data is labelled Sample, and never looks like a real person's details.
- **Headings say what the section tells you** ("Cancel a booking", not "Cancellation").
- **Link, don't repeat.** If something is explained on another page, link to it.
- **Short pages win.** If a page covers two tasks, split it.

## Screens and figures

- Capture at 1440 px wide for desktop and 390 px for phone, at 2× density.
- Crop to the part of the screen the step is about; keep enough around it to find it.
- Mark controls with numbered markers that match the step numbers. No arrows drawn by hand, no red boxes.
- Every figure has a caption that says what it shows, and alt text.
- Replace or blur personal data. Never use a client's real records without written permission.
- Re-capture when the screen changes; an outdated screenshot is a wrong instruction.

## Versions and dates

- Every document shows the product version it describes and the date it was last checked.
- Release notes are dated and versioned; nothing is "new" without a date.
- When behaviour changes, update the page and say what changed in the release notes.

## Accessibility

- Headings in order (H1, H2, H3), never skipped for size.
- Link text that makes sense on its own.
- Tables for data, not for layout. Code in code blocks, never in images.
- Colour is never the only signal: callouts have a word ("Note", "Warning") and an icon.
- PDFs keep their text selectable and their reading order right.

## Ownership

Each document's front matter or footer names an **owner** (a role or a person) and a **review date**. The owner checks it at least every six months and after every release that touches it.

---

Source: documentation/doc-types.md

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

---

Source: documentation/formats.md

# Formats

How a Softechinfra document looks in each medium. The look is the same brand in three places: the web, paper and the repo.

## Web docs (help centres, API references, product docs)

Built with the documentation parts of the product UI kit, `../product-ui-kit/kit/docs/`. A working sample is the clinic help centre at `/docs` in the kit's playground (`../product-ui-kit/samples/docs/`).

- **Layout:** navigation on the left, the page in a reading column of about 68 characters, "On this page" on the right. On phones the navigation moves into a drawer.
- **Type:** the kit's `read` size (15 px) for running text, headings in the kit's scale, tabular figures in tables.
- **Callouts:** note, tip, warning and danger, each with its word and icon. One or two per page at most.
- **Code:** monospace blocks with a filename or language label and a copy button. Inline code for names of fields, files and values.
- **Figures:** a screen in a browser or phone frame, with a caption, numbered markers and a Sample tag when the data is made up.
- **The accent** follows the product: Evergreen for our own docs, the client's colour for theirs. Status colours never change.
- Props for every part: `../product-ui-kit/docs/parts.md`.

## A4 documents (PDF)

Built from the brand's A4 templates in `../design-system/documents/` (`letter.html`, `proposal.html`, `guide.html`, `release-notes.html`, `sop.html`). Each one is self-contained HTML with the fonts and logo embedded; `sh pdf.sh in.html out.pdf` makes the PDF with Chrome.

- **Page:** A4, 24 mm top and 22 mm bottom margins, 18 mm sides; running header with the mark and the document label; page numbers in the footer.
- **Type:** Host Grotesk, 500 for headings and figures, 400 for text, 10 pt body. Never bold 700, never italics for emphasis.
- **Colour:** ink text, Evergreen as the only accent, cream panels and table heads, hairline rules.
- The classes for every block (cover, numbered sections, steps, callouts, tables, figures, glossary, revision history) are listed in `../design-system/documents/README.md`.

## Markdown in a repository

- GitHub-flavoured Markdown. One H1 per file, the file's title.
- Callouts with GitHub's alert syntax, so they render on GitHub:

```markdown
> [!NOTE]
> Reminders are sent at 09:00 in the clinic's time zone.

> [!WARNING]
> Deleting a clinic removes its appointments. Export them first.
```

- Tables for reference data; numbered lists for steps; fenced code blocks with a language for code.
- Diagrams as Mermaid code blocks with the brand theme (`diagrams.md`), so they stay editable.
- Relative links between files, so they work in any clone.
- Front matter only where a tool needs it. Otherwise put the owner and review date at the end:

```markdown
---
Owner: Delivery lead · Last checked: 6 Dec 2026 · Applies to: v2.4
```

## Slides

16:9, cream or white backgrounds, ink or Evergreen as the one dark slide colour, one idea per slide, the same type ratios as the A4 documents. See `../design-system/documents/README.md`.

## Email

Release notes and status reports sent by email use the brand's email template (`../design-system/templates/email/softechinfra-email.html`): the summary in the email, the full document attached as a PDF.

---

Source: documentation/diagrams.md

# Diagrams

Flows, architectures, timelines and sequences in our documents. Mermaid is the default: it lives as text next to the words, any agent can write it, and GitHub, most docs tools and the claude.ai artifacts render it.

## When to draw

Draw when the reader needs to see **parts and how they connect** (architecture), **an order with branches** (a flow), **who talks to whom over time** (a sequence) or **when things happen** (a timeline). If a numbered list says it, use the list.

## Rules

1. **One idea per diagram.** Its caption says what that idea is.
2. **Up to about 12 boxes.** More means two diagrams.
3. **Left to right** for flows and architectures; top to bottom only for hierarchies.
4. **Label boxes with nouns** ("Booking service") and **arrows with verbs** ("sends reminder").
5. **Neutral by default.** Evergreen marks the one path or part the reader should look at. Status colours only for real states (failed, waiting).
6. **No icons, shadows or 3D** inside diagrams. Words do the work.
7. **Alt text** that says what the diagram shows, in one or two sentences.

## The brand theme

Put this at the top of any Mermaid diagram. It sets Host Grotesk, the brand's warm neutrals (as in the A4 documents) and Evergreen.

```
%%{init: {"theme": "base", "themeVariables": {
  "fontFamily": "Host Grotesk, Inter, Arial, sans-serif",
  "fontSize": "14px",
  "primaryColor": "#FFFFFF",
  "primaryBorderColor": "#CFCAC0",
  "primaryTextColor": "#121317",
  "lineColor": "#6A6D74",
  "secondaryColor": "#F6F5F1",
  "tertiaryColor": "#FFFFFF",
  "clusterBkg": "#F6F5F1",
  "clusterBorder": "#E6E3DC",
  "noteBkgColor": "#E3F2EA",
  "noteBorderColor": "#0F7B55",
  "noteTextColor": "#121317",
  "edgeLabelBackground": "#FFFFFF"
}}}%%
```

To highlight the one path or part, give it the `focus` class:

```
classDef focus fill:#E3F2EA,stroke:#0F7B55,stroke-width:1.5px,color:#121317;
```

## Example: a flow

```mermaid
%%{init: {"theme": "base", "themeVariables": {"fontFamily": "Host Grotesk, Inter, Arial, sans-serif", "primaryColor": "#FFFFFF", "primaryBorderColor": "#CFCAC0", "primaryTextColor": "#121317", "lineColor": "#6A6D74", "clusterBkg": "#F6F5F1", "clusterBorder": "#E6E3DC", "edgeLabelBackground": "#FFFFFF"}}}%%
flowchart LR
  A[Patient calls] -->|front desk books| B[Appointment]
  B -->|day before| C[Reminder sent]
  C --> D{Confirmed?}
  D -->|yes| E[Visit]
  D -->|no| F[Slot released]
  classDef focus fill:#E3F2EA,stroke:#0F7B55,stroke-width:1.5px,color:#121317;
  class C,D focus
```

Caption: *A booking is confirmed or released the day before.* (Sample flow.)

## Exporting

- For a PDF or slide, export SVG (Mermaid CLI `mmdc -i in.mmd -o out.svg`, or copy from the renderer) and place it as a figure with a caption.
- Keep the `.mmd` source next to the export, so the next person can edit it.
- On dark slides, use ink `#121317` as the background, white text, arrows in white at 45% and mint `#8FDDB5` instead of Evergreen for the highlight.

---

Source: design-system/documents/README.md

# Softechinfra documents and PDFs

How to make anything printed or sent as a file under the Softechinfra name: letters, proposals, quotes, reports, user guides, release notes, procedures, briefs and one-pagers. The website's look, set for A4 paper.

## Fastest path (HTML to PDF)
1. **Pick a template** from `templates/`:
   - `letter.html`: a one-page letter on letterhead, also for short quotes and confirmations.
   - `proposal.html`: a multi-page proposal or report, with a cover, numbered sections, stats, steps, tables, a pricing table and next steps.
   - `guide.html`: a user guide, handbook or long report, with a cover, a contents page, chapters that each start on a new page, steps, notes and warnings, framed screenshots, a glossary and an appendix.
   - `release-notes.html`: one or two pages on what changed in a version: highlights, then Added, Changed, Fixed and Known issues, and what to do before and after updating.
   - `sop.html`: a standard operating procedure or runbook: purpose, scope, roles (RACI), a checklist before you start, steps to tick with who does them and the expected result, rollback, escalation and a revision history.

   To see one filled in, open `examples/guide-sample.pdf`, `release-notes-sample.pdf` or `sop-sample.pdf`. They describe Softech Clinic, the product UI kit's made-up sample product, so every name, time and screen in them is a sample. The `*-template.pdf` files show each template as it ships.
2. **Copy it** next to your output. Each built template is self-contained, with the fonts and logos embedded, so it works from any folder.
3. **Edit only between `` and ``.** Also set the `@page` label line in every template, and the cover block in the proposal and the guide.
   - Replace every `[BRACKET]`, or delete the line.
   - Add, remove or reorder sections with the classes below.
4. **Make the PDF:**
   - With `sh pdf.sh your.html your.pdf`, which needs only Google Chrome.
   - Or with Playwright: `page.pdf({ path, preferCSSPageSize: true, printBackground: true })`.
5. **Check before sending** (`pdffonts` lists the font as a Type 3 "HostGrotesk-Light": that is Host Grotesk, embedded correctly):
   - Open the PDF and look at every page.
   - Search it for `[`: no brackets may remain.
   - In a guide, check each page number on the contents page against the page footers (they're typed by hand).
   - Every screen or figure with made-up data carries a "Sample" tag.
   - Read every number against the facts table (`../brand/brand-guidelines.md`).

## Page and type
| | |
|---|---|
| Paper | A4, 210 × 297 mm |
| Margins | 28 mm top (with the running header), 22 mm bottom, 18 mm sides; the cover is full bleed |
| Running header | Mark and "Softechinfra" on the left, the document label on the right (set per document with `@page { @top-right { content: "…" } }`) |
| Footer | "softechinfra.com" on the left, "page / pages" on the right |
| Font | Host Grotesk: 500 for headings and figures, 400 for text. Never bold 700, never italics for emphasis |
| Sizes | Title 36 pt (cover), H1 26 pt, H2 15 pt with a green section number, H3 11.5 pt, lead 12.5 pt, body 10 pt with 1.55 line height, labels and captions 8.5 pt |
| Colour | Ink `#121317` headings, `#34363C` text, `#6A6D74` captions, Evergreen `#0F7B55` as the only accent (section numbers, labels, bullets, links), `#E3F2EA` callouts, cream `#F6F5F1` cover, table heads and panels, hairlines `#E6E3DC` |

## Building blocks (classes in `src/doc.css`)
| Class | Use |
|---|---|
| `.cover` | Proposal or report cover: logo, `.doc-type`, `h1`, `.subtitle`, and a `.meta` row with "Prepared for", "Prepared by" and "Date" |
| `h2 > .n` | A numbered section, `<h2><span class="n">03</span>How we'll do it</h2>`. Number sections only when order matters |
| `.lead` | The opening paragraph of a section, one per section at most |
| `.label` | A small green label above a block |
| `.stats` (with `--cols`) | Two to four key figures. Only facts from the facts table, or the document's own scope, time or price |
| `ol.steps` | A real sequence: phases, next steps |
| `table`, `.num`, `tr.total`, `table.keep` | Tables: numbers right-aligned with `.num`, a total row, `.keep` for short tables that shouldn't split |
| `.callout` | One important note per page at most, such as what's not included or a key decision |
| `.panel` | Quiet grouped info: a contact block, a summary |
| `.two-col`, `.page-break`, `.keep` | Layout and page control |
| `.letterhead`, `.lh-top`, `.letter-meta`, `.subject`, `.signoff` | Letters |
| `.doc-head`, `.summary`, `.meta-row` (with `--cols`) | The opening block of a document without a cover (release notes, SOPs): a label, the title, a one-sentence summary and a row of facts such as the version and date |
| `.chapter`, `.chapter-no` | A guide chapter: it starts on a new page, with its number above the `h1` |
| `ol.toc` with `.n`, `.t` (and a `small` line) and `.p` | Contents: number, title with one line on what it covers, page. Page numbers are typed by hand; check them against the PDF |
| `.callout.note`, `.callout.warning`, `.callout-label` | Labelled callouts. A warning is for a real risk (lost data, time or money), never decoration |
| `figure.figure`, `.frame` (`.phone`), `.placeholder`, `figcaption` | A screen in a hairline frame with a numbered caption ("Figure 2.1"). Crop each screenshot to the part the text is about |
| `.tag` | A small "Sample" tag on any screen or figure that shows made-up data |
| `.version` | A version number, as a small green pill |
| `.steps .result`, `.steps .who` | A step's result line ("Result:" or "Expected:"), and who does it, after the step's title |
| `ol.steps.check`, `ul.checklist` | Steps and checks with a box to tick on paper |
| `.kbd`, `code` | Keys (<kbd>Ctrl</kbd> <kbd>K</kbd>) and short codes |
| `dl.glossary` | Terms and what they mean |
| `.highlights` (with `--cols`) | Release notes: up to three headline changes |
| `ul.changes` with `.ref` and `.workaround` | Release notes: the items under Added, Changed, Fixed and Known issues, with an optional reference and a workaround line |
| `table.raci` | Roles: tasks down, roles across, R, A, C and I centred, with A in green |
| `table.revisions`, `.nowrap` | A revision history; keep a short cell on one line |

## Writing
- **Voice:** follow `../brand/voice-and-copy.md`: plain, specific and professional. British English (organise, colour), sentence case, no hype words, no em dashes in body text.
- **Shape:** lead with what the reader needs. One idea per paragraph. Headings that say what the section tells you ("How we'll do it", not "Methodology").
- **Facts:** use only the facts table in `../brand/brand-guidelines.md`, worded as there.
  - Never invent a number, client, testimonial or result. If a document needs one you don't have, leave a gap and ask.
  - Client stories are fine in proposals and on the website, but never in social posts.
- **Money:**
  - State the currency and whether tax (GST) is included.
  - Indian amounts in lakh and crore (₹4,50,000; ₹5 crore+).
  - For quotes outside India, show the local currency with INR beside it, plus the rate and its date.
  - Never use prices from the website's old pages or calculators.
- **Names:** "Softechinfra" (one word, capital S only). The founder is Vivek Kumar, Founder and CEO.
- **Contact block:** softechinfra.com · contact@softechinfra.com · WhatsApp +91 98461 73905.
- **Guides:** one task per section, steps in the order they're done, buttons and screens named exactly as they appear. Lead each chapter with what the reader will be able to do.
- **Release notes:** for the people who use the product: what they'll notice and what they need to do, with fixes described as the problem people saw. Drop any list that would be empty.
- **SOPs:** a title that names the job, each step with who does it and the result that shows it worked, a stop rule before anything risky, and a review date.
- **Proposals:** say what support after launch includes, or that it is a separate plan; we say we "keep it running", so never leave it vague. State a validity period and payment points; if the client gave none, use the template's examples and flag them to the sender.

## Word, PowerPoint and Google Docs
Prefer the HTML route above: it matches the brand exactly. When a `.docx` or `.pptx` is required:
- **Font:** Host Grotesk if installed, otherwise Arial. Headings at weight 500 (or Medium); never Bold.
- **Colours:** headings `#121317`, text `#34363C`, accent `#0F7B55` only, table head fill `#F6F5F1`, callout fill `#E3F2EA`.
- **Logo:** `../logo/png/softechinfra-logo-512.png` on light backgrounds, `softechinfra-logo-on-dark-512.png` on dark. Never retype the name to stand in for the logo.
- **Slides:** 16:9, cream or white backgrounds, ink or Evergreen as the one dark slide colour, one idea per slide, the same type ratios as above.

## Rebuilding the templates
The built files in `templates/` are made from `src/`: the stylesheet `doc.css` and one source per template, with the fonts and logos embedded at build time. The filled-in samples are in `src/samples/`, with their screens in `src/samples/img/`. To change a single document, edit a copy of the built template. To change the system, edit `src/` and rebuild, which also renders every PDF in `examples/`.

---

Source: documentation/templates/api-reference.md

# [Resource] API

[What this resource is, in one sentence.] Base URL: `https://[host]/api/v1`

## Authentication

[How to authenticate: header name and format. Never put a real key in the docs; use `YOUR_API_KEY`.]

## [List] [resources]

`GET /[resources]`

[What it returns, in one sentence.]

### Query parameters

| Name | Type | Required | Description |
|---|---|---|---|
| `[date]` | string (YYYY-MM-DD) | No | [What it filters. Default: today] |
| `[status]` | string | No | [One of `booked`, `arrived`, `done`] |
| `limit` | integer | No | [Up to 100. Default: 20] |

### Request

```bash
curl https://[host]/api/v1/[resources]?date=2026-12-07 \
  -H "Authorization: Bearer YOUR_API_KEY"
```

### Response (Sample)

```json
{
  "data": [
    { "id": "apt_1042", "patient": "Sample Patient", "time": "11:30", "status": "booked" }
  ],
  "next_cursor": null
}
```

| Field | Type | Description |
|---|---|---|
| `id` | string | [Unique ID, starts with `apt_`] |
| `status` | string | [Meaning of each value] |

## [Create] a [resource]

`POST /[resources]`

[Same shape: parameters or body fields, request, response, fields.]

## Errors

| Status | Code | Meaning | What to do |
|---|---|---|---|
| 400 | `invalid_date` | [Meaning] | [Fix] |
| 401 | `unauthorised` | The key is missing or wrong | Check the `Authorization` header |
| 409 | `slot_taken` | [Meaning] | [Fix] |

## Limits

[Rate limits, page sizes, time zones, idempotency.]

---
Owner: [role] · Last checked: [date] · Applies to: API v[1]

---

Source: documentation/templates/case-study.md

# [What we built] for [Client]

[The result in one line, with its number, word for word from the facts table.]

[Industry] · [Country] · Live since [month year]

## The situation

[Who the client is and what wasn't working, in their terms. Two or three sentences.]

## What we built

[The solution in plain words: who uses it and for what.]

![[Alt text]]([screen path])
*[Caption.]*

## How we worked

[The first sprint, the decisions that mattered, what changed along the way. Three to five sentences.]

## The result

- [Result with number] (Source: [who], [date])
- [Second result, if there is one]

> "[Approved quote]"
> [Name, Role, Client]

Planning something similar? [Book a call](https://www.softechinfra.com/contact).

---

Source: documentation/templates/handover.md

# [System] handover

Handed over to [Client team] on [date]. Prepared by [Name, Role], Softechinfra.

## What the system does

[Two or three sentences: who uses it, for what, and the parts it has.]

## Where everything is

| Thing | Where | Who has access |
|---|---|---|
| Source code | [Repository] | [Names or roles] |
| Hosting | [Provider, project name] | [Names or roles] |
| Domains and DNS | [Registrar] | [Names or roles] |
| Third-party services | [Each service and what it's for] | [Names or roles] |
| Secrets | [Where they are stored; never the values] | [Names or roles] |
| Documentation | [Links] | Everyone |

## Running it

- **Deploying a change:** [the steps, or a link to the runbook]
- **Backups:** [what, how often, where, how to restore (link to the runbook)]
- **Monitoring and alerts:** [what is watched, who gets alerts]
- **Costs:** [the services that bill, roughly how, and who pays]

## Changing it

- **How the code is organised:** [link to the technical design]
- **How to run it locally:** [link to the README]
- **Tests:** [how to run them and what they cover]

## Known issues and limits

| Issue | Impact | Workaround |
|---|---|---|
| [Issue] | [Impact] | [Workaround] |

## Handover checklist

- [ ] Access transferred and our access removed or agreed
- [ ] Credentials rotated after transfer
- [ ] Runbooks walked through with [names]
- [ ] Open issues listed above and agreed
- [ ] Support after handover: [what is included, until when]

Signed off by [Name, Role, Client] on [date].

---

Source: documentation/templates/how-to.md

# [Do the task, e.g. Cancel an appointment]

[When and why you'd do this, in one or two sentences.]

## Before you start

- [Role or permission needed]
- [Anything that must already exist]

> [!WARNING]
> [Only if there is a consequence the reader must know before step 1, e.g. "The patient is told by SMS straight away."]

## Steps

1. Go to **[Screen]**.
2. Select **[Control]**. You see [result].
3. [Step]. You see [result].

The [thing] now shows **[status]**.

## If it doesn't work

| What you see | Why | What to do |
|---|---|---|
| [Message or symptom] | [Cause] | [Fix] |

## Related

- [How-to: the task people usually do next](link)
- [Reference: the fields on this screen](link)

---
Owner: [role] · Last checked: [date] · Applies to: [version]

---

Source: documentation/templates/meeting-notes.md

# [Meeting]: [topic], [6 Dec 2026]

Present: [Names, with company if mixed] · Notes by: [Name]

## Decisions

1. [Decision, stated so it can't be misread]
2. [Decision]

## Actions

| Action | Owner | Due |
|---|---|---|
| [Action, starting with a verb] | [Name] | [date] |

## Open questions

- [Question], [who will answer, by when]

## Notes

[Only what someone needs to understand the decisions. Not a transcript.]

---

Source: documentation/templates/proposal.md

# [Solution name] for [Client]

Prepared for [Name, Role, Client] · Prepared by [Name, Role], Softechinfra · [6 December 2026]

## 01 What you told us

[Their situation and goal in their words, in three to five sentences. Name the people, the screens and the numbers they gave you. If they gave a deadline, say it here.]

## 02 What we propose

[The solution in one paragraph: what it is, who uses it, what changes for them on day one.]

- [What it does, as an outcome for a named user: "Front-desk staff book a visit in one step"]
- [Second outcome]
- [Third outcome, only if there is one]

## 03 How we'll do it

1. **[Phase 1 name, e.g. First sprint]** ([length]): [what happens and what you see at the end]
2. **[Phase 2]** ([length]): [what happens and what you see at the end]
3. **[Phase 3]** ([length]): [what happens and what you see at the end]

[One sentence on how decisions are made between phases.]

## 04 What's included, and what isn't

| Included | Not included |
|---|---|
| [Item] | [Item, and how it could be added] |
| [Item] | [Item] |

## 05 Timeline

| Week | Milestone |
|---|---|
| [1–2] | [Milestone] |
| [3–4] | [Milestone] |

## 06 Investment

| Item | Amount |
|---|---|
| [Phase or item] | [₹0,00,000] |
| **Total** | **[₹0,00,000]** |

[Currency. Whether GST is included. Payment points, e.g. 40% to start, 40% at [milestone], 20% at launch. This price holds until [date].]

## 07 After launch

[What support includes, for how long and how to reach us, or that it is a separate plan. Never leave this vague: we say we keep it running.]

## 08 Who you'll work with

[Names and roles of the people who will design, build and support it. The same people throughout.]

## 09 Next steps

1. [A call to go through this proposal, on [date]]
2. [Sign-off and the first payment]
3. [The first sprint starts on [date]]

[Contact block: softechinfra.com · contact@softechinfra.com]

---

Source: documentation/templates/readme.md

# [Project name]

[What it is and who it's for, in one or two sentences.]

## Run it locally

You need [Node 24 / Python 3.12 / Docker] and [anything else].

```bash
git clone [repo]
cd [folder]
cp .env.example .env    # fill in the values; never commit .env
[install command]
[run command]           # opens http://localhost:[port]
```

## Test

```bash
[test command]
```

## Deploy

[How a change reaches production, who can do it, and where the runbook is.]

## How it's organised

| Folder | What |
|---|---|
| `[src/app]` | [What lives here] |
| `[src/lib]` | [What lives here] |

## Configuration

| Variable | What it's for | Example |
|---|---|---|
| `[DATABASE_URL]` | [Purpose] | `[postgres://…]` |

## More

- [Technical design](docs/technical-design.md)
- [Runbooks](docs/runbooks/)
- [Changelog](CHANGELOG.md)

Maintained by [team or role]. [How to report a problem.]

---

Source: documentation/templates/release-notes.md

# [Product] [version]

Released [7 December 2026] · [Who it's for: everyone / admins / API users]

## Highlights

- **[The change people will notice most].** [One sentence on what it means for them.]
- **[Second, only if it matters as much]**

## Added

- [New thing, named as on screen]: [what it lets you do].

## Changed

- [What changed, and what you'll see now instead of before].

## Fixed

- [The symptom users saw, not the cause]: [e.g. reminders were sent twice when an appointment was moved].

## Known issues

- [Problem], [workaround]. [Fix expected in version / date, if known.]

## Before you update

[Only if action is needed: a setting to check, a backup to take, a step after updating. Numbered.]

---
Questions: [contact] · Previous release: [link]

---

Source: documentation/templates/runbook.md

# [Procedure, e.g. Restore the booking database from backup]

**Use this when:** [the trigger, e.g. bookings are missing or corrupted].
**Time:** about [30 minutes]. **Risk:** [low / medium / high, and why].

## Who

| Role | Responsible | Accountable | Consulted | Informed |
|---|---|---|---|---|
| [On-call engineer] | ✓ | | | |
| [Delivery lead] | | ✓ | | |
| [Client contact] | | | | ✓ |

## Before you start

- [ ] [Access you need: production console, the backup bucket]
- [ ] [Tell: the client contact, by [channel]]
- [ ] [Check: the latest backup time, with this command]

```bash
[command]
```

## Steps

1. [Action]. Expected: [what you should see].
   ```bash
   [command]
   ```
2. [Action]. Expected: [result].
3. [Action]. Expected: [result].

## Check it worked

- [ ] [Observable check, e.g. today's bookings appear on the schedule]
- [ ] [Second check]

## If it goes wrong: roll back

1. [Step back to the last good state]
2. [Who to call]

## Escalation

| When | Contact | How |
|---|---|---|
| [After 30 minutes without progress] | [Role] | [Channel] |

## Revision history

| Version | Date | Change | By |
|---|---|---|---|
| 1.0 | [6 Dec 2026] | First version | [Name] |

---
Owner: [role] · Last tested: [date]

---

Source: documentation/templates/status-report.md

# [Project] status, [week ending 11 Dec 2026]

**Overall:** [On track / At risk / Off track]. [One sentence: why.]

## Decisions we need from you

1. [Decision], by [date]. [What happens if it waits.]

## Done this week

- [Outcome, as something the client can see or use]
- [Outcome]

## Next week

- [Planned outcome]
- [Planned outcome]

## Risks and issues

| Risk or issue | Impact | What we're doing | Owner |
|---|---|---|---|
| [Item] | [Impact on date or scope] | [Action] | [Name] |

## Timeline

| Milestone | Planned | Forecast |
|---|---|---|
| [Milestone] | [date] | [date] |

[Name, Role] · [contact]

---

Source: documentation/templates/technical-design.md

# [System or feature] technical design

Status: [Draft / Agreed / Superseded] · Author: [Name] · Reviewers: [Names] · Date: [date]

## The problem

[What needs to work, for whom, and what makes it hard. Numbers if you have them, with their source.]

## Goals and non-goals

- **Goals:** [what this design must achieve]
- **Non-goals:** [what it deliberately doesn't do]

## The design

[How it works, in plain words first.]

```mermaid
flowchart LR
  A[Client app] -->|books| B[Booking service]
  B -->|stores| C[(Database)]
  B -->|queues| D[Reminder worker]
```

*Figure 1. [What the diagram shows.]*

### [Part 1]
[Responsibility, interfaces, data it owns.]

### [Part 2]
[…]

## Data

| Entity | Key fields | Owned by | Kept for |
|---|---|---|---|
| [Appointment] | [id, patient, time, status] | [Booking service] | [How long, and why] |

## Decisions

| Decision | Options considered | Chosen | Why |
|---|---|---|---|
| [e.g. Reminder delivery] | [SMS provider A, B; email only] | [A] | [Reason, including cost and risk] |

## Risks and open questions

- [Risk], [mitigation].
- [Open question], [who decides, by when].

## Security and privacy

[Personal data handled, where it's stored, who can see it, how access is controlled and logged.]

## Rollout

[How it's released, how it's tested, how to roll back.]

---

Source: documentation/templates/user-guide.md

# [Product] user guide

For [role, e.g. front-desk staff] using [Product] [version]. Last checked [6 Dec 2026] by [owner].

## Before you start

You need:
- [Access: an account with the [role] role]
- [Anything else: a printer set up, a list of doctors]

## 1 Get started

[A guided first success, start to finish. What the reader will have done by the end, in one sentence.]

1. Open [Product] at [address] and sign in.
2. On **[Screen name]**, select **[Control]**. You see [what appears].
3. [One action per step, in the order of the screen.] You see [result].

![[Alt text: what the screen shows]]([figure path])
*Figure 1. [Caption: what the screen shows.] Sample data.*

## 2 [Task, as a verb: Book an appointment]

[One sentence: when you'd do this.]

> [!NOTE]
> [Something the reader needs before the steps, if anything.]

1. [Step]. You see [result].
2. [Step]. You see [result].

**If something goes wrong:** [the most common problem and its fix].

## 3 [Next task]

[…]

## Glossary

| Term | Meaning |
|---|---|
| [Term as it appears on screen] | [Plain meaning] |

## Getting help

[Who to contact, how, and what to include: the screen, the time, what you expected.]

---
Owner: [role] · Last checked: [date] · Applies to: [version]
