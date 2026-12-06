# Stage 03: Layout

Put the draft into its format: an A4 PDF from the brand's templates, web docs pages with the kit's documentation parts, or clean Markdown for a repository.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-draft/output/` | The most recent draft (full) | The content |
| A4 | `design-system/documents/README.md` | "Fastest path", "Page and type", "Building blocks" | Templates, classes and the PDF command |
| Web docs | `documentation/formats.md` and `product-ui-kit/docs/parts.md` | "Web docs"; the docs parts | Parts and props |
| Repo Markdown | `documentation/formats.md` | "Markdown in a repository" | Callouts, diagrams, links |
| Diagrams | `documentation/diagrams.md` | "Rules", "The brand theme" | If the draft has diagrams |

## Process

**A4 PDF**
1. Copy the matching template from `design-system/documents/templates/` (letter, proposal, guide, release-notes or sop) to `output/[slug].html`. The built templates embed their fonts and logo, so they work from any folder.
2. Edit only between `<!-- CONTENT STARTS -->` and `<!-- CONTENT ENDS -->`, plus the cover and the `@page` label. Use the classes in "Building blocks".
3. Make the PDF: `sh design-system/documents/pdf.sh output/[slug].html output/[slug].pdf`.

**Web docs**
1. Build the pages in the product's own app with the documentation parts from `product-ui-kit/kit/docs/`. Copy the nearest page from `product-ui-kit/samples/docs/`.
2. Save a list of the pages and their routes, and screenshots at 1440 and 390 px, to `output/`.

**Repo Markdown**
1. Save `output/[slug].md` with GitHub alerts for callouts and Mermaid with the brand theme for diagrams.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| Last | The PDF (or screenshots) | Approves the layout or asks for changes |

## Audit

| Check | Pass condition |
|---|---|
| Brackets | No `[` placeholder remains (search the output) |
| Page breaks | No heading at the foot of a page, no table split across a page without its header |
| Type | Host Grotesk, no bold 700, no italics for emphasis |
| Colour | Evergreen the only accent (A4); the product's accent with fixed status colours (web) |
| Figures | Every figure has a caption, alt text and a Sample tag when the data is made up |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| A4 | `output/[slug].html`, `output/[slug].pdf` | Self-contained HTML and its PDF |
| Web | `output/[slug]-pages.md` and screenshots | Routes and captures |
| Repo | `output/[slug].md` | GitHub-flavoured Markdown |
