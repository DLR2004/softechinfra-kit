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
3. **Edit only between `<!-- CONTENT STARTS -->` and `<!-- CONTENT ENDS -->`.** Also set the `@page` label line in every template, and the cover block in the proposal and the guide.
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
