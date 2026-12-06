# Where to go

Find your task, open the file it points to, and load only what that file names. Every area has its own `CONTEXT.md` that routes further.

## By task

| You need | Go to |
|---|---|
| A LinkedIn post, email, web page, article, case study, product copy | `writing/CONTEXT.md`, or the pipeline `workspaces/write/CONTEXT.md` |
| A proposal, letter, quote, user guide, release notes, SOP, handover, technical design, README | `documentation/CONTEXT.md`, or the pipeline `workspaces/document/CONTEXT.md` |
| A PDF in the brand | `design-system/documents/README.md` |
| A social image, banner, poster, share image, slide | `workspaces/design/CONTEXT.md` and `design-system/templates/README.md` |
| A product demo or prototype screen | `product-ui-kit/README.md`, or the pipeline `workspaces/demo/CONTEXT.md` |
| A help centre or docs site | `documentation/formats.md` ("Web docs") and `product-ui-kit/docs/parts.md` |
| A product video, explainer or social clip | `video/CONTEXT.md`, or the pipeline `workspaces/video/CONTEXT.md` |
| A diagram | `documentation/diagrams.md` |
| A web page's look (not its words) | `design-system/components/components.md`, `design-system/layout/layout.md`, `design-system/tokens/` |
| The logo, colours, fonts or tokens | `design-system/README.md` |
| Facts about the company | `design-system/brand/brand-guidelines.md` ("Facts we can state") |
| To set up ChatGPT, Claude or another tool | `agents/CONTEXT.md` |

## By area

| Area | Routing file | Holds |
|---|---|---|
| Brand | `design-system/README.md` | Logo, colour, type, tokens, layout, components, motion, icons and imagery, templates, A4 documents, fonts |
| Writing | `writing/CONTEXT.md` | No slop, mechanics, channels, examples, review, linter |
| Documentation | `documentation/CONTEXT.md` | Principles, document types, formats, diagrams, templates |
| Product UI | `product-ui-kit/README.md` | Parts, tokens with a settable accent, honest-demo pieces, samples, docs pages |
| Video | `video/CONTEXT.md` | Compositions, renderer, templates, renders, motion for video |
| Workspaces | `workspaces/CONTEXT.md` | Staged pipelines: write, document, video, demo, design |
| Agents | `agents/CONTEXT.md` | Setup per tool, instructions, bundle, recipes |

## Brand or product kit?

- **The brand** (`design-system/`) dresses everything that goes out under the Softechinfra name: the website, documents, decks, emails, social posts, and a demo's cover and sign-in page.
- **The product UI kit** (`product-ui-kit/`) is every screen inside a product demo, after you click in: compact, with an accent that can be the client's colour.
