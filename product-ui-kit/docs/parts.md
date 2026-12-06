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
