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
