# Typography

One family does almost everything: **Host Grotesk**, a contemporary grotesque with a slightly technical edge. It's the wordmark's typeface too (outlined, at weight 560), so headings and the logo speak the same language.

| Role | Typeface | Weights |
|---|---|---|
| Headings, interface, body | **Host Grotesk** | 400 regular, 500 medium |
| Code and technical data | **JetBrains Mono** | 400 |
| Older pages' body text (being retired) | Inter | 400, 500 |

- **Get it:** [Host Grotesk on Google Fonts](https://fonts.google.com/specimen/Host+Grotesk) (SIL Open Font License, free for any use). On the web: `https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500&display=swap`.
- **Fallback stack:** `"Host Grotesk", Inter, system-ui, sans-serif`.
- **In documents and decks** (Google Docs, Slides, Keynote, PowerPoint): install Host Grotesk from Google Fonts. If it isn't available, use Inter.
- **Two weights only.** Medium (500) for headings and emphasis, regular (400) for everything else. Bold (700) isn't used; emphasis comes from size and colour.

## Scale

Sizes in px, phone → desktop.

| Style | Size | Line height | Letter spacing | Weight | Use |
|---|---|---|---|---|---|
| Display | 42 → 54 → 60 | 1.03 | −0.045em | 500 | The home hero only |
| H1 | 40 → 44 → 60 | 1.04 | −0.035em | 500 | Page titles |
| H2 | 34 → 46 | 1.06 | −0.035em | 500 | Section titles |
| H3 | 20 → 24 | 1.25 | −0.02em | 500 | Card and block titles |
| Lead | 17 → 18 | 1.6 | 0 | 400 | The intro under a title |
| Body | 16 | 1.6 | 0 | 400 | Running text |
| Small | 15 | 1.55 | 0 | 400 | Card text, lists, menu links |
| Caption | 13 | 1.4 | 0 | 400 | Metadata, results under client names |
| Eyebrow | 12, UPPERCASE | 1.3 | +0.1em | 500 | Section labels |

Large numbers (stats such as **2.5M+**) use the H2 or display size at weight 500 with −0.04em tracking.

## Rules

- **Tight headings, open body.** Headings get negative tracking and tight line height. Body text gets 1.6 line height and about 65 characters per line (`max-width: 42rem` for a lead, `68ch` for text).
- **Balanced headings.** Use `text-wrap: balance` on headings and `text-wrap: pretty` on short paragraphs.
- **Sentence case** everywhere except eyebrows.
- **Colour carries hierarchy:** ink headings, body grey for text, muted grey for secondary lines. A second line in a headline can be muted ("Have a project in mind? *Let’s plan it together.*").
- **Numbers:** use tabular figures (`font-variant-numeric: tabular-nums`) wherever numbers line up in columns.
- **No gradient text, no outlined text, no all-caps headlines.**
