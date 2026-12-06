# Softechinfra kit: product-ui

The product UI kit for screens inside product demos, and every part's props. Generated from the kit repository by tools/bundle.mjs; each section names its source file.

---

Source: product-ui-kit/README.md

# Softech product UI kit

Version 1.1, 6 December 2026. The inside of Softechinfra's product demos: a compact app look, 15 app parts, the documentation pages and the honest-demo pieces, built from the Softechinfra brand for any industry.

**Open `index.html`** for the visual guide (it works from disk). For the clickable version and the four samples, run the playground (below).

## Brand system or this kit?

| Making | Use |
|---|---|
| softechinfra.com, a landing page, a proposal, letter, PDF, deck, email or social image | The **brand system**: `../design-system/` (skill `softechinfra-design-system`) |
| A product demo's cover page or sign-in page | The **brand system** (it's the outside of the product) |
| Any screen inside a product demo or prototype: dashboard, list, record, form, settings, the demo bar, controls, tours, an AI assistant | **This kit** (skill `softechinfra-product-ui`) |
| The product's own help centre, user guide, API reference or release notes, inside a demo | **This kit**: the documentation pages (`kit/docs/`) |
| A client's own product or website | Neither. It keeps the client's brand. |

The brand system is airy, made for telling a story: cream, 28 px cards, 46 to 60 px headings. This kit is compact, made for doing a job: cool neutrals, 14 px text, 16 px cards, tabular figures. Both share Host Grotesk, ink `#121317`, the Turn mark and the brand's easing.

## Start a demo in five steps

1. **Copy** `kit/` into the demo (e.g. `src/kit/`). It needs React 19, Tailwind 4 and `lucide-react`. Next.js 15 or 16 is the usual host; nothing in the kit imports a router.
2. **Theme.** In `globals.css`:
   ```css
   @import "tailwindcss";
   @import "./kit/theme.css";
   /* only if the demo sells things: */
   @import "./kit/addons/retail.css";
   ```
   The fonts load from `kit/fonts/`.
3. **Frame.** Wrap the demo in `<DemoFrame product="Softech Clinic" client="Harbour Clinic" internal accent="#1D5FD1" tours={…} jumps={…}>`. It brings the demo bar, the demo controls, the accent, toasts and tours. Pass `internal={false}` for the copy a client explores alone.
4. **Build** screens from `AppShell`, `PageHeader`, `Card`, `StatTile`, `Table` and `Sheet`, and docs pages from `DocsShell` and `Prose`. Start from the nearest sample in `samples/`.
5. **Label and check.** `Sample` on every made-up figure and record, `Demo mode` on every simulated action, `Their data` (with a date) on real data. Then 390, 768 and 1440 px, keyboard only, and the client colour's contrast in Demo controls.

## What's inside

| Path | What |
|---|---|
| `kit/` | **The copy-in source.** `theme.css` (Tailwind 4), `tokens.css` and `tokens.json` (generated), `fonts/`, `addons/`, `lib/` (accent, demo state, toasts, tours), `ui/` (15 app parts), `docs/` (the documentation pages' parts), `demo/` (the honest-demo pieces), `index.ts` (imports from one place) |
| `samples/` | Four working samples with made-up data: `clinic/` (front desk), `logistics/` (dispatch), `school/` (class register), `docs/` (the clinic's help centre) |
| `docs/parts.md` | Every part's props and when to use it |
| `index.html` | The visual guide, a static snapshot of the playground's guide page |
| `app/`, `package.json` | The playground: a small Next.js 16 app that runs the guide and the samples |
| `assets/` | `screens/` (the guide's covers), `shots/` (review screenshots at 390, 768, 1440) |

## Tokens and the accent

- **The accent is a setting.** One hex in; `lib/accent.ts` works out hover, deep, soft, tint, the text on the accent (white or ink, by contrast) and the accent text for links and the focus ring (darkened until it reads at 4.5:1). Evergreen `#0F7B55` is the default; Ocean, Violet, Teal and Graphite are quick presets, and any client hex works. `applyAccent(hex)` sets the page, `applyAccent(hex, el)` one region.
- **Neutrals:** canvas `#F4F5F7`, surface `#FFFFFF`, sand `#ECEEF1`, line `#E4E6EA`, line-strong `#CFD3DA`, ink `#121317`, body `#3D424B`, muted `#61666F`, inverse `#0B0C0E`.
- **Status, fixed and never the accent:** success `#13804B`, warning `#B45309`, error `#C9302C`, info `#2459C6`, each with a soft fill and an ink for text on it.
- **Add-ons:** industry colours live in `kit/addons/`. v1 has `retail.css` (deal, rating). Add one file per industry when a demo needs it.
- **Type:** Host Grotesk. `text-micro` 11, `caption` 12, `small` 13, `ui` 14 (the default), `read` 15, `lead` 17, `title` 20, `heading` 24, `display` 30. 400 text, 500 labels, 600 titles and figures, never 700.
- **Shape:** `rounded-field` and `rounded-tile` 12, `rounded-card` 16, `rounded-sheet` 20, pills for buttons and chips. `shadow-card`, `shadow-lift`, `shadow-float`.
- **Motion:** `ease-out`, `ease-spring`, `ease-turn` from the brand; 120 / 200 / 320 / 420 ms. Reduced motion all but stops it.

## The parts

| Part | File | For |
|---|---|---|
| AppShell, TopBarButton | `ui/AppShell.tsx` | The frame: sidebar (light or ink) from 1024 px, menu drawer and optional bottom tabs below |
| PageHeader | `ui/PageHeader.tsx` | Eyebrow, title, one line, the one main action |
| Button, ButtonLink | `ui/Button.tsx` | Primary, secondary, ghost, inverse, danger; sm, md, lg; icon-only; loading |
| Badge, Chip, StatusDot, Avatar | `ui/Badge.tsx` | States, filter chips with counts, initials for people |
| Segmented, Tabs | `ui/Segmented.tsx` | A few exclusive options; sections of a page |
| Card, IconTile | `ui/Card.tsx` | The one card anatomy: title, chip, body, next action |
| StatTile, Delta, Sparkline, Roll | `ui/StatTile.tsx` | One figure, its comparison named, its shape |
| Table | `ui/Table.tsx` | Sortable; rows open records; rows instead of sideways scroll on phones; loading and empty built in |
| Sheet, SheetLayout | `ui/Sheet.tsx` | Native-dialog drawer, bottom sheet or centred dialog |
| Toaster, toast() | `ui/Toast.tsx`, `lib/toast.ts` | Short confirmations, with Undo and a Demo mode tag |
| Field, Input, SearchInput, Select, Textarea, Checkbox, Switch | `ui/Field.tsx` | Labelled fields with hints and fixable errors |
| Timeline, Progress | `ui/Timeline.tsx` | History and plans; a route or a form's progress |
| EmptyState | `ui/EmptyState.tsx` | What would be here, why, and the one thing to do |
| Skeleton, SkeletonText, Spinner | `ui/Skeleton.tsx` | Loading in the shape of what's coming |

**Documentation pages** (`kit/docs/`):

| Part | File | For |
|---|---|---|
| DocsShell | `docs/DocsShell.tsx` | The frame: top bar with search, page list (a drawer below 1024 px), a reading column of about 68 characters, "On this page" with scroll-spy from 1280 px (collapsible above the page below it) |
| Breadcrumbs, PrevNext, Feedback | `docs/DocsNav.tsx` | Where the page sits, the pages either side, "Was this page helpful?" (a demo toast unless wired) |
| DocSearch, openDocSearch() | `docs/DocSearch.tsx` | ⌘ K or Ctrl K search over the page list: arrow keys, Enter, an empty state |
| Prose, Heading, DocsHeader | `docs/Prose.tsx` | Long-form type for hand-written or Markdown pages; headings with anchor links; the page's title block |
| Callout | `docs/Callout.tsx` | Note, tip, warning, danger, in the fixed status tones |
| Steps, Step | `docs/Steps.tsx` | A numbered procedure, with what the reader should see after a step |
| CodeBlock, CopyButton, Kbd | `docs/CodeBlock.tsx`, `docs/CopyButton.tsx`, `docs/Kbd.tsx` | Code with a copy button and highlighted lines; keys to press |
| Figure | `docs/Figure.tsx` | A screenshot in a browser or phone frame, with a caption, numbered markers and a legend |
| Endpoint, ParamTable | `docs/Endpoint.tsx` | An API method and path; parameters as a table, rows on phones |
| ChangelogEntry | `docs/ChangelogEntry.tsx` | One release: version, date, what was added, changed, fixed and removed |

**Honest demo** (`kit/demo/`): `DemoFrame` (all of it in one), `ConceptBar` ("Demo by Softechinfra, configured for <client>"), `DemoControls` (accent, sample layers, jump to state, reset, the ` key), `TourGuide`, `TourCard` and `TourList` (spotlight tours a client can take alone), `AssistantPanel` (the AI assistant's shell; scripted replies are labelled "Sample reply"), and the labels `SampleTag`, `DemoTag`, `TheirDataTag`, `SampleNote`. Props for everything: `docs/parts.md`.

## Documentation pages

A help centre, user guide or API reference for the product inside a demo uses the same tokens as its screens, so the docs and the app look like one product. `samples/docs/` is the clinic sample's help centre: a getting-started page with an annotated screenshot, a how-to with steps and a keyboard table, an API reference and release notes, with search, scroll-spy and feedback.

- **One page, one job.** A getting-started page, a how-to (steps), a reference (endpoints and parameters) or release notes. Don't mix them on one page.
- **Write pages by hand in JSX, or render Markdown into `<Prose>`**: it styles headings, paragraphs, lists, tables, quotes and code. Use `<Heading>` (or give h2 and h3 ids) so "On this page" lists them.
- **Screenshots come from the demo itself**, in a `Figure` with `sample` while the data is made up. Use `example.com` addresses, never a real client's domain.
- **A sample API says so** at the top of the page. Mark made-up responses with `sample` on the `CodeBlock`.
- **Feedback is a demo** until it's wired: the thanks says Demo mode.
- Brand documents (proposals, PDFs, A4 guides) are the brand system's job, not this kit's.

## The honest-demo rules

1. A demo says what it is on every screen: the demo bar names Softechinfra and the client.
2. Three labels, at the point of use: **Sample** (made-up data), **Demo mode** (a simulated action), **Their data** (real client data, with where and when it came from). A figure with no label claims to be real.
3. Presenter tools (role switch, demo controls) only for our own people. A client exploring alone gets the label only.
4. No mode sticks: demo state lives in the browser tab, and "Reset the demo" clears it.
5. An AI assistant's scripted replies say so. Wire a real assistant by making `reply` call it, and drop the label for its real answers.

## Taste rules

- One primary button per view. Status colours only for real states.
- Tap targets on phones: 44 px for buttons and rows, 40 px for small buttons, chips and segmented controls. The exceptions are the presenter buttons in the 40 px demo bar (our people only) and the blocks in a dense schedule, whose records are also in a full-size list.
- Never invent a client's logo: their name in plain type, or their own file when they've given it. Our Turn mark stands alone, with no tile or badge behind it.
- No mascots, stock photos or gradient washes: screens get their visual from data (a timeline, an attendance grid, sparklines, progress).
- A client's data, names, colours and copy stay in that client's folder, never in this kit.

## Notes for people using the kit
- **Softech Clinic, Softech Dispatch and Softech School** are placeholder names for the samples, not products we sell. Name each demo for what it is.
- **Statuses use the status tones** (success, warning, error, info, neutral), never the accent: a client's red must not look like an error. Demo controls warn when a client colour sits close to a status colour.
- **The token and screenshot scripts** aren't part of the kit. To change a value, edit `kit/tokens.css` by hand and keep text at 4.5:1 and lines at 3:1.

## The playground

In `product-ui-kit/`:
- `npm install`, then `npm run dev` (port 3310). Production: `npm run build && npm start` (port 3311). `npm run typecheck`.
- Routes: `/` (the guide), `/clinic`, `/logistics`, `/school`, `/docs` (the help centre).

---

Source: product-ui-kit/docs/parts.md

# Parts: props and use

Everything imports from `kit/index.ts` (`import { Button } from "@/kit"`) or its own file. Parts marked *client* use state or effects and carry `"use client"`.

## App parts (`kit/ui/`)

### AppShell *client*
The frame. Sidebar from 1024 px; below it a menu drawer and/or bottom tabs.
- `product`, `workspace?` (the line under it, e.g. "Harbour Clinic"), `logo?` (replaces our Turn mark; a client's own file only)
- `nav: { group?, items: { id, label, icon, href?, badge?, tour? }[] }[]`, `current`, `onNavigate?(id)`: use `href`s for real routes or `onNavigate` for in-page switching
- `tabs?: string[]`: up to 5 nav ids as phone bottom tabs (the menu button hides when tabs cover every item)
- `tone?: "light" | "ink"`: ink for operator workspaces
- `title?` (top bar left), `actions?` (top bar right; use `TopBarButton`, `Avatar`), `sidebarFooter?` (usually `<SampleNote>`)
- `width?: "wide" | "default" | "narrow"`: wide for dense tables, narrow for phone-first screens
- `TopBarButton { icon, label, count?, onClick? }`

### PageHeader
`eyebrow?`, `title`, `chip?` (a `SampleTag`), `line?`, `actions?` (the one primary action, maybe one secondary).

### Button, ButtonLink
`variant: "primary" | "secondary" | "ghost" | "inverse" | "danger"`, `size: "sm" | "md" | "lg"` (40 / 44 / 48 px on phones, 32 / 40 / 48 px from 640 px), `icon?`, `trailing?`, `loading?`, `full?`, `label?` (required when icon-only). `ButtonLink` takes `href`. `buttonClass()` gives the classes for anything else. One primary per view.

### Badge, StatusDot, Chip, Avatar
- `Badge { tone: "neutral" | "accent" | "success" | "warning" | "error" | "info" | "inverse", dot?, icon?, size? }`: states only.
- `StatusDot { tone, live?, label? }`: `live` pulses.
- `Chip { selected?, count?, icon? }`: filters; `aria-pressed` is set.
- `Avatar { name, size? }`: a person's initials. Never a company logo.

### Segmented, Tabs *client*
`{ value, options: { value, label, count? }[], onChange, label }`. `Segmented` also `size? sm | md | lg`, `tone? ink | accent`, `full?`. Arrow keys move between options.

### Card, IconTile
`Card { title?, sub?, chip?, right?, action?: { label, href? | onClick? }, footer?, interactive?, padded? }`. Set `padded={false}` for a table or list that runs edge to edge. `IconTile { icon, tone?, size? }` for headers, lists and empty states.

### StatTile, Delta, Sparkline, FluidSparkline, Roll *client*
- `StatTile { label, value: number | string, format?, from?, unit?, delta?, trend?: number[], trendTone?, chip?, note?, onClick?, selected? }`. A made-up figure always gets `chip={<SampleTag />}`.
- `Delta { value, kind?: "rel" | "pts" | "abs", good?: "up" | "down", baseline? }`: always name the baseline ("vs last week").
- `Roll` rolls a number from its previous value, never from zero for show.

### Table *client*
`{ rows, columns, rowKey, onRowClick?, rowLabel?, selectedKey?, loading?, empty?, caption?, defaultSort? }`.
Column: `{ key, header, cell(row), sortValue?, align?: "left" | "right", width?, hideOnTablet?, phone?: "primary" | "secondary" | "aside" | "hidden" }`. Below 768 px each row becomes a line: `primary` leads, `secondary` under it, `aside` on the right.

### Sheet, SheetLayout *client*
`Sheet { open, onClose, side?: "right" | "center", width?, title, description?, chip?, footer?, children }`. A bottom sheet on phones. Uses the native `<dialog>`, so focus, Escape and the page behind are handled. `SheetLayout` is the inside, for previews.

### Toaster, toast() *client*
Put `<Toaster />` once (DemoFrame does). `toast(text, { tone?: "success" | "info" | "error", demo?: true, action?: { label, onClick } })`. A simulated action passes `demo: true`. Close an open Sheet before calling it: the sheet sits above the page, toasts included.

### Field, Input, SearchInput, Select, Textarea, Checkbox, Switch *client*
`Field { label, hint?, error?, required?, optional? }` wraps one control and wires the label, hint and error. Errors say how to fix it. `Input { leading?, trailing? }`. `Checkbox { label, hint? }`. `Switch { checked, onChange, label, hint? }`. Controls are 44 px on phones, 40 px above.

### Timeline, Progress
`Timeline { items: { title, meta?, time?, state: "done" | "current" | "upcoming" | "problem" }[] }`. `Progress { value 0 to 1, tone?, label }`.

### EmptyState
`{ icon?, title, line?, action?, compact?, tone? }`: what would be here, why it's empty, the one thing to do.

### Skeleton, SkeletonText, Spinner
Skeletons in the shape of what's coming; `Spinner` for buttons and inline waits.

## Documentation pages (`kit/docs/`)

For a demo product's help centre, user guide, API reference and release notes. `samples/docs/` uses every one.

### DocsShell *client*
The frame for a set of docs pages.
- `product`, `section?` ("Help centre", "API reference"), `logo?` (a client's own file only), `homeHref?`
- `nav: { group?, pages: { slug, title, href?, badge?, excerpt?, keywords? }[] }[]`, `current` (a slug), `onNavigate?(slug)`: `href`s for real links, `onNavigate` for a router, or both (a plain click goes to the router)
- `actions?`: the right of the top bar ("Back to the app")
- `breadcrumbs?: DocsLink[] | false`, `prev?`, `next?: DocsLink | false`: filled in from `nav` when left out (section › group; the pages either side)
- `toc?: "auto" | { id, title, level: 2 | 3 }[] | false`: "auto" lists the page's h2 and h3 headings that have ids (`data-toc-title` gives a shorter title, `data-toc="false"` leaves one out)
- `search?` (default on; searches `nav`'s titles, groups, excerpts and keywords), `searchPlaceholder?`
- `feedback?: boolean | ReactNode` (default `<Feedback />`), `updated?` ("6 Dec 2026"), `sidebarFooter?` (usually `<SampleNote>`)
- Layout: page list from 1024 px, a drawer below; the reading column is about 68 characters at the `read` size; "On this page" with scroll-spy from 1280 px, a collapsible list above the page below it. Put `<Toaster />` on the page (DemoFrame does).

### Breadcrumbs, PrevNext, Feedback *client*
- `DocsLink = { label, href?, onClick? }`.
- `Breadcrumbs { items: DocsLink[] }`: the last item is the current page.
- `PrevNext { prev?, next? }`: two cards; either can be left out.
- `Feedback { question?, demo? = true, onAnswer?(helpful, note?) }`: Yes, or No and "What were you looking for?". With `demo` the thanks carries the Demo mode tag and nothing is sent.

### DocSearch, openDocSearch() *client*
`{ items: { id, title, group?, excerpt?, keywords?, href? }[], onSelect(item), placeholder? }`. A field-like button (an icon on phones) and a dialog. Opens with ⌘ K, Ctrl K, or / when nobody is typing; arrow keys move, Enter opens, Escape closes; titles that start with the query rank first. `openDocSearch()` opens it from a tour or demo controls. For a large help centre, pass your own search's results as `items`.

### Prose, Heading, DocsHeader
- `Prose { children }`: styles its direct children (h1 to h4, p, ul, ol, table, blockquote, hr, img, pre) at the `read` size, and spaces the docs parts between them. Links are underlined in the accent's text shade; inline `code` gets a light wash.
- `Heading { level? 2 | 3 | 4, id?, toc?, children }`: an id from the text unless given, and an anchor link that shows on hover and keyboard focus.
- `DocsHeader { eyebrow?, title, lead?, meta?, chip? }`: the page's title, one line on what it's for, and meta ("3 min read"). Put `<SampleTag />` in `chip` on a made-up page.
- `slugify(text)`, `textOf(node)`: the helpers behind the ids.

### Callout
`{ tone?: "note" | "tip" | "warning" | "danger", title?, children }`. Note: worth knowing. Tip: a quicker way. Warning: something can go wrong. Danger: something can't be undone. Status tones, never the accent. A few per page at most.

### Steps, Step
`<Steps><Step title result?>body</Step></Steps>`. One action per step, in the order they're done; `result` says what the reader sees when it worked. Numbers come from CSS.

### CodeBlock, CopyButton, Kbd
- `CodeBlock { code, lang?, filename?, highlight?: "2-4,7" | number[], lineNumbers?, sample?, caption? }`: ink block, copy button, highlighted lines; long lines scroll inside. `sample` shows the Sample label on made-up values.
- `CopyButton { text, label?, done?, dark? }` and `copyText(text, done?)`: copy with a toast, and a plain message when the browser refuses.
- `Kbd { children }` or `Kbd { keys: ["Shift", "Tab"], sep? }` (`sep=""` for ⌘K).

### Figure
`{ src, alt, caption?, frame?: "browser" | "phone" | "none", url?, sample?, markers?: { x, y, label }[], width?, height? }`. Markers sit at x and y in % of the image, numbered, with a legend under the caption. `url` is an example.com address, never a client's domain.

### Endpoint, ParamTable
- `Endpoint { method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE", path, base? }`: path parameters (`{id}` or `:id`) in the accent; a copy button; the base hides on phones.
- `ParamTable { params: { name, type, required?, description, default? }[], title? }`: a table from 768 px, rows below. Required and Optional are written, not coloured.

### ChangelogEntry
`{ version, date, title, summary?, changes: { added?, changed?, fixed?, removed?: ReactNode[] }, sample?, id? }`. Newest first. The title is an h2 with an id (`v2-4`), so versions appear under "On this page". Write changes in the reader's words.

## Honest-demo pieces (`kit/demo/`)

### DemoFrame *client*
All of the honest-demo frame in one: `{ product, client, note?, href?, internal?, accent?, presets?, roles?, role?, onRole?, toggles?, jumps?, onReset?, tours?, pathname?, navigate?, children }`. Keeps the accent for the tab; "Reset the demo" clears every kit store and calls `onReset`.

### ConceptBar *client*
`{ product, client, note?, href?, internal?, roles?, role?, onRole?, controls?, preview? }`. Always on screen. `internal` shows the role switch and controls (our own people only).

### DemoControls, DemoControlsPanel *client*
`{ accent, onAccent, presets?, toggles?: { id, label, note?, on, onChange }[], jumps?: { title, items: { label, icon, onSelect }[] }[], onReset, extra? }`. The ` key opens it. It shows the client colour's contrast.

### TourGuide, TourCard, TourList *client*
Tours: `{ id, title, line, minutes, steps: { path?, target?, title, body, prepare? }[] }`. Mark targets with `data-tour="name"`. `startTour(id)`, `endTour()`. `TourGuide { tours, pathname?, navigate? }` (DemoFrame includes it). `TourList { tours, icons?, navigate?, pathname? }` for a Guides page. Don't point a step inside a sheet: the sheet sits above the tour.

### AssistantPanel *client*
`{ name?, line?, intro?, examples?: { icon, title, prompt }[], reply(text) => { text, chips? } | Promise, sample?, available?, poweredBy?, footnote?, launcher?: { label, line?, compact? } }`. `compact` makes the launcher icon-only on phones, for screens with controls along the right edge. `openAssistant(ask?)` opens it from anywhere. `available={false}` shows the honest "not switched on here" note. `sample` (on by default) labels each reply "Sample reply, scripted for this demo".

### SampleTag, DemoTag, TheirDataTag, SampleNote
The three labels, plus a quiet sentence for the bottom of a panel. `TheirDataTag { source }` always says where and when.

### TurnMark
Our mark in the current colour. Alone: no tile, badge or circle behind it.

## Helpers (`kit/lib/`)
- `accent.ts`: `applyAccent(hex, el?)`, `deriveAccent(hex)`, `contrast(a, b)`, `accentReport(hex)`, `ACCENT_PRESETS`.
- `demo-state.ts`: `createDemoState(key, initial)` gives `{ use(select?), get, set, reset }`, kept in the tab (sessionStorage); `resetDemo()` resets every store. Selectors must return a primitive or a stored object, never a new one.
- `tours.ts`, `toast.ts`, `cn.ts`.
