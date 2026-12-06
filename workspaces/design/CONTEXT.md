# Design

From a request to a finished visual under the Softechinfra name: a social image or carousel, a share image, a banner or cover, a poster, a slide, or the visual for a one-pager. Built as HTML from the brand's templates and rendered to PNG or PDF.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-brief/` | The one idea, the format and size, the words and the facts | The request, the brand | `output/[slug]-brief.md` |
| `stages/02-concepts/` | At most two concepts, described and roughly built | The brief, the brand, the nearest template | `output/[slug]-concepts.md` and rough PNGs |
| `stages/03-build/` | Builds the chosen concept from a template and renders it | The concept, the template | `output/[slug].html` and `.png` (or `.pdf`) |
| `stages/04-check/` | Checks it at real size and in place | The render | `output/[slug]-check.md` |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 brief | `design-system/brand/brand-guidelines.md` ("The look in one paragraph", "Do and don't", "Facts we can state"), `design-system/templates/README.md` | `product-ui-kit/`, `documentation/` |
| 02 concepts | The brief, `design-system/color/color.md`, `design-system/typography/typography.md`, `design-system/layout/layout.md`, `design-system/icons-and-imagery/icons-and-imagery.md` | `writing/channels/` other than the brief's channel |
| 03 build | The concept, the template file, `design-system/logo/README.md` ("Which file", the rules) | Other concepts |
| 04 check | The render, the brief | Templates |

## Tools

- `node tools/copy-template.mjs <template.html> <new.html>` copies a template anywhere and fixes its relative paths to the logo and fonts.
- `sh tools/still.sh <in.html> <out.png> <width> <height>` renders a PNG at 2× with Chrome.
- `sh design-system/documents/pdf.sh <in.html> <out.pdf>` for a PDF (carousels, one-pagers).
