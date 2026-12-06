# Fonts

Host Grotesk by Element Type, under the SIL Open Font License 1.1 (https://openfontlicense.org). Free to use, embed and share; don't sell the font on its own.

| File | Covers |
|---|---|
| `HostGrotesk-latin.ttf` | Basic Latin and punctuation (variable, weights 300–800) |
| `HostGrotesk-latin-ext.woff2` | Latin Extended plus currency signs, including **₹** (U+20B9) |

Load both under the same family name, the second with a `unicode-range` (see `documents/src/doc.css`). The latin file alone has no ₹, so a rupee amount would print in a different font.

Neither file has arrows (→) or ticks (✓). Use words or a small SVG icon instead.

For Word, PowerPoint and Google Docs, install Host Grotesk from Google Fonts (fonts.google.com/specimen/Host+Grotesk). The fallback is Arial.
