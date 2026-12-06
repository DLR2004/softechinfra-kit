"use client";
// The visual guide: every token and part, live, in the kit's own look. `npm run build-guide` (tools/product-ui-kit)
// snapshots this page into index.html, so the guide and the code can't drift apart. Elements marked data-live-only
// are dropped from the snapshot; data-static-href replaces a link's target there.
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight, Bell, BookOpen, Briefcase, CalendarDays, Check, ClipboardCheck, Download, FileText, Inbox, LayoutGrid,
  MessageSquare, Plus, Search, Settings, Star, Stethoscope, Truck, Users,
} from "lucide-react";
import {
  ACCENT_PRESETS, AssistantPanel, Avatar, Badge, Button, Card, Checkbox, Chip, ConceptBar, contrast, DemoControlsPanel,
  DemoTag, deriveAccent, EmptyState, Field, IconTile, Input, PageHeader, Progress, SampleNote, SampleTag, SearchInput,
  Segmented, Select, Sheet, SheetLayout, Skeleton, SkeletonText, Spinner, StatTile, Switch, Table, Tabs, Textarea,
  TheirDataTag, Timeline, ToastView, Toaster, TourCard, TourGuide, TourList, TurnMark, applyAccent, toast, type Column,
  Breadcrumbs, Callout, ChangelogEntry, CodeBlock, DocSearch, Endpoint, Feedback, Figure, Heading, Kbd, ParamTable,
  PrevNext, Prose, Step, Steps,
} from "@kit/index";
import { CLINIC_TOURS } from "@samples/clinic/ClinicDemo";
import { DISPATCH_TOURS } from "@samples/logistics/DispatchDemo";
import { REGISTER_TOURS } from "@samples/school/RegisterDemo";
import { HELP_TOURS } from "@samples/docs/HelpCentre";
import { usePathname, useRouter } from "next/navigation";

const VERSION = "1.1";
const DATE = "6 December 2026";
const TOURS = [...CLINIC_TOURS, ...DISPATCH_TOURS, ...REGISTER_TOURS, ...HELP_TOURS];

const SECTIONS = [
  ["which", "Brand or kit"],
  ["accent", "Accent"],
  ["colour", "Colour"],
  ["type", "Type"],
  ["shape", "Shape and motion"],
  ["parts", "Parts"],
  ["docs", "Documentation"],
  ["honest", "Honest demo"],
  ["screens", "Sample screens"],
  ["use", "Using it"],
  ["rules", "Rules"],
] as const;

export function Guide() {
  const [accent, setAccent] = useState(ACCENT_PRESETS[0]!.hex);
  const [draft, setDraft] = useState(accent);
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    applyAccent(accent);
    setDraft(accent);
  }, [accent]);
  const shades = deriveAccent(accent);

  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-8">
          <span className="flex items-center gap-2.5">
            <TurnMark size={22} className="text-accent" />
            <span className="text-read font-semibold tracking-[-0.01em] text-ink">Softech product UI kit</span>
          </span>
          <span className="num text-caption text-muted">v{VERSION} · {DATE}</span>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 pb-24 pt-10 sm:px-8 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-14">
        <nav aria-label="Sections" className="sticky top-8 hidden self-start lg:grid lg:gap-1">
          {SECTIONS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="rounded-[8px] px-2 py-1 text-small text-muted hover:bg-sand hover:text-ink">{label}</a>
          ))}
        </nav>

        <main className="grid min-w-0 gap-20">
          {/* Intro and the accent switch */}
          <section className="grid gap-6">
            <div>
              <p className="text-caption font-medium uppercase tracking-[0.1em] text-accent-text">Softechinfra · product UI kit</p>
              <h1 className="mt-3 max-w-[18ch] text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[56px]">The inside of our product demos</h1>
              <p className="mt-4 max-w-[62ch] text-lead text-body">
                A compact app look, fifteen app parts, the documentation pages and the honest-demo pieces, built from the Softechinfra brand for any industry. The brand system dresses the outside: the website, proposals, a demo's cover. This kit is everything after you click in, the product's help centre included.
              </p>
            </div>
            <Card title="Try a client's colour" sub="The accent is a setting. Everything on this page follows it." data-accent-switch>
              <div className="flex flex-wrap items-center gap-2">
                {ACCENT_PRESETS.map((p) => (
                  <button key={p.id} type="button" data-accent-hex={p.hex} onClick={() => setAccent(p.hex)} aria-pressed={p.hex === accent} className="flex min-h-10 items-center gap-2 rounded-full py-1 pl-1.5 pr-3 text-small ring-1 ring-line hover:ring-line-strong aria-pressed:ring-2 aria-pressed:ring-ink sm:min-h-0 sm:pl-1">
                    <span className="size-6 rounded-full" style={{ background: p.hex }} />
                    {p.label}
                  </button>
                ))}
                <form className="flex items-center gap-2" onSubmit={(e) => (e.preventDefault(), /^#?[0-9a-f]{6}$/i.test(draft) && setAccent(draft.startsWith("#") ? draft : `#${draft}`))} data-accent-form>
                  <label htmlFor="accent-hex" className="sr-only">Any colour, as a hex code</label>
                  <input id="accent-hex" value={draft} onChange={(e) => setDraft(e.target.value)} spellCheck={false} className="num h-10 w-[116px] rounded-full sm:h-9 bg-surface px-3.5 text-small uppercase text-ink ring-1 ring-line-strong/70 outline-none focus:ring-2 focus:ring-accent-text" />
                  <Button size="sm" variant="inverse" type="submit">Use</Button>
                </form>
              </div>
            </Card>
          </section>

          <Section id="which" eyebrow="1" title="Brand system or product kit" line="Two systems, one family. Pick by where the screen lives.">
            <div className="grid gap-4 md:grid-cols-2">
              <Card title="Softechinfra brand system" sub="design-system/ · skill softechinfra-design-system">
                <ul className="grid gap-2 text-ui text-body">
                  {["softechinfra.com and landing pages", "Proposals, letters, one-pagers, PDFs", "Decks, social images, emails", "A product demo's cover and its sign-in page"].map((x) => <li key={x} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accent-text" aria-hidden />{x}</li>)}
                </ul>
                <p className="mt-4 text-small text-muted">Airy: cream, 28 px cards, 46 to 60 px headings. Made for telling a story.</p>
              </Card>
              <Card title="Softech product UI kit" sub="product-ui-kit/ · skill softechinfra-product-ui" className="ring-2 ring-accent">
                <ul className="grid gap-2 text-ui text-body">
                  {["Every screen inside a product demo", "Dashboards, lists, records, forms, settings", "The product's help centre, guides and API docs", "The demo bar, controls, tours, the assistant", "Any industry, in our colour or the client's"].map((x) => <li key={x} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accent-text" aria-hidden />{x}</li>)}
                </ul>
                <p className="mt-4 text-small text-muted">Compact: cool neutrals, 14 px text, 16 px cards, tabular figures. Made for doing a job.</p>
              </Card>
            </div>
            <p className="text-small text-muted">Both use Host Grotesk, ink #121317, the Turn mark and the brand's easing. Neither styles a client's own product or website: those keep their brand.</p>
          </Section>

          <Section id="accent" eyebrow="2" title="Accent" line="One hex in. The kit works out the rest, and chooses text colours by contrast, so a pale client colour can't break a label or the focus ring.">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
              {([
                ["accent", "Accent", "Buttons, selection, lines"],
                ["hover", "Hover", "Pressed and hover"],
                ["deep", "Deep", "Text on soft fills"],
                ["soft", "Soft", "Tiles, chips, selection"],
                ["tint", "Tint", "Selected rows"],
                ["on", "On accent", "Text on the accent"],
                ["text", "Accent text", "Links, focus ring"],
              ] as const).map(([k, label, use]) => (
                <div key={k} className="overflow-hidden rounded-tile bg-surface ring-1 ring-line">
                  <div className="h-16" style={{ background: `var(--sx-${k === "accent" ? "accent" : k === "on" ? "on-accent" : `accent-${k}`})` }} />
                  <div className="p-3">
                    <p className="text-small font-medium text-ink">{label}</p>
                    <p className="num text-caption text-muted" data-shade={k}>{shades[k]}</p>
                    <p className="mt-1 text-caption text-muted">{use}</p>
                  </div>
                </div>
              ))}
            </div>
            <Card padded>
              <p className="text-ui text-body">
                Now: button text <b className="num font-semibold text-ink" data-ratio="on">{contrast(shades.on, shades.accent).toFixed(1)}:1</b> · accent text on the canvas <b className="num font-semibold text-ink" data-ratio="text">{contrast(shades.text, "#F4F5F7").toFixed(1)}:1</b>. Both must be 4.5:1 or more; the kit darkens the text shades until they are.
              </p>
              <pre className="mt-4 overflow-x-auto rounded-tile bg-inverse p-4 font-mono text-caption leading-relaxed text-white/85">{`import { applyAccent } from "@/kit";
applyAccent("#1D5FD1");             // the whole page
applyAccent("#1D5FD1", panelEl);    // one region only
// Or in a demo: <DemoFrame accent="#1D5FD1" …>, and the presenter can change it live`}</pre>
            </Card>
          </Section>

          <Section id="colour" eyebrow="3" title="Colour" line="A cool, quiet frame so the client's colour and the data lead. Status colours are fixed: a red accent must never make success red.">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
              {[
                ["canvas", "#F4F5F7", "App background"], ["surface", "#FFFFFF", "Cards, sheets"], ["sand", "#ECEEF1", "Wells, hover"], ["line", "#E4E6EA", "1 px rings"], ["line-strong", "#CFD3DA", "Hover rings"],
                ["muted", "#61666F", "Secondary text"], ["body", "#3D424B", "Body text"], ["ink", "#121317", "Headings, figures"], ["inverse", "#0B0C0E", "Demo bar, ink sidebar"],
              ].map(([k, hex, use]) => (
                <div key={k} className="overflow-hidden rounded-tile bg-surface ring-1 ring-line">
                  <div className="h-14 border-b border-line" style={{ background: `var(--sx-${k})` }} />
                  <div className="p-3">
                    <p className="text-small font-medium text-ink">{k}</p>
                    <p className="num text-caption text-muted">{hex} · {use}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {([
                ["success", "Success", "Done, paid, here, on time"],
                ["warning", "Warning", "Late, low, needs a look"],
                ["error", "Error", "Failed, missing, overdue"],
                ["info", "Info", "In progress, new, a note"],
              ] as const).map(([k, label, use]) => (
                <div key={k} className="rounded-tile bg-surface p-4 ring-1 ring-line">
                  <div className="flex items-center gap-2">
                    <span className="size-8 rounded-full" style={{ background: `var(--sx-${k})` }} />
                    <span className="size-8 rounded-full ring-1 ring-line" style={{ background: `var(--sx-${k}-soft)` }} />
                    <Badge tone={k} dot className="ml-auto">{label}</Badge>
                  </div>
                  <p className="mt-3 text-caption text-muted">{use}</p>
                </div>
              ))}
            </div>
            <Card title="Industry add-ons" sub="kit/addons/: imported only by the demos that need them">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-deal px-2.5 py-0.5 text-caption font-semibold text-white">20% off</span>
                <span className="rounded-full bg-deal-soft px-2.5 py-0.5 text-caption font-medium text-deal-ink">Deal</span>
                <span className="flex gap-0.5" role="img" aria-label="Rating colour">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={16} className="fill-rating text-rating" aria-hidden />)}</span>
                <span className="text-small text-muted">Retail: deal and rating. Add one file per industry when a demo needs a colour the core shouldn't carry.</span>
              </div>
            </Card>
          </Section>

          <Section id="type" eyebrow="4" title="Type" line="Host Grotesk, compact for app screens. 400 for text, 500 for labels, 600 for titles and figures, never 700. Figures are tabular.">
            <div className="divide-y divide-line overflow-hidden rounded-card bg-surface ring-1 ring-line">
              {([
                ["display", "30 / 600", "Page titles, big figures"],
                ["heading", "24 / 600", "Page titles on phones"],
                ["title", "20 / 600", "Sheet and section titles"],
                ["lead", "17 / 400", "Intro lines"],
                ["read", "15 / 400", "Reading text, phone inputs"],
                ["ui", "14 / 400", "The default for app text"],
                ["small", "13 / 400", "Secondary text, chips"],
                ["caption", "12 / 400", "Captions, table headers"],
                ["micro", "11 / 500", "Tags and counts"],
              ] as const).map(([k, spec, use]) => (
                <div key={k} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[150px_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                  <span className="font-mono text-caption text-muted">text-{k} · {spec}</span>
                  <span className={`text-${k} min-w-0 truncate ${["display", "heading", "title"].includes(k) ? "font-semibold" : ""} text-ink`}>{use}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section id="shape" eyebrow="5" title="Shape and motion" line="Pills for buttons and chips; 12 px fields and tiles, 16 px cards, 20 px sheets. 1 px rings, light shadows only when something lifts. Motion is short, from the brand's easing, and never holds content back.">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <div className="grid h-28 place-items-center rounded-field bg-surface text-small text-muted ring-1 ring-line">field · 12</div>
              <div className="grid h-28 place-items-center rounded-card bg-surface text-small text-muted shadow-card ring-1 ring-line">card · 16</div>
              <div className="grid h-28 place-items-center rounded-card bg-surface text-small text-muted shadow-lift ring-1 ring-line">shadow-lift</div>
              <div className="grid h-28 place-items-center rounded-sheet bg-surface text-small text-muted shadow-float">sheet · 20 · float</div>
            </div>
            <div className="grid gap-2 rounded-card bg-surface p-5 ring-1 ring-line">
              {([["ease-out", "cubic-bezier(0.22, 1, 0.36, 1)", "Most things: sheets, reveals, hovers"], ["ease-spring", "cubic-bezier(0.2, 1.25, 0.35, 1)", "Small confirmations: a count bump"], ["ease-turn", "cubic-bezier(0.65, 0, 0.35, 1)", "The Turn mark only"]] as const).map(([k, v, use]) => (
                <div key={k} className="group grid gap-1 py-1.5 sm:grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:gap-6">
                  <span className="font-mono text-caption text-ink">{k}</span>
                  <span className="relative h-2 rounded-full bg-sand"><span className={`absolute left-0 top-1/2 size-4 -translate-y-1/2 rounded-full bg-accent transition-[left] duration-700 ${k} group-hover:left-[calc(100%-16px)]`} /></span>
                  <span className="text-caption text-muted">{use} <span className="font-mono">{v}</span></span>
                </div>
              ))}
              <p className="text-caption text-muted">Hover a row to see it. Durations: 120 ms press, 200 ms hover, 320 ms reveal, 420 ms sheets. With reduced motion, it all but stops.</p>
            </div>
          </Section>

          <Section id="parts" eyebrow="6" title="Parts" line="Fifteen parts, each in kit/ui/. Every one works with a keyboard, reads out properly and keeps 44 px targets on phones.">
            <Parts />
          </Section>

          <Section id="docs" eyebrow="7" title="Documentation pages" line="A help centre, a guide or an API reference for the product inside a demo, from the same tokens: a docs frame with search and an on-this-page list, long-form type, callouts, steps, code, annotated screenshots, endpoints and release notes. Each part is in kit/docs/.">
            <DocsParts />
          </Section>

          <Section id="honest" eyebrow="8" title="Honest demo" line="A demo says what it is, on every screen. Three labels at the point of use, a bar that names us and the client, controls only our people see, tours a client can take alone, and an assistant whose scripted replies say so.">
            <div className="grid gap-3 sm:grid-cols-3">
              <Card title={<SampleTag />} sub="Made-up data">Names, numbers, records and AI replies written for the demo. Beside the thing it covers.</Card>
              <Card title={<DemoTag />} sub="A simulated action">"Sent", "booked", "paid" that didn't happen. On the toast or result.</Card>
              <Card title={<TheirDataTag source="From their public catalogue, read 2 Dec 2026" />} sub="The client's real data">Always with where it came from and when.</Card>
            </div>
            <Card title="The demo bar" sub="ConceptBar: on every screen. Our people also get the role switch and demo controls; a client alone sees the label." padded={false}>
              <div className="overflow-hidden rounded-b-card">
                <ConceptBar preview product="Softech Clinic" client="a sample clinic" note="patients and figures are samples" internal roles={[{ id: "desk", label: "Front desk" }, { id: "doctor", label: "Doctor" }]} role="desk" controls={<span className="flex h-7 items-center rounded-full bg-white/10 px-2.5 text-caption font-medium">Demo controls</span>} />
              </div>
            </Card>
            <div className="grid items-start gap-4 lg:grid-cols-2">
              <Card title="Demo controls" sub="Accent, sample layers, jump to any state, reset. The ` key opens them." padded={false}>
                <div className="mx-auto my-5 max-h-[560px] w-[min(400px,calc(100%-32px))] overflow-hidden rounded-sheet shadow-float ring-1 ring-line">
                  <DemoControlsPanel
                    accent={accent}
                    onAccent={setAccent}
                    toggles={[{ id: "l", label: "Show the loading state", note: "Skeletons while the list loads", on: false, onChange: () => toast("A switch in a live demo", { tone: "info" }) }]}
                    jumps={[{ title: "Front desk", items: [{ label: "A patient's record", icon: Users, onSelect: () => toast("Opens that state in a live demo", { tone: "info" }) }, { label: "An empty screen", icon: FileText, onSelect: () => toast("Opens that state in a live demo", { tone: "info" }) }] }]}
                    onReset={() => toast("Reset clears the demo's tab", { tone: "info" })}
                  />
                </div>
              </Card>
              <div className="grid gap-4">
                <Card title="Guided tour" sub="Spotlights one thing per step; the page stays usable underneath." padded={false}>
                  <div className="p-5">
                    <TourCard tourTitle="Run the front desk" n={1} total={4} title="Who's where" body="Each clinician's morning as a timeline, with now marked. Gaps show where a walk-in could fit." onBack={() => {}} onNext={() => {}} />
                  </div>
                </Card>
                <Card title="AI assistant" sub="A sheet on phones, a floating panel on desktop. Replies here are scripted and labelled." footer={<span className="text-small text-muted" data-live-only>Try it: the launcher is at the bottom right of this page.</span>}>
                  <div className="grid gap-2">
                    <p className="ml-auto max-w-[85%] rounded-[18px] rounded-br-[6px] bg-accent px-4 py-2.5 text-ui text-on-accent">Who has been waiting longest?</p>
                    <div className="max-w-[90%]">
                      <p className="rounded-[18px] rounded-bl-[6px] bg-canvas px-4 py-3 text-ui text-ink ring-1 ring-line">Hiro Tanaka: 12 minutes, for Nurse Lim. Fatima Ali has waited 5 minutes for Dr Rao.</p>
                      <p className="mt-1 pl-1 text-micro text-muted">Sample reply, scripted for this demo</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
            <div data-live-only>
              <h3 className="mb-3 text-title font-semibold text-ink">Tours a client can take alone</h3>
              <TourList tours={TOURS} icons={{ clinic: Stethoscope, dispatch: Truck, register: ClipboardCheck, help: BookOpen }} navigate={(p) => router.push(p)} pathname={pathname} />
            </div>
          </Section>

          <Section id="screens" eyebrow="9" title="Sample screens" line="Three industries and a help centre, each stressing different parts, all with plainly made-up data. Open one and use it: it's a working demo.">
            <div className="grid gap-4 md:grid-cols-2">
              {([
                ["clinic", "Clinic front desk", "Desktop first, form and sheet heavy: today's appointments, a who's-where timeline, check-in, booking, an assistant that drafts reminders.", Stethoscope],
                ["logistics", "Courier dispatch", "A dense table that becomes rows on phones: exceptions first, filter chips, stat tiles, a shipment drawer with its timeline.", Truck],
                ["school", "Class register", "Phone first: bottom tabs, 44 px marks, a sticky progress bar, an attendance grid, a late-reason sheet.", ClipboardCheck],
                ["docs", "Clinic help centre", "The clinic's docs: a getting-started page with an annotated screenshot, a how-to, an API reference and release notes, with search.", BookOpen],
              ] as const).map(([id, title, line, Icon]) => (
                <a key={id} href={`/${id}`} data-static-href={`assets/screens/${id}-1440.png`} className="group flex flex-col overflow-hidden rounded-card bg-surface shadow-card ring-1 ring-line transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lift">
                  <span className="relative block aspect-[16/10] overflow-hidden border-b border-line bg-sand">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/screens/${id}-1440.png`} data-static-src={`assets/screens/${id}-1440.png`} alt={`${title}, desktop`} className="absolute inset-0 size-full object-cover object-top" loading="lazy" />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="flex items-center gap-2.5"><IconTile icon={<Icon size={17} />} size={34} /><span className="text-read font-semibold text-ink">{title}</span></span>
                    <span className="mt-2 text-small text-body">{line}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-small font-medium text-accent-text">Open it <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden /></span>
                  </span>
                </a>
              ))}
            </div>
            <SampleNote>Every person, business, time and figure on these screens is made up, and labelled Sample where it shows. They are not clients, and the help centre's API doesn't exist.</SampleNote>
          </Section>

          <Section id="use" eyebrow="10" title="Using it" line="Copy-in source, not a package: demos are one-off and built fast, so you own the files.">
            <ol className="grid gap-3">
              {([
                ["Copy", "Copy kit/ into the demo, e.g. src/kit/. Add lucide-react. Next.js 15+ or any React 19 app with Tailwind 4."],
                ["Theme", "In globals.css: @import \"tailwindcss\"; then @import \"./kit/theme.css\"; (and an add-on if the demo needs one). Fonts load from kit/fonts."],
                ["Frame", "Wrap the demo in <DemoFrame product client internal tours jumps>. It brings the bar, controls, accent, toasts and tours."],
                ["Build", "Screens from AppShell, PageHeader, Card, StatTile, Table and Sheet. Start from the nearest sample in samples/."],
                ["Label", "Sample on every made-up figure and record, Demo mode on every simulated action, Their data with a date on real data."],
                ["Check", "390, 768 and 1440 px, keyboard only, and the contrast of the client's colour in Demo controls."],
              ] as const).map(([k, v], i) => (
                <li key={k} className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 rounded-tile bg-surface p-4 ring-1 ring-line">
                  <span className="num flex size-8 items-center justify-center rounded-full bg-accent-soft text-small font-semibold text-accent-deep">{i + 1}</span>
                  <span><b className="font-semibold text-ink">{k}.</b> <span className="text-body">{v}</span></span>
                </li>
              ))}
            </ol>
            <pre className="overflow-x-auto rounded-card bg-inverse p-5 font-mono text-caption leading-relaxed text-white/85">{`"use client";
import { AppShell, DemoFrame, PageHeader, StatTile, SampleTag } from "@/kit";

export default function Demo() {
  return (
    <DemoFrame product="Softech Clinic" client="Harbour Clinic" internal accent="#1D5FD1">
      <AppShell product="Softech Clinic" workspace="Harbour Clinic" nav={NAV} current="today">
        <PageHeader title="Today" chip={<SampleTag />} />
        <StatTile label="Booked" value={32} chip={<SampleTag />} />
      </AppShell>
    </DemoFrame>
  );
}`}</pre>
          </Section>

          <Section id="rules" eyebrow="11" title="Rules" line="The ones that are easy to break in a hurry.">
            <ul className="grid gap-2 sm:grid-cols-2">
              {[
                "Every made-up number, name and record carries Sample. A bare figure claims to be real.",
                "Never invent a client's logo. Show their name in plain type, or their own file when they've given it.",
                "Our Turn mark stands alone: no tile, badge or circle behind it, never redrawn.",
                "One primary button per view. Status colours only for real states, never decoration.",
                "No mascots, no stock photos, no gradient washes. Screens get their visual from the data.",
                "Client data, names, colours and copy stay in that client's folder. Never in the kit.",
                "Prices and figures follow the facts rules: sourced, or labelled Sample.",
                "Check 390, 768 and 1440 px before showing anyone.",
              ].map((r) => <li key={r} className="flex gap-2.5 rounded-tile bg-surface p-4 text-ui text-body ring-1 ring-line"><Check size={16} className="mt-0.5 shrink-0 text-accent-text" aria-hidden />{r}</li>)}
            </ul>
          </Section>
        </main>
      </div>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-6 text-caption text-muted sm:px-8">
          <span className="flex items-center gap-2"><TurnMark size={14} className="text-ink" /> Softechinfra · product UI kit v{VERSION}</span>
          <span>Masters in product-ui-kit/ · skill softechinfra-product-ui</span>
        </div>
      </footer>

      <div data-live-only>
        <Toaster />
        <TourGuide tours={TOURS} pathname={pathname} navigate={(p) => router.push(p)} />
        <AssistantPanel
          name="Kit assistant"
          line="Sample replies"
          intro="A demo of the assistant shell. Ask anything; the replies are scripted."
          launcher={{ label: "Try the assistant", line: "Scripted sample replies" }}
          examples={[
            { icon: LayoutGrid, title: "What's in the kit?", prompt: "What's in the kit?" },
            { icon: Briefcase, title: "Which industries?", prompt: "Which industries does it suit?" },
          ]}
          reply={(q) =>
            /industr/i.test(q)
              ? { text: "Any with screens to run: clinics, couriers, schools, shops, service desks. Add a colour add-on only when an industry needs one." }
              : { text: "Fifteen app parts, the documentation pages, the honest-demo pieces (bar, controls, tours, this assistant), tokens with a settable accent, and four samples.", chips: ["Which industries does it suit?"] }
          }
        />
      </div>
    </div>
  );
}

function Section({ id, eyebrow, title, line, children }: { id: string; eyebrow: string; title: string; line?: string; children: ReactNode }) {
  return (
    <section id={id} className="grid scroll-mt-8 gap-5">
      <div>
        <p className="num text-caption font-medium text-muted">{eyebrow.padStart(2, "0")}</p>
        <h2 className="mt-1 text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[36px]">{title}</h2>
        {line && <p className="mt-2 max-w-[68ch] text-read text-body">{line}</p>}
      </div>
      {children}
    </section>
  );
}

function Demo({ title, file, children, className }: { title: string; file: string; children: ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 overflow-hidden rounded-card bg-surface ring-1 ring-line ${className ?? ""}`}>
      <div className="flex items-baseline justify-between gap-3 border-b border-line px-5 py-3">
        <h3 className="text-ui font-semibold text-ink">{title}</h3>
        <span className="truncate font-mono text-caption text-muted">{file}</span>
      </div>
      <div className="min-w-0 bg-canvas p-5">{children}</div>
    </div>
  );
}

type Row = { ref: string; who: string; topic: string; due: string; status: "Open" | "Waiting" | "Done" | "Overdue" };
const ROWS: Row[] = [
  { ref: "R-1042", who: "Ana Pereira", topic: "Change of address", due: "Today", status: "Overdue" },
  { ref: "R-1043", who: "Kofi Mensah", topic: "Copy of an invoice", due: "Tomorrow", status: "Open" },
  { ref: "R-1044", who: "Leila Haddad", topic: "Cancel a booking", due: "Wed", status: "Waiting" },
  { ref: "R-1045", who: "Tom Becker", topic: "New account", due: "Thu", status: "Done" },
];
const ROW_TONE = { Open: "accent", Waiting: "info", Done: "success", Overdue: "error" } as const;

function Parts() {
  const [seg, setSeg] = useState("week");
  const [tab, setTab] = useState("all");
  const [chips, setChips] = useState<string[]>(["open"]);
  const [on, setOn] = useState(true);
  const [sheet, setSheet] = useState(false);
  const [loading, setLoading] = useState(false);
  const cols: Column<Row>[] = [
    { key: "ref", header: "Ref", width: "96px", sortValue: (r) => r.ref, phone: "secondary", cell: (r) => <span className="num font-medium text-ink">{r.ref}</span> },
    { key: "who", header: "From", sortValue: (r) => r.who, phone: "primary", cell: (r) => <span className="flex items-center gap-2"><Avatar name={r.who} size={26} /><span className="font-medium text-ink">{r.who}</span></span> },
    { key: "topic", header: "About", phone: "secondary", cell: (r) => <span className="text-body">{r.topic}</span> },
    { key: "due", header: "Due", phone: "hidden", cell: (r) => <span className="text-body">{r.due}</span> },
    { key: "status", header: "Status", phone: "aside", cell: (r) => <Badge tone={ROW_TONE[r.status]} dot>{r.status}</Badge> },
  ];
  return (
    <div className="grid gap-4">
      <Demo title="App shell and page header" file="ui/AppShell.tsx · ui/PageHeader.tsx">
        <div className="overflow-hidden rounded-tile bg-canvas ring-1 ring-line">
          <div className="grid min-h-[260px] grid-cols-1 sm:grid-cols-[180px_minmax(0,1fr)]">
            <aside className="hidden border-r border-line bg-surface p-3 sm:block">
              <p className="flex items-center gap-2 px-1.5 pb-3 text-small font-semibold text-ink"><TurnMark size={16} className="text-accent" /> Softech Desk</p>
              {[[LayoutGrid, "Today", true], [Inbox, "Requests", false], [Users, "People", false], [Settings, "Settings", false]].map(([I, l, a]) => {
                const Icon = I as typeof LayoutGrid;
                return <p key={l as string} className={`flex h-8 items-center gap-2 rounded-[8px] px-2 text-small ${a ? "bg-accent-soft font-medium text-accent-deep" : "text-body"}`}><Icon size={15} aria-hidden />{l as string}</p>;
              })}
            </aside>
            <div className="min-w-0">
              <div className="flex h-12 items-center justify-between border-b border-line px-4 text-small text-ink"><span className="font-medium">Today</span><span className="flex gap-1.5"><span className="flex size-8 items-center justify-center rounded-full bg-surface ring-1 ring-line"><Search size={14} aria-hidden /></span><span className="flex size-8 items-center justify-center rounded-full bg-surface ring-1 ring-line"><Bell size={14} aria-hidden /></span></span></div>
              <div className="p-4">
                <PageHeader eyebrow="Monday · sample" title="Requests" chip={<SampleTag />} line="What came in, oldest first." actions={<Button size="sm" icon={<Plus size={14} />}>New request</Button>} />
              </div>
            </div>
          </div>
        </div>
        <p className="mt-3 text-caption text-muted">Sidebar from 1024 px (light or ink), a menu drawer and optional bottom tabs below it. Pass `onNavigate` or `href`s: the kit never imports a router.</p>
      </Demo>

      <div className="grid items-start gap-4 xl:grid-cols-2">
        <Demo title="Buttons" file="ui/Button.tsx">
          <div className="flex flex-wrap items-center gap-2">
            <Button icon={<Plus size={16} />}>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="inverse">Inverse</Button>
            <Button variant="danger">Delete</Button>
            <Button loading>Saving</Button>
            <Button variant="secondary" icon={<Download size={16} />} label="Download" />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button size="sm">Small</Button>
            <Button size="lg" trailing={<ArrowRight size={16} />}>Large</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Demo>
        <Demo title="Badges, chips and avatars" file="ui/Badge.tsx">
          <div className="flex flex-wrap gap-2">
            <Badge dot>Draft</Badge>
            <Badge tone="accent" dot>Booked</Badge>
            <Badge tone="success" dot>Done</Badge>
            <Badge tone="warning" dot>Late</Badge>
            <Badge tone="error" dot>Failed</Badge>
            <Badge tone="info" dot>In progress</Badge>
            <Badge tone="inverse">New</Badge>
          </div>
          <div className="rail mt-3 flex gap-2 overflow-x-auto">
            {[["all", "All", 24], ["open", "Open", 9], ["waiting", "Waiting", 4], ["done", "Done", 11]].map(([id, l, n]) => (
              <Chip key={id as string} selected={chips.includes(id as string)} count={n as number} onClick={() => setChips((c) => (c.includes(id as string) ? c.filter((x) => x !== id) : [...c, id as string]))}>{l as string}</Chip>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2"><Avatar name="Ana Pereira" /><Avatar name="Kofi Mensah" /><Avatar name="Leila Haddad" /><span className="text-caption text-muted">People only, never a logo</span></div>
        </Demo>
        <Demo title="Segmented control and tabs" file="ui/Segmented.tsx">
          <div className="flex flex-wrap gap-3">
            <Segmented label="Period" value={seg} onChange={setSeg} options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month" }]} />
            <Segmented label="View" tone="accent" size="sm" value={seg} onChange={setSeg} options={[{ value: "day", label: "List" }, { value: "week", label: "Board" }, { value: "month", label: "Map" }]} />
          </div>
          <Tabs className="mt-4" label="Requests" value={tab} onChange={setTab} options={[{ value: "all", label: "All", count: 24 }, { value: "mine", label: "Mine", count: 6 }, { value: "team", label: "Team" }]} />
        </Demo>
        <Demo title="Fields" file="ui/Field.tsx">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Name" required><Input placeholder="First and last name" /></Field>
            <Field label="Team" hint="Who handles it"><Select defaultValue="desk"><option value="desk">Front desk</option><option value="ops">Operations</option></Select></Field>
            <Field label="Email" error="Add an @ and a domain, e.g. name@example.com"><Input defaultValue="ana.pereira" /></Field>
            <Field label="Search"><SearchInput placeholder="Search requests" /></Field>
            <Field label="Note" optional className="sm:col-span-2"><Textarea rows={2} placeholder="Anything the team should know" /></Field>
            <Checkbox label="Urgent" hint="Moves it to the top" defaultChecked />
            <Switch checked={on} onChange={setOn} label="Email updates" hint="When the status changes" />
          </div>
        </Demo>
      </div>

      <Demo title="Cards and stat tiles" file="ui/Card.tsx · ui/StatTile.tsx">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatTile label="Open requests" value={24} chip={<SampleTag />} trend={[12, 15, 14, 18, 21, 19, 24]} note="this week" />
          <StatTile label="Answered" value="92.4%" chip={<SampleTag />} delta={{ value: 2.1, kind: "pts", baseline: "vs last week" }} />
          <StatTile label="Average wait" value={18} unit="min" chip={<SampleTag />} delta={{ value: -0.12, good: "down", baseline: "vs last week" }} />
          <StatTile label="Overdue" value={3} chip={<SampleTag />} trend={[6, 5, 5, 4, 4, 3, 3]} trendTone="warning" note="down from 6" />
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <Card title="Needs you today" chip={<SampleTag />} sub="3 things, oldest first" action={{ label: "See all requests", onClick: () => toast("A link in a live demo", { tone: "info" }) }}>
            <ul className="grid gap-2 text-ui text-body">
              <li className="flex items-center gap-2"><IconTile icon={<MessageSquare size={15} />} size={30} tone="warning" /> 2 replies waiting over a day</li>
              <li className="flex items-center gap-2"><IconTile icon={<CalendarDays size={15} />} size={30} /> 1 booking to confirm</li>
            </ul>
          </Card>
          <Card interactive title="A card that opens something" sub="Lifts on hover">
            <p className="text-ui text-body">Use `interactive` when the whole card is a link. One action per card.</p>
          </Card>
        </div>
      </Demo>

      <Demo title="Table" file="ui/Table.tsx">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Switch checked={loading} onChange={setLoading} label="Loading state" className="w-auto" />
        </div>
        <div className="overflow-hidden rounded-card bg-surface ring-1 ring-line">
          <Table caption="Sample requests" rows={ROWS} columns={cols} rowKey={(r) => r.ref} onRowClick={() => setSheet(true)} rowLabel={(r) => `Open ${r.ref}`} loading={loading} defaultSort={{ key: "ref", dir: "asc" }} />
        </div>
        <p className="mt-3 text-caption text-muted">Sortable headers, numbers right-aligned, a row opens its record. Below 768 px it becomes rows: narrow this window to see. Loading and empty states are built in.</p>
      </Demo>

      <div className="grid items-start gap-4 xl:grid-cols-2">
        <Demo title="Sheet and drawer" file="ui/Sheet.tsx">
          <div className="mx-auto max-w-[380px] overflow-hidden rounded-sheet shadow-float ring-1 ring-line">
            <SheetLayout title="R-1042" chip={<Badge tone="error" dot>Overdue</Badge>} description="Ana Pereira · change of address" onClose={() => {}} footer={<><Button variant="secondary" size="sm">Reply</Button><Button size="sm">Mark done</Button></>}>
              <Timeline items={[{ title: "Received", time: "09:12", state: "done" }, { title: "Assigned to the desk", time: "09:40", state: "done" }, { title: "Reply due", meta: "Today, 12:00", state: "problem" }, { title: "Closed", state: "upcoming" }]} />
            </SheetLayout>
          </div>
          <div className="mt-4 flex justify-center" data-live-only><Button variant="secondary" onClick={() => setSheet(true)}>Open a real one</Button></div>
          <p className="mt-3 text-caption text-muted">Native dialog: focus kept inside, Escape closes, the page can't scroll. A bottom sheet on phones, a drawer from the right (or centred) above.</p>
        </Demo>
        <div className="grid gap-4">
          <Demo title="Toast" file="ui/Toast.tsx · lib/toast.ts">
            <div className="grid gap-2">
              <ToastView item={{ id: 1, text: "Reminder sent to 7 people", tone: "success", demo: true }} />
              <ToastView item={{ id: 2, text: "Request moved to Done", tone: "info", action: { label: "Undo", onClick: () => {} } }} />
            </div>
            <div className="mt-3" data-live-only><Button size="sm" variant="secondary" onClick={() => toast("Saved", { demo: true })}>Show one</Button></div>
          </Demo>
          <Demo title="Timeline and progress" file="ui/Timeline.tsx">
            <Progress value={0.64} label="Route progress" />
            <p className="num mt-1.5 text-caption text-muted">64% of the route</p>
          </Demo>
          <Demo title="Empty and loading" file="ui/EmptyState.tsx · ui/Skeleton.tsx">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-tile bg-surface ring-1 ring-line"><EmptyState compact icon={<Inbox size={20} />} title="No requests" line="New ones appear here first." action={<Button size="sm" variant="secondary">Create one</Button>} /></div>
              <div className="grid content-start gap-3 rounded-tile bg-surface p-4 ring-1 ring-line">
                <span className="flex items-center gap-3"><Skeleton className="size-10 rounded-full" /><SkeletonText lines={2} className="flex-1" /></span>
                <SkeletonText lines={3} />
                <span className="flex items-center gap-2 text-caption text-muted"><Spinner size={14} /> Loading</span>
              </div>
            </div>
          </Demo>
        </div>
      </div>

      <Sheet open={sheet} onClose={() => setSheet(false)} title="R-1042" chip={<Badge tone="error" dot>Overdue</Badge>} description="Ana Pereira · change of address · sample" footer={<><Button variant="secondary" onClick={() => setSheet(false)}>Close</Button><Button onClick={() => (setSheet(false), toast("Marked done", { demo: true }))}>Mark done</Button></>}>
        <Timeline items={[{ title: "Received", time: "09:12", state: "done" }, { title: "Assigned to the desk", time: "09:40", state: "done" }, { title: "Reply due", meta: "Today, 12:00", state: "problem" }, { title: "Closed", state: "upcoming" }]} />
      </Sheet>
    </div>
  );
}

const SAMPLE_JSON = `{
  "id": "apt_1042",
  "time": "2026-12-08T09:00:00",
  "patient": { "name": "Ana Pereira" },
  "status": "booked"
}`;

function DocsParts() {
  const pages = [
    { id: "start", title: "Getting started", group: "Start here", excerpt: "The first screen and a first morning" },
    { id: "book", title: "Book an appointment", group: "Using the product", excerpt: "Book into a free slot" },
    { id: "api", title: "Appointments API", group: "Developers", excerpt: "List and create appointments" },
    { id: "notes", title: "Release notes", group: "What's new", excerpt: "What changed, newest first" },
  ];
  return (
    <div className="grid gap-4">
      <Demo title="Docs frame and search" file="docs/DocsShell.tsx · docs/DocSearch.tsx · docs/DocsNav.tsx">
        <div className="overflow-hidden rounded-tile bg-surface ring-1 ring-line">
          <div className="flex h-12 items-center gap-3 border-b border-line px-4">
            <span className="flex items-center gap-2 text-small"><TurnMark size={15} className="text-accent" /><span className="hidden font-semibold text-ink sm:inline">Softech Desk</span><span className="hidden text-line-strong sm:inline">/</span><span className="text-body">Help centre</span></span>
            <span className="ml-auto flex h-8 w-full max-w-[220px] items-center gap-2 rounded-full bg-canvas px-3 text-caption text-muted ring-1 ring-line"><Search size={13} aria-hidden /><span className="flex-1">Search the help centre</span><Kbd keys={["⌘", "K"]} sep="" /></span>
          </div>
          <div className="grid min-h-[220px] sm:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[150px_minmax(0,1fr)_130px]">
            <aside className="hidden border-r border-line p-3 sm:block">
              {pages.map((p, i) => (
                <div key={p.id} className={i ? "mt-3" : ""}>
                  <p className="px-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-muted">{p.group}</p>
                  <p className={`mt-1 rounded-[8px] px-1.5 py-1 text-caption ${i === 1 ? "bg-accent-soft font-medium text-accent-deep" : "text-body"}`}>{p.title}</p>
                </div>
              ))}
            </aside>
            <div className="min-w-0 p-5">
              <Breadcrumbs items={[{ label: "Help centre", onClick: () => {} }, { label: "Using the product" }]} />
              <p className="mt-3 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink">Book an appointment</p>
              <p className="mt-1.5 max-w-[48ch] text-small text-body">Book a patient into a free slot without leaving the first screen.</p>
              <div className="mt-4 grid gap-2">
                <span className="block h-2 w-[92%] rounded-full bg-sand" />
                <span className="block h-2 w-[80%] rounded-full bg-sand" />
                <span className="block h-2 w-[86%] rounded-full bg-sand" />
              </div>
            </div>
            <aside className="hidden border-l border-line p-3 lg:block">
              <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-muted">On this page</p>
              <ul className="mt-2 grid border-l border-line text-caption">
                {["Before you start", "Book it", "With the keyboard"].map((t, i) => <li key={t} className={`-ml-px border-l-2 py-1 pl-2.5 ${i === 1 ? "border-accent-line font-medium text-ink" : "border-transparent text-muted"}`}>{t}</li>)}
              </ul>
            </aside>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3" data-live-only>
          <div className="w-full max-w-[300px]"><DocSearch items={pages} placeholder="Try the search" onSelect={(p) => toast(`Would open “${p.title}”`, { tone: "info" })} /></div>
          <span className="text-caption text-muted">or press <Kbd keys={["⌘", "K"]} sep="" /> / <Kbd keys={["Ctrl", "K"]} /></span>
        </div>
        <p className="mt-3 text-caption text-muted">The page list from 1024 px (a drawer below it), a reading column of about 68 characters, and "On this page" from 1280 px that follows the reader (a collapsible list above the page below it). Breadcrumbs, previous and next, and the feedback question fill themselves in from the page list.</p>
      </Demo>

      <div className="grid items-start gap-4 xl:grid-cols-2">
        <Demo title="Long-form type" file="docs/Prose.tsx">
          <Prose>
            <Heading id="guide-prose-sample">Change a booking</Heading>
            <p>Open the appointment from <a href="#docs">Today&apos;s list</a> and choose a new time. The patient gets a text with the change, unless you turn <code>remind</code> off.</p>
            <ul>
              <li>Free slots only, so nobody is double-booked</li>
              <li>Press <Kbd>Esc</Kbd> to close without saving</li>
            </ul>
          </Prose>
        </Demo>
        <Demo title="Callouts" file="docs/Callout.tsx">
          <div className="grid gap-2.5">
            <Callout tone="note">A note: worth knowing, nothing goes wrong without it.</Callout>
            <Callout tone="tip">A tip: a quicker way to do the same thing.</Callout>
            <Callout tone="warning" title="A warning">Something can go wrong, and the reader can avoid it.</Callout>
            <Callout tone="danger" title="Danger">Something can&apos;t be undone, or puts data at risk.</Callout>
          </div>
        </Demo>
        <Demo title="Steps" file="docs/Steps.tsx">
          <Steps>
            <Step title="Select New appointment" result="The booking form opens.">It&apos;s the main button at the top of the screen.</Step>
            <Step title="Add the patient's name">The only field you have to fill in.</Step>
            <Step title="Book it">Select <b className="font-semibold text-ink">Book it</b>, or press <Kbd>Enter</Kbd> in the name field.</Step>
          </Steps>
        </Demo>
        <Demo title="Code" file="docs/CodeBlock.tsx · docs/Kbd.tsx">
          <CodeBlock filename="response.json" lang="json" sample highlight="2,5" code={SAMPLE_JSON} />
          <p className="mt-3 text-caption text-muted">A copy button, highlighted lines, optional line numbers; long lines scroll inside the block. <Kbd keys={["Shift", "Tab"]} /> for keys.</p>
        </Demo>
      </div>

      <Demo title="Endpoints and parameters" file="docs/Endpoint.tsx">
        <div className="grid gap-3">
          <Endpoint method="GET" path="/v1/appointments/{id}" base="https://api.example.com" />
          <ParamTable
            title="Query parameters"
            params={[
              { name: "date", type: "string", description: <>The day, as <code>YYYY-MM-DD</code>.</>, default: "today" },
              { name: "clinician", type: "string", required: true, description: "The clinician's id." },
              { name: "status", type: "enum", description: "booked, waiting, done or no-show." },
            ]}
          />
        </div>
        <p className="mt-3 text-caption text-muted">Path parameters are picked out in the accent. The table becomes rows below 768 px; required is said in words.</p>
      </Demo>

      <div className="grid items-start gap-4 xl:grid-cols-2">
        <Demo title="Annotated screenshot" file="docs/Figure.tsx">
          <Figure src="/screens/clinic-1440.png" alt="The clinic sample's Today screen, with three parts numbered" url="app.example.com/today" sample caption="A browser frame; phones get a phone frame." width={1440} height={900} markers={[{ x: 19.3, y: 26.2, label: "Figures at a glance" }, { x: 86, y: 21.4, label: "The one main action" }, { x: 19.3, y: 46.8, label: "Who's where" }]} />
        </Demo>
        <Demo title="Release notes" file="docs/ChangelogEntry.tsx">
          <ChangelogEntry sample version="2.4" date="2 Dec 2026" title="Walk-ins without the wait" id="guide-v2-4" changes={{ added: ["Add a patient from Today without a booking."], changed: ["The waiting room shows who has waited longest."], fixed: ["Reminders no longer go out twice."] }} />
        </Demo>
      </div>

      <Demo title="End of the page" file="docs/DocsNav.tsx">
        <div className="grid gap-5">
          <Feedback />
          <PrevNext prev={{ label: "Getting started", onClick: () => {} }} next={{ label: "Appointments API", onClick: () => {} }} />
        </div>
      </Demo>
    </div>
  );
}
