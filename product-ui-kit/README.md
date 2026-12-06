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

