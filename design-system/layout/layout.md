# Layout, spacing and shape

## Grid

| Token | Value |
|---|---|
| Container | 1,200 px max, centred |
| Side gutter | 20 px on phones, 32 px from 640 px up |
| Wide elements (the footer logo) | up to 1,400 px |
| Columns | 12 on desktop; layouts collapse to 1 column on phones and 2 on tablets |
| Breakpoints | sm 640 · md 768 · lg 1024 · xl 1280 |

Headings line up with the logo: page content uses the same container as the header.

## Spacing

A 4 px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128.

| Where | Value |
|---|---|
| Between page sections | 96 px on phones, 128 px on desktop |
| Eyebrow → heading | 16 px |
| Heading → intro | 20–24 px |
| Heading block → content | 48 px |
| Inside cards | 20–24 px (8 px when the card holds an image well) |
| Between cards | 16 px |

Use `gap` on flex and grid containers, not margins on children.

## Shape

| Radius | px | Use |
|---|---|---|
| Pill | full | Every button, chips, inputs in one-line forms, the Clara launcher |
| Card | 28 | Large cards (solution and project cards) |
| Media | 22 | Image wells inside a card (8 px smaller than the card, matching its 8 px padding) |
| Menu | 24 | Mega menus and popovers |
| Panel | 20 | Panels, partner tiles, the featured case card |
| Tile | 18 | Smaller tiles, phone menu cards |
| Input | 16 | Multi-line forms (`rounded-2xl`) |
| Icon tile | 10 | The square behind a line icon |
| Band | 44 | The top corners of the footer (28 on phones) |

Nested corners follow one rule: **inner radius = outer radius − padding**.

## Elevation

Surfaces separate with a **1 px ring in the line colour**, not shadows.

| State | Treatment |
|---|---|
| Resting card | White on cream, `ring-1` line `#E6E3DC` |
| Hover | Ring to `#CFCAC0`, plus a soft drop (`0 14px 28px -22px rgba(18,19,23,.32)`) and a 3 px lift |
| Menus and popovers | `0 24px 48px -28px rgba(18,19,23,.22)` |
| Badges that float on images | `0 6px 18px -10px rgba(18,20,23,.35)` |

## Page rhythm

1. **Header:** sticky, cream with blur, 64 px tall.
2. **Page hero:** cream, eyebrow or breadcrumb, H1, lead, one primary and one secondary action.
3. **Sections:** alternate cream and white. **One dark (ink) band per page** at most.
4. **Every section has a visual:** product screens, client logos, numbers, a diagram. No text-only pages.
5. **Footer:** one ink block with rounded top corners.

On phones, the main action is always within thumb reach: a sticky "Book a call" bar that Clara docks into.
