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
