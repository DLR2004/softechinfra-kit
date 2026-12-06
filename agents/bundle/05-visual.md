# Softechinfra kit: visual

The look: logo, colour, type, layout, components, motion, imagery, templates and video. Generated from the kit repository by tools/bundle.mjs; each section names its source file.

---

Source: design-system/README.md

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

---

Source: design-system/logo/README.md

# Logo

**"Turn"**, locked on 5 October 2026.

The mark is two quarter-circles, each a square with one soft corner, offset so together they turn into an S. The wordmark is Host Grotesk at weight 560, outlined, with the f and t sharing one crossbar. The mark is point-symmetric: turned half a revolution, it lands on itself, and every logo animation uses that.

Geometry: gap 0.18, offset 0.40, corner radius 0.06 (in units of the mark's width). The files are generated from one geometry. Never redraw or edit them by hand.

## Which file

| Use | File |
|---|---|
| Website header, documents, decks (light backgrounds) | `svg/softechinfra-logo.svg` |
| Dark backgrounds | `svg/softechinfra-logo-on-dark.svg` (mint mark, white name) or `svg/softechinfra-logo-white.svg` |
| One colour: print, stamps, embroidery, fax | `svg/softechinfra-logo-black.svg`, `svg/softechinfra-mark-black.svg` |
| Square spaces, signage, merchandise | `svg/softechinfra-logo-stacked.svg`, `svg/softechinfra-logo-stacked-on-dark.svg` |
| The mark alone (small spaces, avatars) | `svg/softechinfra-mark.svg`, `-white`, `-black` |
| The name alone (rare: when the mark is already nearby) | `svg/softechinfra-wordmark.svg` |
| Browser tab | `svg/favicon.svg`, `icons/favicon.ico` (16, 32, 48) |
| Phones and installed web apps | `icons/apple-touch-icon-180.png`, `icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-512.png` |
| Social profile picture | `../templates/social-avatar-1024.png` |
| Where SVG isn't accepted | `png/`: the logo from 32 to 1024 px tall in every colourway, the mark from 64 to 1024 px |

PNG names end in their height in pixels (`softechinfra-logo-512.png` is 512 px tall) and have transparent backgrounds.

## Colour

| Background | Mark | Name |
|---|---|---|
| Light (cream, white) | Evergreen `#0F7B55` | Ink `#121317` |
| Dark (ink) | Mint `#8FDDB5` | White |
| Photo or colour field (only when unavoidable) | White | White |
| One-colour print | Black | Black |

On the website the mark uses the primary colour variable (`--p`), so it follows the theme.

## Clear space and size

- **Clear space:** keep at least the height of one quarter-circle (about half the mark's height) empty on every side.
- **Minimum size:** the full logo at 18 px tall on screen and 8 mm in print. Smaller than that, use the mark alone.
- **The mark** works down to 16 px. The 16 and 32 px favicons use a small-size cut with a wider gap (`svg/favicon-small.svg`) so the quarters don't merge.

## Don't

- Recolour the two quarters differently, or use a gradient, gloss, shadow or outline.
- Change the gap, the offset or the proportions; stretch, squash or rotate the logo.
- Set "Softechinfra" in live text as a stand-in. The wordmark is outlined so the f–t join survives.
- Put the logo on a busy photo, or on a colour that isn't in the palette.
- Put the mark inside a circle or badge, except for the app icon, the social avatar and Clara's emblem, which are defined here.
- Add a tagline inside the lockup.

## In motion

All four motions come from the mark's own half-turn symmetry. They respect reduced motion, where the logo is simply shown.

| Motion | What happens | Where | Code |
|---|---|---|---|
| **Intro** | The two quarters turn into place (from −90° and 55% scale, a soft spring), then the name slides in | The header logo on first load | `.lk-intro` in `globals.css` |
| **Loader** | The quarters part a little, the mark turns 180° and they settle back together; loops every 1.8 s | Route loading (`LogoLoader.tsx`) | `.ll-*` in `globals.css` |
| **Thinking** | The mark turns 180° and lands on itself | Clara while she answers | `.clara-think` |
| **Signature** | In the footer: the quarters turn in, the letters rise one by one; every 7 s the mark turns and a ripple runs through the name; replays each time the footer comes into view | `footer/SignatureLockup.tsx`, `footer/styles.ts` | |

See [motion](../motion/motion.md) for timings and easing.

---

Source: design-system/color/color.md

# Colour

One accent on warm neutrals. The accent is **Evergreen** `#0F7B55`, the logo's colour. Everything else is cream, white, ink and greys with a slight warm bias.

The system follows Cartesia's approach (one hue in tints, flat surfaces, rails and rules) in our own deeper green, so we never look like a reseller of anyone else.

## Roles

| Role | Hex | Use |
|---|---|---|
| **Primary** | `#0F7B55` | Buttons, links, the logo mark, focus rings, selected states |
| Primary hover | `#0B6646` | Hover and pressed |
| Primary deep | `#0A4F37` | Text on primary soft |
| Primary soft | `#E3F2EA` | Tinted chips, success panels, icon tiles on hover |
| **Mint** (accent on dark) | `#8FDDB5` | The logo mark on ink, links and highlights in the footer |
| **Ink** | `#121317` | Headings and strong text; the dark band and the footer |
| Body | `#4A4D55` | Running text |
| Muted | `#6A6D74` | Secondary text, captions |
| Eyebrow | `#55585F` | Uppercase section labels |
| **Canvas** (cream) | `#F6F5F1` | The page background |
| Sand | `#EFEDE8` | Image wells, quiet fills |
| Surface | `#FFFFFF` | Cards, panels, menus, inputs |
| Line | `#E6E3DC` | Borders and dividers, as a 1 px ring |
| Line strong | `#CFCAC0` | Hover borders |
| Frame | `#ECE9E3` | The field behind product screenshots |
| Warning | `#B7791F` | Warnings (text on light: `#9A5B00`) |
| Error | `#C2412D` | Errors and invalid fields (text on light: `#B23A26`; on dark: `#F2A797`) |

Success uses primary. There is no separate "info" blue.

## Scales

**Evergreen:** 50 `#EEF8F2` · 100 `#E3F2EA` · 200 `#C3E6D3` · 300 `#8FDDB5` · 400 `#3FA77A` · **500 `#0F7B55`** · 700 `#0B6646` · 800 `#0A4F37` · 900 `#083B29` · 950 `#052619`

**Warm neutrals:** 50 `#FAF9F6` · 100 `#F3F1EC` · 200 `#E6E3DC` · 300 `#D3CFC6` · 400 `#A3A5AB` · 500 `#6A6D74` · 600 `#4A4D55` · 700 `#34363C` · 800 `#1F2025` · **900 `#121317`** · 950 `#0B0C0E`

## On dark (the ink band and the footer)

| Role | Value |
|---|---|
| Background | `#121317` |
| Headings | `#FFFFFF` |
| Body text | white at 65% |
| Muted text | white at 50% |
| Surfaces (tiles, inputs) | white at 4–7% |
| Lines | white at 10% |
| Accent | mint `#8FDDB5` |
| Partner and client logos | grey: monochrome, white at about 60% |

## Contrast (WCAG 2.1)

| Pair | Ratio | Passes |
|---|---|---|
| White on Evergreen (buttons) | 5.3 : 1 | AA |
| White on Evergreen hover | 7.0 : 1 | AAA |
| Evergreen on cream (links) | 4.8 : 1 | AA |
| Ink on cream | 17.0 : 1 | AAA |
| Body on cream | 7.7 : 1 | AAA |
| Muted on cream | 4.8 : 1 | AA |
| Eyebrow on cream | 6.5 : 1 | AA |
| Primary deep on primary soft | 8.3 : 1 | AAA |
| Mint on ink | 11.6 : 1 | AAA |
| White on ink | 18.6 : 1 | AAA |
| Error text on white | 6.0 : 1 | AA |

## Proportions

Roughly: canvas and white **80%**, ink and greys for type **15%**, Evergreen **5%** or less. If a page feels green, there's too much green.

## Rules

- **One accent.** Evergreen is for actions and the logo. Don't use it for large backgrounds, except buttons, the app icon and the social avatar.
- **No gradient washes**, purple-blue "AI" glows or pastel fields. A grainy single-hue gradient is allowed only inside a contained shape (a card, an illustration), never as a page background.
- **Industries don't get their own colours.** Industry is shown with words and icons.
- **Client logos** show in grey (monochrome) in logo walls and menus, and in colour on hover or inside their own case study.
- **One dark band per page** at most, plus the footer.

---

Source: design-system/typography/typography.md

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

---

Source: design-system/tokens/README.md

# Tokens

The values every design and every build uses. All three files come from one table, so they always agree.

| File | For |
|---|---|
| `tokens.json` | Design tools and token pipelines (W3C Design Tokens format: Tokens Studio for Figma, Style Dictionary) |
| `tokens.css` | Any website: `<link rel="stylesheet" href="tokens.css">`, then `var(--color-primary)`, `var(--radius-card)`, `var(--motion-ease-out)` |
| `tailwind.preset.js` | Tailwind projects: `presets: [require('./tailwind.preset.js')]`, then `bg-primary`, `text-ink`, `rounded-card`, `ease-out` |

The groups are colour (scales, roles, dark), font (families, weights), type (the scale), space, radius, shadow, motion, layout and breakpoints. What each one is for is in the guides: [colour](../color/color.md), [typography](../typography/typography.md), [layout](../layout/layout.md), [motion](../motion/motion.md).

The live site maps the same values into its Tailwind config (`tailwind.config.ts` in the site repo), where older colour names like `blue` and `gray` resolve to Evergreen and the warm neutrals.

---

Source: design-system/layout/layout.md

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

---

Source: design-system/components/components.md

# Components

Every component here is live on softechinfra.com, built in Next.js and Tailwind. File paths name where each one lives in the site's `src/` folder.

## Buttons

All buttons are pills.

| Variant | Look | Use |
|---|---|---|
| **Primary** | Evergreen fill, white text; hover `#0B6646` | The one main action in a section: "Book a call", "Plan your solution" |
| **Secondary** | White fill, ink text, 1 px line ring; hover ring `#CFCAC0` | The second action: "See our work" |
| **On dark, secondary** | White at 7%, white text, white-15% ring | The second action on ink |
| **On dark, light** | White fill, ink text | "Subscribe" in the footer |
| **Ghost** | Text only; sand fill on hover | Tertiary actions in menus |
| **Link** | Evergreen text, an arrow that nudges 3 px on hover | "All solutions →", "Read the case study →" |

| Size | Height | Padding | Text |
|---|---|---|---|
| Large (marketing) | 48 px | 24 px | 15 px medium |
| Default | 44 px | 20 px | 14 px medium |
| Small | 36 px | 16 px | 14 px medium |

- An icon sits 8 px from the label: an arrow → for moving on, ↗ for leaving the site.
- A button with a person ("Book a 30-minute call") puts a 32 px round photo at the start, with 8 px left padding.
- Focus: a 2 px Evergreen outline, 2 px away. Press: the button settles 1 px.
- Source: `components/ui/button.tsx`, `components/home/Home.tsx` (`btnPrimary`, `btnPlain`).

## Links

- **Inline:** Evergreen, underline on hover (offset 4 px).
- **Footer and menu links:** grey text that turns ink (or white on dark), with an underline that sweeps in from the left (`.sf-u`, 350 ms).
- **External links** open in a new tab, show ↗ and carry "(opens in a new tab)" for screen readers.

## Section header

Eyebrow (12 px uppercase) → H2 → optional lead, with an optional link on the right ("All solutions →"). Left-aligned. The heading block is at most 46 rem wide.
Source: `Head` in `components/home/Home.tsx`.

## Page header

Cream band, breadcrumb (Home icon › section › page), H1 (40 → 60 px) and lead. It sits on the same container as the header logo.
Source: `components/layout/Breadcrumb.tsx` (`PageHeader`).

## Cards

| Card | Anatomy |
|---|---|
| **Solution card** | Cream card, 28 px radius, 8 px padding; a 22 px-radius visual well (16:11) and a text column: title (20 px), line, optional "Powered by TalkCaptain", and "Learn more →" at the bottom. The whole card is one link (a stretched link, so the badge can be its own link). |
| **Engineering card** | Cream, 24 px radius, 20 px padding; a 44 px icon tile, a title and one line |
| **Project card** | A cover (see below), client name, industry · place, a one-line result |
| **Case study card (menu)** | Cream panel with a ring: client logo, tag (INSURANCE · INDIA), title, a big number with its label, a quote with its author, "Read the case study →" |
| **Partner tile** | Partner logo, ↗ in a 32 px circle, one line, the domain |
| **Generic card** | White, 20 px radius, 1 px line border (`components/ui/card.tsx`) |

Hover: the ring darkens to `#CFCAC0`, a soft shadow appears, and the card lifts 3 px. Arrows nudge right.

## Project cover

No case study ever shows a letter tile. In order of preference (`components/site/ProjectCover.tsx`, data in `covers.ts`):
1. **Device frame:** a real screenshot in a browser or phone frame on the frame colour `#ECE9E3`.
2. **Logo tile:** the client's logo centred on sand.
3. **Typographic cover:** the project name in Host Grotesk with a small Evergreen dot.

## Chips and badges

| Badge | Look |
|---|---|
| **Eyebrow pill** (hero) | White pill with a ring, a small Evergreen icon and 12 px text: "AI-first software and solutions" |
| **Tag** | Primary soft fill, primary deep text (`components/ui/badge.tsx`) |
| **Powered by TalkCaptain** | White pill, 11.5 px "Powered by" and TalkCaptain's logo; links to talkcaptain.com; a 44 px tap area (`components/site/PoweredBy.tsx`) |
| **Status** | Good: primary soft. Warning: amber soft. Error: red soft. Always with words, never colour alone. |

## Icon tile

A 36–44 px square (10–12 px radius) on cream or white with a 1 px ring, holding a Lucide icon in Evergreen at stroke 1.75.

## Navigation

- **Header** (`components/site/SiteHeader.tsx`): logo, then Solutions, Industries, Work, Products, About, Resources, then "Book a call" (primary). Sticky, 64 px.
- **Mega menus** (`components/site/nav/panels.tsx`): white panel, 24 px radius, menu shadow.
  - **Solutions:** two groups of items (icon tile, name, line), plus a featured story that rotates every 7 s (a case or a post, with a progress bar that pauses on hover).
  - **Industries:** each industry with its offering and one client result.
  - **Resources:** links plus three blog picks.
  - **The menu foot:** one trust line and "All …" links.
- **Phone menu** (`nav/PhoneMenu.tsx`): a full-screen cream sheet with an accordion per menu, a trust row of grey client logos, Email and WhatsApp buttons, and a sticky "Book a call".

## Footer

One ink block with 44 px top corners (`components/site/SiteFooter.tsx`), top to bottom:
1. **Invitation:** "Have a project in mind? Let’s plan it together." plus two actions.
2. **Who we are:** the signature line, three facts from the facts table and contact (email, WhatsApp, a 30-minute call).
3. **Navigation by intent:** Solutions, Industries, Work (each client with its result), Resources and Company.
4. **Technology partners** (grey logos) and the **newsletter**.

5. **The fine print:** © year, Privacy, Terms.
6. **The signature:** the full logo across the page, mint mark and cream name, animated (see motion).

## Forms

- **Inputs:** 48 px tall. One-line forms (the newsletter) use pill inputs; multi-line forms use 16 px radius. White fill (or white 6% on dark) with a 1 px ring; focus ring 2 px Evergreen (mint on dark).
- **Labels** sit above the field. Placeholder text is an example ("you@company.com"), never the label.
- **Errors** show in error red under the field, say what to fix, and move focus back to the field.
- **Success** replaces the form with a confirmation panel (primary soft) that receives focus.
- Every form has a hidden honeypot field for bots.

## Testimonials

`components/home/Reviews.tsx`: client tabs (logo, industry · place) with a progress rule, a large quote (28–32 px) with an Evergreen opening mark, the person (initials avatar, name, role, company), and a result card (the big number, what we built, "Read the case study").

## Trust row

Client logos in grey that run in a slow marquee, with one line above: "Trusted by teams across India, the UK, the Middle East, the US and Europe". Logos regain colour on hover.

## Stats

A big number (Host Grotesk 500, tight tracking) with a short muted label underneath, for example **2.5M+** farmer records. Only numbers from the fact list.

## Blog elements

The renderer (`app/blog/[slug]/BlogPostClient.tsx`) styles these blocks, defined in `globals.css`:
- `blog-pull-quote`: a large quote with an Evergreen rule.
- `blog-checklist`: ticked list items.
- `blog-steps`: numbered steps.
- `blog-feature-grid`: cards in a grid.
- `blog-table-wrap`: a scrollable table.
- `blog-code-block`: dark code with a language label.
- `blog-cta-box`: the closing call to action.

## Clara

`features/clara/`: a dark pill launcher ("Ask Clara · Solutions advisor") with her emblem, plus a nudge bubble that names the current page. Her panel holds the chat, a "Call Clara" voice button and "Powered by TalkCaptain". She only shows while her service is up.

## Cookie banner and back to top

A white card bottom-left with "Accept all", "Necessary only" and "Customize", which never covers Clara or the phone booking bar. A 44 px round back-to-top button, bottom-left.

---

Source: design-system/motion/motion.md

# Motion

Soft, short and human. Motion confirms what you did (hover, press, open) and adds a little life to the brand moments: the logo and the footer. It never hides content.

## Principles

1. **Nothing waits for an animation to be readable.** Content is visible in the HTML from the first paint. A reveal may start from a visible resting state, but never from `opacity: 0` waiting for JavaScript. (On 6 Oct 2026 this was measured: pages that faded in after their scripts showed their main content at about 17 s on a slow phone; pages that didn't showed it at about 1 s.)
2. **Small distances:** 3–14 px, opacity and transform only.
3. **Short:** 200–700 ms, ease-out. Loops are slow (7 s) and only on brand moments.
4. **Reduced motion is respected everywhere:** with `prefers-reduced-motion: reduce`, transitions and loops stop, and everything shows in its final state.
5. **One orchestrated moment per view** beats scattered effects.

## Tokens

| Token | Value | Use |
|---|---|---|
| `ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Almost everything |
| `ease-spring` | `cubic-bezier(0.2, 1.25, 0.35, 1)` | The logo's quarters settling into place |
| `ease-turn` | `cubic-bezier(0.65, 0, 0.35, 1)` | The mark's half turn |
| `fast` | 200 ms | Colour and ring changes, menus switching |
| `base` | 300 ms | Menus opening, arrows, underlines (350 ms) |
| `reveal` | 700 ms | Content rising into view (stagger 40–80 ms) |
| `logo-intro` | 1,000 ms | The quarters turning in |
| `logo-turn` | 1,800 ms | The loader's turn |
| `loop` | 7,000 ms | The featured story rotation; the footer logo's breath |

## Patterns

| Pattern | Spec |
|---|---|
| **Hover: card** | Ring darkens, soft shadow, lift 3 px (`translate: 0 -3px`), 300 ms |
| **Hover: pill button** | Colour change, 200 ms; press settles 1 px |
| **Hover: arrow** | → moves 3 px right; ↗ moves 2 px up and right |
| **Hover: link underline** | 1 px line sweeps in from the left, 350 ms |
| **Scroll reveal** | Fade and rise 12–14 px, 700 ms, staggered; replays each time it re-enters view in the footer |
| **Menu open** | Fade and drop from −6 px, 300 ms; switching menus swaps without the drop |
| **Featured story** | A progress bar fills over 7 s, then the next story fades up 6 px; pauses on hover or focus |
| **Logo intro** | Each quarter turns from −90° and 55% scale with the spring, 140 ms apart; the name follows |
| **Loader** | Quarters part 2 px, the mark turns 180°, they close; 1.8 s loop; only after 300 ms so fast loads never flash it |
| **Footer signature** | Quarters turn in, letters rise 9% one by one (45 ms apart); then every 7 s the mark turns 180° and a 4% ripple runs through the letters; a letter lifts 5% under the pointer |
| **Clara thinking** | The emblem's mark turns 180° (1.5 s) while she answers |

The reference code is in `src/app/globals.css` (section MOTION), `src/components/site/footer/styles.ts`, `src/components/site/LogoLoader.tsx` and `src/components/site/Motion.tsx`.

## As video

The footer signature is also rendered as video, for intros, reels and slides: `video/softechinfra-signature-dark.mp4` (as on the site) and `video/softechinfra-signature-light.mp4`, 1920 × 1080 at 60 fps, about 12 s (the entrance, a ripple, the half turn at about 7 s, a second ripple).

---

Source: design-system/icons-and-imagery/icons-and-imagery.md

# Icons and imagery

## Icons

- **Set:** [Lucide](https://lucide.dev), the same set the site uses (`lucide-react`).
- **Stroke 1.75** at 16–20 px, **2** at 14 px and below. Round caps and joins, as the set comes.
- **Colour:** Evergreen inside icon tiles, ink or muted grey inline with text, mint on dark.
- **Sizes:** 14 px in buttons and links, 16–17 px in menu tiles, 19–20 px in feature tiles.
- **Meaning before decoration:** use an icon only when it helps scanning (a solution type, an industry, a contact method). Never as a bullet ornament or in place of a word.
- No emoji in the interface.

| Concept | Lucide icon |
|---|---|
| AI agents for calls and chat | `Headset` |
| AI inside your product | `Sparkles` |
| Workflow automation | `Workflow` |
| Knowledge assistants | `BookOpenText` |
| New products and MVPs | `Rocket` |
| Web and mobile apps | `Smartphone` |
| Platforms and CRMs | `LayoutDashboard` |
| Blog | `Newspaper` |
| Free tools | `Wrench` |
| How we work | `Route` |
| Next, external | `ArrowRight`, `ArrowUpRight` |

## Imagery

**Real proof is the visual.** In order of preference:

1. **Product screens:** real screenshots of client and partner work, in a simple browser or phone frame, on the frame colour `#ECE9E3`. No mock data that pretends to be a client's.
2. **Client logos:** official files, grey in walls and menus (monochrome at about 60–70%), full colour on hover or inside the client's own case study.
3. **Numbers and diagrams:** a result as a big figure, a simple flow (problem → steps → result) drawn with the system's shapes.
4. **People:** real photos of the team (for example Vivek on "Book a 30-minute call"), cropped to a circle or a soft rectangle, never stock models.
5. **Brand shapes:** the Turn mark's quarter-circles, large and soft (primary soft on cream, mint at 14% on ink), cropped by the frame. Use these as the only decorative device.

**Avoid:**
- stock photos and AI-generated people;
- 3D blobs, glossy spheres, neon circuitry, robots;
- gradient washes, purple-blue glows, pastel fields behind sections;
- screenshots in the hero (we're a solutions company, not an app shop: the hero shows the solution, not a product UI);
- photos behind text.

## Share images

Every page should have a 1,200 × 630 share image. The default is `../templates/share-image.png`; make page-specific ones from `../templates/share-image.html` (logo top left, the page title in 68 px Host Grotesk, one line under it, the domain, and a large soft quarter-circle cropped at the right).

---

Source: design-system/templates/README.md

# Templates

| File | Size | Use |
|---|---|---|
| `share-image.png` | 1200 × 630 | The default image when a softechinfra.com link is shared (Open Graph, X, WhatsApp, Slack, LinkedIn posts) |
| `share-image.html` | 1200 × 630 | The source: change the title and line to make a page-specific share image |
| `linkedin-banner.png` | 1584 × 396 | Banner for **personal** LinkedIn profiles; the left side stays quiet for the profile picture |
| `linkedin-banner.html` | 1584 × 396 | The source |
| `linkedin-cover.html` | 1512 × 256 | The **company Page** cover (LinkedIn's Page size, Oct 2026); the bottom-left quarter stays empty for the Page logo. The 400 × 400 Page logo comes from `social-avatar.svg` |
| `social-avatar-1024.png` | 1024 × 1024 | Profile picture everywhere (LinkedIn, X, Google Business Profile, WhatsApp Business); platforms crop it to a circle |
| `social-avatar.svg` | vector | The source |
| `email-signature.html` | | A signature for Gmail and Outlook: open in a browser, select all, copy, paste into the signature settings |
| `email/softechinfra-email.html` | 600 wide | One-to-one emails (enquiry replies, proposals, follow-ups): a letter in a quiet branded frame with the signature built in |
| `email/preview.png` | | What the email template looks like |
| `video-background/softechinfra-call-dark.png`, `-light.png`, `-green.png` | 1920 × 1080 | Virtual backgrounds for Teams, Zoom and Google Meet |
| `video-background/softechinfra-call-*-mirrored.png` | 1920 × 1080 | The same, flipped left to right. Only for an app that shows other people your mirrored view (see Mirroring below) |
| `video-background/video-background.html` | 1920 × 1080 | The source |
| `logo-poster.png` | 2160 × 2700 (4:5) | A feed poster that shares the logo: the mark over its construction, "Two quarters, one turn.", the full logo. For LinkedIn, Instagram and WhatsApp |
| `logo-poster.html` | 1080 × 1350 | The source |

## Making a new share image

1. Open `share-image.html` in a text editor and change the `<h1>` (up to about 50 characters) and the line under it.
2. Open it in Chrome, set the window to 1200 × 630 (DevTools device toolbar), and take a screenshot.

## Writing an email with the template

1. **Copy the file.** Copy `email/softechinfra-email.html` and replace the `{{PLACEHOLDERS}}`. Keep only the blocks you need; each is marked in the file: paragraph, panel list, list and button.
2. **Write like a person.** Use short paragraphs and plain words, with no em dashes and no hype. Make one ask and say it once, with one button.
3. **Paste it into the mail app.** Open the file in Chrome, select all and copy, then paste into the Gmail or Outlook message. For a reply, use "Reply all".
4. **Test it first.** Send it to yourself and check it on a phone.

The colours, type sizes and logo rules are in the comment at the top of the file. Gmail shows Arial instead of Host Grotesk; Apple Mail shows Host Grotesk.

## Video-call backgrounds

Pick the one that suits your room: dark for most calls, light for bright rooms, green for brand-led sales calls.

- **Teams:** before or during a call, open Video effects (Background filters) → Add new → choose the PNG.
- **Zoom:** Settings → Background & Effects → Virtual Backgrounds → + → Add image.
- **Google Meet:** Apply visual effects → Backgrounds → + → upload.

**Layout:** the middle and lower half stay calm, because you sit there. The logo sits top left, inside a safe margin, because apps crop the edges in some layouts.

**Mirroring:** in your own preview the logo may look reversed, because apps mirror your self-view. Other people see it the right way round. In Teams you can switch off "Mirror my video". To check, join the call from your phone and look at your own tile there. Use a `-mirrored` file only if the logo reads backwards on the phone too.

---

Source: design-system/partners/README.md

# Technology partners

| Partner | File | Link |
|---|---|---|
| TalkCaptain | `talkcaptain.svg` (vector) | https://talkcaptain.com |
| TalkDrill | `talkdrill.png` (787 × 160, transparent) | https://talkdrill.com |

These are the partners' own logos, as they supply them. Rules:
- Show them together at the same visual weight, never larger than our logo.
- On light backgrounds use them in colour; on dark backgrounds show them in grey (CSS `filter: grayscale(1) invert(1); opacity: .62`), brightening on hover.
- "Powered by TalkCaptain" (a white pill, "Powered by" in 11.5 px muted text, then TalkCaptain's logo) marks AI agent offers, always links to talkcaptain.com, and opens in a new tab.
- Don't redraw, recolour or crop them, and don't call them "our own products" on Softechinfra.
- TalkCaptain's own brand rules live in the TalkCaptain repo (`brand/`).

---

Source: video/README.md

# Softechinfra video

Brand video made from HTML: each film or template is a web page with CSS animations, and `render.mjs` steps it frame by frame in Chrome and encodes it with ffmpeg. The motion is exact, the type is the real Host Grotesk, the logo is the official file, and anything can be re-rendered with new words in a minute.

Watch first: `renders/kit-film-16x9.mp4` (the kit in 37 seconds) and its phone cut, `renders/kit-film-9x16.mp4`.

## Quick start

You need Node 20 or later, Google Chrome and ffmpeg (`brew install ffmpeg` on a Mac).

```bash
cd video
npm install
node render.mjs kit-film                                    # renders/kit-film-16x9.mp4
node render.mjs kit-film --size 9x16                        # the phone cut
node render.mjs title-card --params params/title-card.json  # a template, with your words
node render.mjs title-card --preview                        # watch it play in a browser instead
```

## What's here

| Path | What |
|---|---|
| `render.mjs` | The renderer: serves the kit's folder, opens a composition in Chrome, steps every animation and pipes the frames to ffmpeg |
| `compositions/` | One HTML page per film or template, plus `brand.css` (tokens, type, safe areas, the motion vocabulary) and `kit.js` (params, size, the logo, the ready signal) |
| `params/` | Example params for each template, as JSON |
| `assets/` | The kit's sample screens at 2x and page 1 of the document templates, used by the film |
| `renders/` | Finished videos, posters, the README GIF and contact sheets |
| `tools/capture-screens.mjs` | Re-captures the product UI kit's screens (clinic in three accents, dispatch, school) |
| `tools/contact-sheet.mjs` | One frame every N seconds, tiled with its time, to check a render |
| `motion-for-video.md` | The rules: timing, easing, type sizes, safe areas, transitions, screens, sound |

The logo's footer signature, as video, lives with the brand: `../design-system/motion/video/softechinfra-signature-dark.mp4` and `-light.mp4` (1920 × 1080, 60 fps, about 12 s).

## Renders

| File | What | Size | Length |
|---|---|---|---|
| `kit-film-16x9.mp4` | The kit film: logo, brand, the accent switch, three sample screens, documents, words, end card | 1920 × 1080, 30 fps | 37.8 s |
| `kit-film-9x16.mp4` | The same film, laid out for Reels, Shorts and Stories | 1080 × 1920, 30 fps | 37.8 s |
| `kit-film-16x9-preview.gif` | A looping preview for READMEs (the accent switch) | 960 px wide | 7 s |
| `kit-film-16x9-poster.png` | A still for a video player's poster | 1920 × 1080 | |
| `title-card-16x9.mp4`, `title-card-9x16.mp4` | The title card with `params/title-card.json` | | 5 s |
| `lower-third-16x9.mp4` | The lower third with `params/lower-third.json`, on cream. For a transparent overlay, render it with `--alpha` (a 20 MB ProRes file, so it isn't kept in git) | | 6 s |
| `end-card-16x9.mp4` | The end card with a call to action | | 5 s |
| `caption-16x9.mp4` | Captions over a sample screen recording | | 10.3 s |

## Render options

```
node render.mjs <composition> [options]
  --size 16x9 | 9x16 | 1x1 | 4x5     1920×1080 (default), 1080×1920, 1080×1080, 1080×1350
  --params '{"title":"…"}'           params as JSON, or a path to a .json file
  --out path.mp4                     default renders/<composition>-<size>.mp4
  --fps 30 | 60                      30 by default; 60 for slow, smooth logo moments
  --dpr 2                            render at double size and scale down (softer edges, twice the time)
  --poster [seconds]                 also save one frame as PNG (default: the middle)
  --gif [--gif-from s --gif-len s]   also save a looping GIF under 4 MB, at most 960 px wide
  --alpha                            transparent background, saved as ProRes 4444 .mov (for overlays)
  --preview                          serve the kit and print a URL to watch the composition live
```

The output is H.264 in an `.mp4` (yuv420p, BT.709, fast start), which plays everywhere: LinkedIn, YouTube, Instagram, WhatsApp, slides and browsers. A 37-second 1080p film renders in about 1.5 minutes.

## Templates

Pass any of these in `--params` (JSON). Every template also takes `duration` in seconds.

| Template | Params | Default |
|---|---|---|
| `title-card` | `kicker`, `title`, `sub` (optional), `theme` (`light` or `dark`) | 5 s, light |
| `lower-third` | `name`, `role`, `theme` (`light` white panel or `dark` ink panel), `backdrop` (an image path, preview only) | 6 s; in at 0.4 s, out over the last 0.45 s |
| `end-card` | `line`, `url`, `cta` (optional, for example "Book a call"), `theme` (`dark` or `light`), `turn` (the mark's half turn; needs 5 s or more) | 5 s, dark, with the turn |
| `caption` | `cues` (`[{ "start": 0.4, "end": 3.4, "text": "…" }]`), `position` (`bottom` or `top`), `style` (`dark` or `light`), `backdrop` | the last cue plus 0.5 s |

For overlays that go on footage in an editor (Premiere, DaVinci Resolve, Final Cut, CapCut), render the lower third or captions with `--alpha` and leave `backdrop` empty.

## Making a new composition

1. Copy the template that's closest, rename it, and keep `<link rel="stylesheet" href="brand.css">`.
2. Build the whole page inside `setup(defaults, async ({ params, size, logo, root }) => { … })` from `kit.js`. The renderer collects the page's animations once, after setup, so nothing may be added later.
3. Set the length on the page: `<html data-duration="8">`, or `root.dataset.duration = …` inside setup.
4. Animate only with CSS animations or the Web Animations API: no `requestAnimationFrame` loops, timers or `<video>` elements, since the renderer controls time by stepping animations.
5. Time things with the classes in `brand.css` and three variables: `--s` (the scene's start, in seconds), `--d` (a stagger, in ms) and `--e` (the scene's end). Entrances (`.rise`, `.fade`, `.settle`) hold their first frame until their time, so nothing flashes early.
6. Lay it out for each size you need with `html[data-size="9x16"] …` rules, inside the safe areas in `brand.css`.
7. Get the logo with `await logo({ theme })`: the official SVG, split so the quarters can turn in and the mark can make its half turn.
8. Render it, run `node tools/contact-sheet.mjs renders/<file>.mp4 2`, look at every frame, and fix what's off. Then check it against `motion-for-video.md`.

## Platform sizes

| Where | Size | Notes |
|---|---|---|
| LinkedIn feed | 16:9, 1:1 or 4:5 | 4:5 fills most of a phone screen; burn captions in, as most people watch muted |
| LinkedIn Page or website hero | 16:9 | Keep it under 60 s; give the player a poster frame (`--poster`) |
| Instagram Reels, YouTube Shorts, Stories | 9:16 | Keep words out of the bottom 400 px and the top 240 px (`brand.css` does) |
| YouTube | 16:9 | Upload the `.mp4` as it is |
| Slides and email | 16:9, or the GIF | Slides play the `.mp4`; email clients only show GIFs |

## Refreshing the film

The film's screens and document pages are copies in `assets/`. When the product UI kit or the document templates change:

```bash
cd ../product-ui-kit && npm run build && npx next start --port 3398   # in one terminal
node tools/capture-screens.mjs                                         # in video/
pdftoppm -f 1 -l 1 -r 150 -png ../design-system/documents/examples/letter-template.pdf assets/documents/letter
node render.mjs kit-film && node render.mjs kit-film --size 9x16
```

(`pdftoppm` writes `letter-1.png`; rename it to `letter.png`. The proposal's cover is page 1, and `proposal-page.png` is page 2.)

---

Source: video/motion-for-video.md

# Motion for video

How Softechinfra moves on video: product films, social clips, title cards, overlays and screen recordings. It extends the web motion rules in `../design-system/motion/motion.md` (same easings, same restraint) to frames that play once, at 1080p, often on a phone with the sound off.

## Principles

1. **One idea per scene.** A scene says one thing: a headline, and one visual that proves it. If a scene needs two sentences of explanation, it's two scenes.
2. **Type carries the film.** No voiceover and no music by default, so every scene must read on mute. Big type, short lines, real words.
3. **Soft and short.** Elements rise a little and settle. Nothing spins, bounces, zooms or flashes. The one exception is the logo's own motion.
4. **Show the real thing.** Real kit screens, real templates, real lines from the voice guide. No mock dashboards, stock footage, illustrations or icons doing the talking.
5. **Honest on screen.** Made-up data is labelled Sample in the frame, as it is in the demos (see "Screens" below).

## Timing

| What | Time |
|---|---|
| A scene | 4 to 7 s. Reading time: about 0.3 s a word on screen, plus 1.5 s to look at the visual |
| An entrance (rise or fade) | 600 to 900 ms |
| A stagger between elements in a scene | 80 to 150 ms; a visual starts 200 to 350 ms after its headline |
| A scene leaving | 450 ms, fading and rising 10 px; the next scene starts as it ends |
| The logo turning in | the quarters at 150 and 300 ms (850 ms each, spring), the name at 620 ms (600 ms) |
| The mark's half turn | 1.5 s, turn easing; once, near the end of an end card |
| A state change on a screen (an accent switch) | a 500 ms crossfade, with a pointer press 150 ms before it |
| The first and last frames | 0.2 to 0.4 s of empty canvas before the first entrance; at least 1.5 s of hold at the end |

## Easing

| Token | Curve | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Almost everything: entrances, exits, crossfades, pointer moves |
| `--ease-spring` | `cubic-bezier(0.2, 1.25, 0.35, 1)` | The logo's quarters settling; nothing else on video |
| `--ease-turn` | `cubic-bezier(0.65, 0, 0.35, 1)` | The mark's half turn |

Never `linear` (except a progress bar filling), never `ease-in` on an entrance, never an elastic or bouncing curve.

## Distance and scale

- Rises: 10 to 24 px at 1080p. Pages and screens may settle from 24 px with a scale of 0.985.
- No zoom punches, no camera shakes, no parallax layers, no 3D tilts or flips.
- A screen can be cropped to the part that matters, but it never pans or zooms during a scene.

## Type at 1080p

Host Grotesk only: 500 for headlines, figures and labels, 400 for text, never 700. Sentence case. Kickers are the one uppercase style (letter-spaced 0.1em, Evergreen on cream, mint on ink).

| Style | 16:9 | 9:16 | 1:1 and 4:5 |
|---|---|---|---|
| Display (title cards) | 112 px | 104 px | 92 px |
| Headline (scene headlines) | 72 to 84 px | 80 to 84 px | 68 px |
| Lead (one supporting line) | 42 to 46 px | 44 px | 38 px |
| Label (names, values) | 30 px | 32 px | 28 px |
| Kicker | 26 px | 28 px | 24 px |
| Captions | 46 px | 50 px | 42 px |

The smallest text on any frame is 26 px at 1080p: on a phone held upright, that's about the size of body text. A headline is 12 words at most.

## Safe areas

Keep every word, logo and label inside these margins (`brand.css` sets them per size as `--safe-x`, `--safe-top`, `--safe-bottom`):

| Size | Sides | Top | Bottom | Why |
|---|---|---|---|---|
| 16:9 (1920 × 1080) | 120 px | 96 px | 96 px | Players' controls and rounded corners |
| 9:16 (1080 × 1920) | 80 px | 240 px | 400 px | Reels and Shorts put the account name, caption and buttons over the bottom and right |
| 1:1 (1080 × 1080) | 88 px | 88 px | 96 px | Feed crops and the play button |
| 4:5 (1080 × 1350) | 88 px | 88 px | 96 px | Feed crops |

## Colour

- Cream `#F6F5F1` canvas, ink `#121317` type, Evergreen `#0F7B55` as the only accent.
- One dark scene at most, usually the end card: ink, with the mint `#8FDDB5` mark and white type.
- No gradients, glows, light leaks, particle fields, grain or colour washes.

## Transitions

| Allowed | Not allowed |
|---|---|
| A cut | Wipes, slides and swooshes |
| A scene fading and rising out, the next rising in | Spins (other than the mark's half turn), flips, cubes |
| A crossfade between two states of the same screen | Zoom blur, glitch, RGB split, film burns |
| The ink end card fading in over the last scene | Text typed letter by letter, words flying in one at a time |

## Screens

- **Use the kit's own screens,** captured at 2x (`tools/capture-screens.mjs`), in a frame with a 20 px radius, a 1.5 px line ring and a soft shadow. A phone screen sits in an ink bezel with a 52 px radius.
- **Label made-up data in the frame:** the `.sample` chip ("Sample data"), placed where it hides nothing that matters (here, the bottom right). The screens' own Sample labels stay visible.
- **Real client data** never appears without the client's written yes, and then it carries a "Their data" label with its source and date.
- **Never show a client's product** in a Softechinfra film without their yes, and never present a sample as a client's.

## Words on screen

Follow the writing rules (`../writing/` and `../design-system/brand/voice-and-copy.md`): plain, specific, British English, no em dashes, no hype, only sourced numbers. Captions: two lines at most, 42 characters a line, on for at least 1.5 s.

## Sound

The kit's videos have no sound. If a piece needs it:
- **Music:** only a track we hold a licence for; note the licence in the description.
- **Voice:** a real person who agreed to it. No cloned or synthetic voice of a real person.
- **Speech:** caption every word, burned in or as an `.srt` file.

## Accessibility

- No more than three flashes a second, anywhere.
- Text against its background is at least 4.5:1 (the palette above passes).
- Every film reads with the sound off; spoken words are always captioned.

## Before you export

- [ ] Every scene says one thing, and reads on mute.
- [ ] No text smaller than 26 px at 1080p; nothing outside the safe area (check the contact sheet).
- [ ] Made-up data is labelled; no client names, prices or unsourced numbers.
- [ ] The logo is the official file, uncoloured and unstretched; the end card has the logo and softechinfra.com.
- [ ] `node tools/contact-sheet.mjs <render>` looked at, frame by frame.
