# Softechinfra design system

Version 1.0, 6 October 2026. The brand, logo, colour, type, layout, components, motion and templates of Softechinfra, as live on softechinfra.com.

**Open `index.html` in a browser** for the visual guide with live previews. Every section links to its full guide in this folder.

## What's inside

| Folder | What | Start with |
|---|---|---|
| `brand/` | Who we are, positioning, the lines we use, personality, facts we can state, partners, Clara; how we write | `brand-guidelines.md`, `voice-and-copy.md` |
| `logo/` | The Turn logo: SVG masters, PNGs from 32 to 1024 px in every colourway, favicons and app icons, usage rules, logo motion | `README.md` |
| `color/` | Roles, scales, dark surfaces, contrast ratios, rules | `color.md` |
| `typography/` | Host Grotesk, the type scale, rules | `typography.md` |
| `tokens/` | Every value for code and design tools: JSON (W3C format), CSS variables, a Tailwind preset | `README.md` |
| `layout/` | Grid, breakpoints, spacing, radius, elevation, page rhythm | `layout.md` |
| `components/` | Buttons, links, cards, project covers, badges, navigation, footer, forms, testimonials, blog blocks, Clara | `components.md` |
| `motion/` | Principles, easing and duration tokens, every pattern; the logo animation as video (`video/`) | `motion.md` |
| `icons-and-imagery/` | Lucide icons, imagery rules, share images | `icons-and-imagery.md` |
| `templates/` | Share image (1200 × 630), LinkedIn banner, profile picture, email signature, email template, video-call backgrounds | `README.md` |
| `documents/` | **Documents and PDFs**: A4 letter and proposal templates (fonts and logos embedded), the print stylesheet, `pdf.sh` (Chrome, nothing else), sample PDFs | `README.md` |
| `fonts/` | Host Grotesk, Latin and Latin Extended (for ₹), OFL | `README.md` |
| `partners/` | TalkCaptain and TalkDrill logos, with how to show them | `README.md` |

**Screens inside a product demo** (dashboards, lists, forms, the demo bar, tours, an AI assistant) use the **product UI kit** in `../product-ui-kit/` (skill `softechinfra-product-ui`): the compact app layer built from this brand. This system still dresses a demo's cover and sign-in page.

## In one minute

- **Positioning:** AI-first solutions, built to run your business. A software and AI company since 2017; we design, build and run.
- **Logo:** the Turn, two quarter-circles that make an S, in Evergreen with an ink name. Use the files; never retype the name.
- **Colour:** Evergreen `#0F7B55` is the only accent, on cream `#F6F5F1`, white and ink `#121317`. No gradient washes.
- **Type:** Host Grotesk, medium for headings and regular for text, with tight headings and open text.
- **Shape:** pill buttons, 28 px cards, 1 px line rings instead of heavy shadows.
- **Motion:** soft and short, from the logo's half turn; content never waits for an animation.
- **Words:** plain, specific and professional, real facts only, never prices.

## For developers

Link `tokens/tokens.css` or add `tokens/tailwind.preset.js` to a Tailwind config. softechinfra.com is the reference implementation; component guides name the source file for each component.

