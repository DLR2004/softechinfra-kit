# Changelog

## 1.5, 6 December 2026
- **Three more document templates** (`documents/templates/`), with the fonts and logos embedded like the others:
  - `guide.html`: a user guide, handbook or long report, with a cover, a contents page, chapters, steps, notes and warnings, framed screenshots, a glossary and an appendix;
  - `release-notes.html`: highlights, then Added, Changed, Fixed and Known issues, and what to do before and after updating;
  - `sop.html`: a standard operating procedure or runbook, with roles (RACI), a checklist, steps to tick, rollback, escalation and a revision history.
- **Filled-in samples** of all three in `documents/examples/` (`*-sample.pdf`). They describe Softech Clinic, the product UI kit's made-up sample product, so every name, time and screen in them is a sample.
- **New print classes** in `documents/src/doc.css`: a document head, chapters, contents, labelled note and warning callouts, figures, "Sample" tags, version pills, checklists, keys, a glossary, change lists, and RACI and revision tables. Letters and proposals print exactly as before.
- **Documents guide:** the new templates and classes, writing notes for guides, release notes and SOPs, and the top margin corrected to 28 mm.

## 1.4.1, 30 November 2026
- **Pointer to the product UI kit:** the skill and README now send screens inside a product demo to `product-ui-kit/` (skill `softechinfra-product-ui`). Nothing else changed.

## 1.4, 20 November 2026
- **Documents and PDFs** (`documents/`):
  - an A4 print system (`src/doc.css`) with a running header and footer, page numbers, a full-bleed cover, numbered sections, stats, steps, tables, callouts and a letterhead;
  - two self-contained templates, `letter.html` and `proposal.html`, with the fonts and logos embedded;
  - `pdf.sh`, which turns HTML into an A4 PDF with Chrome alone;
  - a guide covering Word, PowerPoint and Google Docs.
- **Fonts** (`fonts/`): Host Grotesk Latin plus Latin Extended. The Latin file alone has no ₹, so rupee amounts used to print in another font.
- **Prices:** never on public pages; proposals and quotes do carry them.

## 1.3, 20 October 2026
- **Founding year: 2017.** Brand guidelines, README, the visual guide, components and the share image now say 2017.
- **Mirrored video-call backgrounds** (`templates/video-background/*-mirrored.png`): the three backgrounds flipped left to right, for the rare app that sends your mirrored view to others. The templates README says how to check before using them.
- **Logo animation videos** (`motion/video/`): the footer signature (the quarters turn in, the letters rise, a ripple, the half turn, a second ripple) as 1920 × 1080, 60 fps MP4s, about 12 s each: `softechinfra-signature-dark.mp4` (as on the site: ink, mint, cream) and `-light.mp4` (Evergreen and ink on cream). Rendered frame by frame from the live site's SVG and CSS.
- **LinkedIn company Page cover** (`templates/linkedin-cover.html`, 1512 × 256): LinkedIn's Page size. The 1584 × 396 `linkedin-banner` is the size for personal profiles and would be cropped on a company Page, so it's now labelled that way.
- **Logo poster** (`templates/logo-poster.png`, 4:5): shares the logo on social feeds, with the mark drawn over its construction and the half turn marked.

## 1.2, 8 October 2026
- **Video-call backgrounds** (`templates/video-background/`): dark (ink), light (cream) and green (Evergreen), 1920 × 1080, for Teams, Zoom and Meet.
  - They follow the LinkedIn banner's style: a faint cropped Turn mark on the right, the logo and tagline top left, softechinfra.com bottom right, and a calm centre for the person.
  - Checked against preview images with a stand-in person, so nothing important sits behind you.

## 1.1, 7 October 2026
- **Email template** (`templates/email/softechinfra-email.html`): for one-to-one emails. It is a letter in a quiet branded frame (canvas, a white card, the hosted logo), with panel and list blocks, one Evergreen button and the signature built in. It works in Gmail and Outlook when pasted from a browser.
- **Email signature:** the logo now points to the hosted `https://www.softechinfra.com/logo.png`. The old `/brand/…` URL was never uploaded, so the image showed as broken.

## 1.0, 6 October 2026
- First full design system, written from softechinfra.com as live on 6 October 2026 (design system v2 and the polish round).
- Brand guidelines, voice and copy, the facts list.
- Logo: the locked Turn masters (5 Oct), plus new PNGs: large sizes, white, black, stacked on dark, the wordmark.
- Tokens as JSON, CSS and a Tailwind preset; colour, type, layout, components and motion guides.
- Templates: share image, LinkedIn banner, social avatar, email signature.
